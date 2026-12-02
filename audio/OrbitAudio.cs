using System;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;

namespace Orbit
{
    internal static class OrbitAudio
    {
        private const int Port = 43822;
        private static readonly Stopwatch Clock = Stopwatch.StartNew();
        private static readonly object Gate = new object();
        private static readonly UTF8Encoding Utf8 = new UTF8Encoding(false);
        private static long lastRequest, retryAt;
        private static bool capturing;
        private static string latest, captureError;
        private static readonly object OverlayGate = new object();
        private static OverlaySession visualOverlay, islandOverlay;

        private sealed class RequestHeaders
        {
            public string Text;
            public byte[] Buffer;
            public int BodyOffset, BodyCount;

            public void ReadBody(NetworkStream stream, byte[] body)
            {
                if (BodyCount > body.Length) throw new IOException("Unexpected trailing request bytes.");
                System.Buffer.BlockCopy(Buffer, BodyOffset, body, 0, BodyCount);
                int received = BodyCount;
                var age = Stopwatch.StartNew();
                while (received < body.Length)
                {
                    if (age.ElapsedMilliseconds > 650) throw new IOException("Incomplete request.");
                    int count = stream.Read(body, received, body.Length - received);
                    if (count == 0) throw new IOException("Incomplete request.");
                    received += count;
                }
            }

        }

        [System.Runtime.InteropServices.DllImport("user32.dll")]
        private static extern bool SetProcessDPIAware();

        [MTAThread]
        private static int Main()
        {
            try { SetProcessDPIAware(); } catch (Exception) { }
            var keyPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "visual-audio.key");
            try
            {
                var key = File.ReadAllText(keyPath).Trim();
                if (!Regex.IsMatch(key, @"\A[A-Za-z0-9_-]{43}\z")) return 1;
                var listener = new TcpListener(IPAddress.Loopback, Port);
                listener.Server.ExclusiveAddressUse = true;
                listener.Start(12);
                for (;;)
                {
                    // Each request gets its own worker, so a waiting island poll never blocks the audio frames.
                    TcpClient accepted = listener.AcceptTcpClient();
                    ThreadPool.QueueUserWorkItem(delegate(object state) { Handle((TcpClient)state, key); }, accepted);
                }
            }
            catch (IOException) { return 1; }
            catch (UnauthorizedAccessException) { return 1; }
            catch (SocketException) { return 2; }
        }

        private static void Handle(TcpClient client, string key)
        {
            try
            {
                using (client)
                {
                    client.NoDelay = true;
                    client.ReceiveTimeout = 650;
                    client.SendTimeout = 650;
                    Serve(client.GetStream(), key);
                }
            }
            catch (Exception) { }
        }

        private static RequestHeaders ReadHeaders(NetworkStream stream)
        {
            var buffer = new byte[4096];
            int length = 0;
            var limit = Stopwatch.StartNew();
            while (length < buffer.Length && limit.ElapsedMilliseconds < 650)
            {
                int count = stream.Read(buffer, length, buffer.Length - length);
                if (count == 0) return null;
                for (int i = Math.Max(3, length); i < length + count; i++)
                {
                    if (buffer[i - 3] == 13 && buffer[i - 2] == 10 && buffer[i - 1] == 13 && buffer[i] == 10)
                        return new RequestHeaders
                        {
                            Text = Encoding.ASCII.GetString(buffer, 0, i - 3),
                            Buffer = buffer,
                            BodyOffset = i + 1,
                            BodyCount = length + count - i - 1
                        };
                }
                length += count;
            }
            return null;
        }

        private static bool AllowedOrigin(string origin)
        {
            return origin == "" || origin == "null" || origin == "https://xpui.app.spotify.com"
                || origin == "https://open.spotify.com" || origin == "http://127.0.0.1:" + Port;
        }

        private static bool SameToken(string auth, string token)
        {
            string expected = "Bearer " + token;
            if (auth.Length != expected.Length) return false;
            int mismatch = 0;
            for (int i = 0; i < expected.Length; i++) mismatch |= auth[i] ^ expected[i];
            return mismatch == 0;
        }

