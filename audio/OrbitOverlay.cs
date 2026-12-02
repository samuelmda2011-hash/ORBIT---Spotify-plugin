using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
using System.Threading;

namespace Orbit
{
    internal sealed class OverlaySession
    {
        private readonly object gate = new object();
        private readonly Stopwatch clock = Stopwatch.StartNew();
        private readonly System.Collections.Generic.Queue<string> events = new System.Collections.Generic.Queue<string>();
        private byte[] incoming, latest;
        private long lastContact;
        private int revision;
        private bool closed, windowFailed, nextScreenRequested;
        public readonly string Id, Corner;
        public readonly int Width, Height;
        public readonly bool Remember, Island;

        public OverlaySession(string id, int width, int height, string corner, bool remember, bool island)
        {
            Id = id;
            Width = width;
            Height = height;
            Corner = corner;
            Remember = remember;
            Island = island;
            incoming = new byte[width * height * 4];
            latest = new byte[incoming.Length];
        }

        public int Bytes { get { return incoming.Length; } }
        public bool WindowFailed { get { lock (gate) return windowFailed; } }
        public bool Alive { get { lock (gate) return !closed && clock.ElapsedMilliseconds - lastContact < (Island ? 60000 : 12000); } }
        public void RequestNextScreen() { lock (gate) nextScreenRequested = true; }
        public bool TakeNextScreen() { lock (gate) { bool value = nextScreenRequested; nextScreenRequested = false; return value; } }

        public void Start()
        {
            var thread = new Thread(Run) { IsBackground = true };
            thread.SetApartmentState(ApartmentState.STA);
            thread.Start();
        }

        private void Run()
        {
            try
            {
                if (Alive)
                {
                    Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException, true);
                    using (var window = new OverlayWindow(this))
                        Application.Run(window);
                }
            }
            catch (ExternalException) { Fail(); }
            catch (InvalidOperationException) { Fail(); }
            catch (ArgumentException) { Fail(); }
            finally { Stop(); }
        }

        public void Fail()
        {
            lock (gate) { windowFailed = true; closed = true; Monitor.PulseAll(gate); }
        }

        public void Stop()
        {
            lock (gate) { closed = true; Monitor.PulseAll(gate); }
        }

        // A click on the island window, in client pixels. The page decides which control was hit.
        public void Click(int x, int y)
        {
            lock (gate)
            {
                if (events.Count < 32)
                    events.Enqueue("{\"t\":\"click\",\"x\":" + x.ToString(CultureInfo.InvariantCulture) +
                        ",\"y\":" + y.ToString(CultureInfo.InvariantCulture) + "}");
                Monitor.PulseAll(gate);
            }
        }

        // Waits for clicks. Each call also counts as contact, so the window lives while the page listens.
        public string WaitEvents(int milliseconds)
        {
            lock (gate)
            {
                if (closed) return null;
                lastContact = clock.ElapsedMilliseconds;
                if (events.Count == 0) Monitor.Wait(gate, milliseconds);
                if (closed) return null;
                lastContact = clock.ElapsedMilliseconds;
                var builder = new StringBuilder("[");
                bool first = true;
                while (events.Count > 0)
                {
                    if (!first) builder.Append(',');
                    first = false;
                    builder.Append(events.Dequeue());
                }
                return builder.Append(']').ToString();
            }
        }

        public bool KeepAlive()
        {
            lock (gate)
            {
                if (closed || clock.ElapsedMilliseconds - lastContact >= (Island ? 60000 : 12000)) return false;
                lastContact = clock.ElapsedMilliseconds;
                return true;
            }
        }

        public bool Receive(Action<byte[]> read)
        {
            if (!Alive) return false;
            read(incoming);
            lock (gate)
            {
                if (closed) return false;
                byte[] previous = latest;
                latest = incoming;
                incoming = previous;
                revision++;
                lastContact = clock.ElapsedMilliseconds;
                return true;
            }
        }