        private static void Serve(NetworkStream stream, string key)
        {
            RequestHeaders request = ReadHeaders(stream);
            if (request == null) return;
            var lines = request.Text.Split(new[] { "\r\n" }, StringSplitOptions.None);
            var first = lines[0].Split(' ');
            string origin = "", auth = "", host = "";
            int bodySize = 0;
            bool lengthSeen = false, ambiguousBody = false;
            for (int i = 1; i < lines.Length; i++)
            {
                int colon = lines[i].IndexOf(':');
                if (colon < 1) continue;
                string name = lines[i].Substring(0, colon);
                string value = lines[i].Substring(colon + 1).Trim();
                if (name.Equals("Origin", StringComparison.OrdinalIgnoreCase)) origin = value;
                else if (name.Equals("Authorization", StringComparison.OrdinalIgnoreCase)) auth = value;
                else if (name.Equals("Host", StringComparison.OrdinalIgnoreCase)) host = value;
                else if (name.Equals("Content-Length", StringComparison.OrdinalIgnoreCase))
                {
                    int size;
                    if (lengthSeen || !int.TryParse(value, NumberStyles.None, CultureInfo.InvariantCulture, out size))
                        ambiguousBody = true;
                    else bodySize = size;
                    lengthSeen = true;
                }
                else if (name.Equals("Transfer-Encoding", StringComparison.OrdinalIgnoreCase)) ambiguousBody = true;
            }
            if (host != "127.0.0.1:" + Port || !AllowedOrigin(origin))
            {
                Send(stream, "403 Forbidden", "", "{\"error\":\"Origem de audio nao autorizada.\"}");
                return;
            }
            if (first.Length == 3 && first[0] == "GET" && first[1] == "/" && origin == "")
            {
                var page = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "ORBIT-Audio.html");
                if (File.Exists(page))
                {
                    string html = File.ReadAllText(page).Replace("__ORBIT_BROWSER_AUDIO_KEY__", key);
                    SendPage(stream, html);
                }
                else Send(stream, "404 Not Found", "", "{}");
                return;
            }
            if (first.Length == 3 && first[1].StartsWith("/v1/overlay/", StringComparison.Ordinal))
            {
                ServeOverlay(stream, key, request, first[0], first[1], origin, auth, ambiguousBody ? -1 : bodySize);
                return;
            }
            if (first.Length == 3 && first[1].StartsWith("/v1/eq/", StringComparison.Ordinal))
            {
                ServeEq(stream, key, request, first[0], first[1], origin, auth, ambiguousBody ? -1 : bodySize);
                return;
            }
            if (first.Length != 3 || (first[1] != "/v1/frame" && first[1] != "/v1/status"))
            {
                Send(stream, "404 Not Found", origin, "{}");
                return;
            }
            if (first[0] == "OPTIONS")
            {
                Send(stream, "204 No Content", origin, "");
                return;
            }
            if (first[0] != "GET")
            {
                Send(stream, "405 Method Not Allowed", origin, "{}");
                return;
            }
            if (!SameToken(auth, key))
            {
                Send(stream, "401 Unauthorized", origin, "{\"error\":\"Instale novamente o audio do ORBIT.\"}");
                return;
            }
            Send(stream, "200 OK", origin, first[1] == "/v1/status" ? "{\"service\":\"ORBIT Audio\",\"protocol\":1,\"eq\":true,\"island\":true}" : GetFrame());
        }

        private static void ServeOverlay(NetworkStream stream, string key, RequestHeaders request, string method,
            string path, string origin, string auth, int bodySize)
        {
            if (method == "OPTIONS")
            {
                Send(stream, "204 No Content", origin, "");
                return;
            }
            if (!SameToken(auth, key))
            {
                Send(stream, "401 Unauthorized", origin, "{}");
                return;
            }
            var parts = path.Split('/');
            if (parts.Length < 5 || !Regex.IsMatch(parts[4], @"\A[a-f0-9]{32}\z"))
            {
                Send(stream, "404 Not Found", origin, "{}");
                return;
            }
            string action = parts[3], id = parts[4];
            if (action == "start" && method == "POST" && (parts.Length == 9 || parts.Length == 10) && bodySize == 0)
            {
                bool island = parts.Length == 10 && parts[9] == "island";
                if (parts.Length == 10 && !island && parts[9] != "visual")
                {
                    Send(stream, "400 Bad Request", origin, "{}");
                    return;
                }
                int width, height;
                string corner = parts[7], remember = parts[8];
                int minWidth = island ? 220 : 180, maxWidth = island ? 640 : 600;
                int minHeight = island ? 56 : 150, maxHeight = island ? 220 : 480;
                bool corners = corner == "bottom-right" || corner == "bottom-left" || corner == "top-left" || corner == "top-right" ||
                    (island && corner == "top-center");
                if (!int.TryParse(parts[5], NumberStyles.None, CultureInfo.InvariantCulture, out width) || width < minWidth || width > maxWidth ||
                    !int.TryParse(parts[6], NumberStyles.None, CultureInfo.InvariantCulture, out height) || height < minHeight || height > maxHeight ||
                    !corners || (remember != "0" && remember != "1"))
                {
                    Send(stream, "400 Bad Request", origin, "{}");
                    return;
                }
                var session = new OverlaySession(id, width, height, corner, remember == "1", island);
                lock (OverlayGate)
                {
                    OverlaySession previous = island ? islandOverlay : visualOverlay;
                    if (previous != null) previous.Stop();
                    if (island) islandOverlay = session; else visualOverlay = session;
                }
                session.Start();
                Send(stream, "200 OK", origin, "{\"overlay\":true}");
                return;
            }
            if (parts.Length != 5)
            {
                Send(stream, "404 Not Found", origin, "{}");
                return;
            }
            OverlaySession current;
            lock (OverlayGate)
            {
                current = visualOverlay != null && visualOverlay.Id == id ? visualOverlay :
                    islandOverlay != null && islandOverlay.Id == id ? islandOverlay : null;
            }
            if (current == null || !current.Alive)
            {
                string result = current != null && current.WindowFailed ? "503 Service Unavailable" : "410 Gone";
                Send(stream, result, origin, "{}");
                return;
            }
            if (action == "frame" && method == "POST")
            {
                if (bodySize != current.Bytes)
                {
                    Send(stream, "400 Bad Request", origin, "{}");
                    return;
                }
                bool received = current.Receive(body => request.ReadBody(stream, body));
                Send(stream, received ? "204 No Content" : "410 Gone", origin, "");
            }
            else if (action == "status" && method == "GET" && bodySize == 0)
                Send(stream, current.KeepAlive() ? "200 OK" : "410 Gone", origin, "{}");
            else if (action == "events" && method == "GET" && bodySize == 0 && current.Island)
            {
                string events = current.WaitEvents(900);
                if (events == null) Send(stream, "410 Gone", origin, "{}");
                else Send(stream, "200 OK", origin, events);
            }
            else if (action == "screen" && method == "POST" && bodySize == 0 && current.Island)
            {
                current.RequestNextScreen();
                Send(stream, "204 No Content", origin, "");
            }
            else if (action == "stop" && method == "POST" && bodySize == 0)
            {
                current.Stop();
                lock (OverlayGate)
                {
                    if (visualOverlay == current) visualOverlay = null;
                    if (islandOverlay == current) islandOverlay = null;
                }
                Send(stream, "204 No Content", origin, "");
            }
            else Send(stream, "404 Not Found", origin, "{}");
        }

        private static void ServeEq(NetworkStream stream, string key, RequestHeaders request, string method,
            string path, string origin, string auth, int bodySize)
        {
            if (method == "OPTIONS")
            {
                Send(stream, "204 No Content", origin, "");
                return;
            }
            if (!SameToken(auth, key))
            {
                Send(stream, "401 Unauthorized", origin, "{}");
                return;
            }
            if (path == "/v1/eq/status" && method == "GET" && bodySize == 0)
            {
                Send(stream, "200 OK", origin, EqualizerLink.Status());
                return;
            }
            if (path == "/v1/eq/apply" && method == "POST" && bodySize > 0 && bodySize <= 4096)
            {
                byte[] body = new byte[bodySize];
                request.ReadBody(stream, body);
                bool ok;
                string result = EqualizerLink.Apply(Utf8.GetString(body), out ok);
                Send(stream, ok ? "200 OK" : "422 Unprocessable Entity", origin, result);
                return;
            }
            Send(stream, "404 Not Found", origin, "{}");
        }

        private static void SendPage(NetworkStream stream, string html)
        {
            byte[] body = Utf8.GetBytes(html);
            string headers = "HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: " + body.Length +
                "\r\nConnection: close\r\nCache-Control: no-store\r\nX-Frame-Options: DENY\r\n" +
                "Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'\r\n\r\n";
            byte[] encoded = Encoding.ASCII.GetBytes(headers);
            stream.Write(encoded, 0, encoded.Length);
            stream.Write(body, 0, body.Length);
        }

        private static void Send(NetworkStream stream, string status, string origin, string body)
        {
            byte[] data = Utf8.GetBytes(body);
            string cors = origin.Length == 0 ? "" : "Access-Control-Allow-Origin: " + origin + "\r\nVary: Origin\r\n";
            byte[] headers = Encoding.ASCII.GetBytes("HTTP/1.1 " + status +
                "\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: " + data.Length +
                "\r\nConnection: close\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\n" +
                "Access-Control-Allow-Methods: GET, POST, OPTIONS\r\nAccess-Control-Allow-Headers: Authorization, Content-Type\r\nAccess-Control-Max-Age: 600\r\n" +
                "Access-Control-Allow-Private-Network: true\r\n" + cors + "\r\n");
            stream.Write(headers, 0, headers.Length);
            stream.Write(data, 0, data.Length);
        }

        private static string GetFrame()
        {
            lock (Gate)
            {
                lastRequest = Clock.ElapsedMilliseconds;
                if (!capturing && lastRequest >= retryAt)
                {
                    capturing = true;
                    latest = captureError = null;
                    var worker = new Thread(Capture);
                    worker.IsBackground = true;
                    worker.SetApartmentState(ApartmentState.MTA);
                    worker.Start();
                }
                return latest ?? captureError ?? "{\"status\":\"starting\"}";
            }
        }

        private static bool HasReader()
        {
            lock (Gate) return Clock.ElapsedMilliseconds - lastRequest < 1600;
        }

        private static void Capture()
        {
            string failure = null;
            try { AudioLoopback.Run(HasReader, frame => { lock (Gate) latest = frame; }); }
            catch (Exception error)
            {
                failure = "{\"error\":\"O Windows nao abriu a saida de som (" +
                    error.HResult.ToString("X8", CultureInfo.InvariantCulture) + ").\"}";
            }
            finally
            {
                lock (Gate)
                {
                    latest = null;
                    captureError = failure;
                    retryAt = Clock.ElapsedMilliseconds + (failure == null ? 0 : 3500);
                    capturing = false;
                }
            }
        }
    }
}