        public bool CopyPixels(byte[] output, ref int displayed, bool repaint)
        {
            lock (gate)
            {
                if (!repaint && displayed == revision) return false;
                displayed = revision;
                // Canvas sends straight RGBA. A layered Windows window takes premultiplied BGRA.
                for (int i = 0; i < output.Length; i += 4)
                {
                    int alpha = latest[i + 3];
                    output[i] = (byte)((latest[i + 2] * alpha + 127) / 255);
                    output[i + 1] = (byte)((latest[i + 1] * alpha + 127) / 255);
                    output[i + 2] = (byte)((latest[i] * alpha + 127) / 255);
                    output[i + 3] = (byte)alpha;
                }
                return true;
            }
        }
    }

    internal sealed class OverlayWindow : Form
    {
        private readonly string positionPath;
        private readonly OverlaySession session;
        private readonly System.Windows.Forms.Timer ticker = new System.Windows.Forms.Timer { Interval = 20 };
        private readonly Stopwatch appearance = Stopwatch.StartNew();
        private readonly byte[] pixels;
        private LayeredBitmap surface;
        private int displayed = -1;
        private bool showGrip, dragging, moved;
        private Point dragOffset, pressed;

        public OverlayWindow(OverlaySession session)
        {
            this.session = session;
            positionPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, session.Island ? "island-position.txt" : "overlay-position.txt");
            pixels = new byte[session.Bytes];
            Text = "ORBIT";
            FormBorderStyle = FormBorderStyle.None;
            AutoScaleMode = AutoScaleMode.None;
            StartPosition = FormStartPosition.Manual;
            ShowInTaskbar = false;
            TopMost = true;
            ClientSize = new Size(session.Width, session.Height);
            Cursor = session.Island ? Cursors.Default : Cursors.SizeAll;
            Location = StartLocation();
            ticker.Tick += Draw;
        }

        protected override CreateParams CreateParams
        {
            get
            {
                var parameters = base.CreateParams;
                // Layered, tool window, and no activation when the listener moves it.
                parameters.ExStyle |= 0x80000 | 0x80 | 0x08000000;
                return parameters;
            }
        }

        protected override bool ShowWithoutActivation { get { return true; } }

        protected override void WndProc(ref Message message)
        {
            const int MouseActivate = 0x21;
            const int DoNotActivate = 3;
            if (message.Msg == MouseActivate)
            {
                message.Result = new IntPtr(DoNotActivate);
                return;
            }
            base.WndProc(ref message);
        }

        protected override void OnShown(EventArgs e)
        {
            base.OnShown(e);
            surface = new LayeredBitmap(session.Width, session.Height);
            Draw(this, EventArgs.Empty);
            if (!IsDisposed) ticker.Start();
        }

        private Rectangle Grip
        {
            get { return session.Island ? Rectangle.Empty : new Rectangle((ClientSize.Width - 58) / 2, 7, 58, 16); }
        }

        private void Draw(object sender, EventArgs e)
        {
            if (!session.Alive) { Close(); return; }
            if (session.TakeNextScreen()) MoveToNextScreen();
            if (dragging)
            {
                MoveWithPointer();
                if ((Control.MouseButtons & MouseButtons.Left) == MouseButtons.None) FinishMove();
            }
            var cursor = PointToClient(System.Windows.Forms.Cursor.Position);
            bool gripVisible = !session.Island && (appearance.ElapsedMilliseconds < 2400 || dragging || Grip.Contains(cursor));
            if (!session.CopyPixels(pixels, ref displayed, gripVisible != showGrip)) return;
            showGrip = gripVisible;
            if (!surface.Paint(Handle, pixels, Grip, showGrip))
            {
                session.Fail();
                Close();
            }
        }

        protected override void OnMouseDown(MouseEventArgs e)
        {
            base.OnMouseDown(e);
            if (e.Button == MouseButtons.Right) { Close(); return; }
            if (e.Button != MouseButtons.Left) return;
            dragOffset = e.Location;
            pressed = e.Location;
            // The island tells a click from a drag by distance. The visualizer always drags.
            moved = !session.Island;
            dragging = true;
        }

        protected override void OnMouseMove(MouseEventArgs e)
        {
            base.OnMouseMove(e);
            if (dragging) MoveWithPointer();
        }

        private void MoveWithPointer()
        {
            var cursor = System.Windows.Forms.Cursor.Position;
            if (!moved)
            {
                var start = PointToScreen(pressed);
                if (Math.Abs(cursor.X - start.X) < 5 && Math.Abs(cursor.Y - start.Y) < 5) return;
                moved = true;
            }
            Location = new Point(cursor.X - dragOffset.X, cursor.Y - dragOffset.Y);
        }

        protected override void OnMouseUp(MouseEventArgs e)
        {
            base.OnMouseUp(e);
            if (!dragging || e.Button != MouseButtons.Left) return;
            FinishMove();
        }

        private void FinishMove()
        {
            dragging = false;
            if (!moved)
            {
                session.Click(pressed.X, pressed.Y);
                return;
            }
            Location = KeepOnScreen(Location, Screen.FromPoint(System.Windows.Forms.Cursor.Position).WorkingArea);
            SavePosition();
        }

        private void SavePosition()
        {
            if (!session.Remember) return;
            try
            {
                File.WriteAllText(positionPath, Location.X.ToString(CultureInfo.InvariantCulture) + "," +
                    Location.Y.ToString(CultureInfo.InvariantCulture));
            }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }

        private void MoveToNextScreen()
        {
            var screens = Screen.AllScreens;
            if (screens.Length < 2) return;
            var current = Screen.FromControl(this);
            int index = Array.FindIndex(screens, s => s.DeviceName == current.DeviceName);
            var next = screens[(Math.Max(0, index) + 1) % screens.Length];
            var area = next.WorkingArea;
            Location = KeepOnScreen(new Point(area.Left + (area.Width - Width) / 2, area.Top + 12), area);
            SavePosition();
        }

        private Point KeepOnScreen(Point location, Rectangle area)
        {
            int x = Math.Max(area.Left, Math.Min(location.X, area.Right - Width));
            int y = Math.Max(area.Top, Math.Min(location.Y, area.Bottom - Height));
            return new Point(x, y);
        }

        private Point StartLocation()
        {
            if (session.Remember)
            {
                try
                {
                    var saved = File.ReadAllText(positionPath).Trim().Split(',');
                    int x, y;
                    if (saved.Length == 2 && int.TryParse(saved[0], NumberStyles.Integer, CultureInfo.InvariantCulture, out x) &&
                        int.TryParse(saved[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out y))
                    {
                        var point = new Point(x, y);
                        foreach (var screen in Screen.AllScreens)
                            if (screen.Bounds.Contains(point)) return KeepOnScreen(point, screen.WorkingArea);
                    }
                }
                catch (IOException) { }
                catch (UnauthorizedAccessException) { }
            }
            var area = Screen.FromPoint(System.Windows.Forms.Cursor.Position).WorkingArea;
            if (session.Corner == "top-center")
                return KeepOnScreen(new Point(area.Left + (area.Width - Width) / 2, area.Top + 12), area);
            return KeepOnScreen(new Point(session.Corner.EndsWith("left") ? area.Left + 16 : area.Right - Width - 16,
                session.Corner.StartsWith("top") ? area.Top + 16 : area.Bottom - Height - 16), area);
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                ticker.Dispose();
                if (surface != null) surface.Dispose();
            }
            base.Dispose(disposing);
        }
    }

    internal sealed class LayeredBitmap : IDisposable
    {
        [StructLayout(LayoutKind.Sequential)]
        private struct BitmapHeader
        {
            public uint Size;
            public int Width, Height;
            public ushort Planes, BitCount;
            public uint Compression, ImageSize;
            public int XPixelsPerMeter, YPixelsPerMeter;
            public uint ColorsUsed, ColorsImportant;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct Blend
        {
            public byte Operation, Flags, Opacity, AlphaFormat;
        }

        [DllImport("gdi32.dll")]
        private static extern IntPtr CreateCompatibleDC(IntPtr dc);
        [DllImport("gdi32.dll")]
        private static extern IntPtr CreateDIBSection(IntPtr dc, ref BitmapHeader header, uint usage,
            out IntPtr bits, IntPtr section, uint offset);
        [DllImport("gdi32.dll")]
        private static extern IntPtr SelectObject(IntPtr dc, IntPtr bitmap);
        [DllImport("gdi32.dll")]
        private static extern bool DeleteDC(IntPtr dc);
        [DllImport("gdi32.dll")]
        private static extern bool DeleteObject(IntPtr handle);
        [DllImport("user32.dll")]
        private static extern bool UpdateLayeredWindow(IntPtr window, IntPtr destination,
            IntPtr location, ref Size size, IntPtr source, ref Point origin, uint key, ref Blend blend, uint flags);

        private readonly Size size;
        private readonly SolidBrush hitArea = new SolidBrush(Color.FromArgb(3, 255, 255, 255));
        private readonly SolidBrush plate = new SolidBrush(Color.FromArgb(185, 24, 26, 25));
        private readonly SolidBrush notch = new SolidBrush(Color.FromArgb(230, 241, 249, 235));
        private IntPtr source, dib, previous, bits;
        private Bitmap image;
        private Graphics graphics;

        public LayeredBitmap(int width, int height)
        {
            size = new Size(width, height);
            try
            {
                source = CreateCompatibleDC(IntPtr.Zero);
                if (source == IntPtr.Zero) throw new InvalidOperationException("No drawing context.");
                var header = new BitmapHeader
                {
                    Size = (uint)Marshal.SizeOf(typeof(BitmapHeader)),
                    Width = width, Height = -height, Planes = 1, BitCount = 32
                };
                dib = CreateDIBSection(source, ref header, 0, out bits, IntPtr.Zero, 0);
                if (dib == IntPtr.Zero || bits == IntPtr.Zero) throw new InvalidOperationException("No layered bitmap.");
                previous = SelectObject(source, dib);
                if (previous == IntPtr.Zero || previous == new IntPtr(-1))
                    throw new InvalidOperationException("Cannot select layered bitmap.");
                image = new Bitmap(width, height, width * 4, PixelFormat.Format32bppPArgb, bits);
                graphics = Graphics.FromImage(image);
            }
            catch
            {
                Dispose();
                throw;
            }
        }

        public bool Paint(IntPtr handle, byte[] pixels, Rectangle grip, bool showGrip)
        {
            Marshal.Copy(pixels, 0, bits, pixels.Length);
            // An almost transparent grip can receive mouse input even between visible particles.
            graphics.FillRectangle(showGrip ? plate : hitArea, grip);
            if (showGrip)
            {
                for (int i = -1; i <= 1; i++)
                    graphics.FillEllipse(notch, grip.X + grip.Width / 2 + i * 7 - 1, grip.Y + 7, 3, 3);
            }
            graphics.Flush(System.Drawing.Drawing2D.FlushIntention.Sync);
            var origin = new Point();
            var dimensions = size;
            var blend = new Blend { Opacity = 255, AlphaFormat = 1 };
            return UpdateLayeredWindow(handle, IntPtr.Zero, IntPtr.Zero, ref dimensions, source, ref origin, 0, ref blend, 2);
        }

        public void Dispose()
        {
            if (graphics != null) graphics.Dispose();
            if (image != null) image.Dispose();
            if (previous != IntPtr.Zero && previous != new IntPtr(-1)) SelectObject(source, previous);
            if (dib != IntPtr.Zero) DeleteObject(dib);
            if (source != IntPtr.Zero) DeleteDC(source);
            hitArea.Dispose();
            plate.Dispose();
            notch.Dispose();
        }
    }
}
