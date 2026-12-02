using System;
using System.Diagnostics;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

namespace Orbit
{
    internal static class AudioLoopback
    {
        [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
        private class DeviceEnumerator { }

        [ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IDeviceEnumerator
        {
            void EnumAudioEndpoints(int flow, int state, out IntPtr devices);
            void GetDefaultAudioEndpoint(int flow, int role, out IDevice device);
        }

        [ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IDevice
        {
            void Activate(ref Guid iid, uint context, IntPtr parameters, [MarshalAs(UnmanagedType.IUnknown)] out object result);
            void OpenPropertyStore(uint access, out IntPtr properties);
            void GetId([MarshalAs(UnmanagedType.LPWStr)] out string id);
        }

        [ComImport, Guid("1CB9AD4C-DBFA-4C32-B178-C2F568A703B2"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IAudioClient
        {
            void Initialize(int shareMode, uint flags, long bufferDuration, long periodicity, IntPtr format, IntPtr session);
            void GetBufferSize(out uint frames);
            void GetStreamLatency(out long latency);
            void GetCurrentPadding(out uint frames);
            void IsFormatSupported(int shareMode, IntPtr format, out IntPtr closest);
            void GetMixFormat(out IntPtr format);
            void GetDevicePeriod(out long defaultPeriod, out long minimumPeriod);
            void Start();
            void Stop();
            void Reset();
            void SetEventHandle(IntPtr handle);
            void GetService(ref Guid iid, [MarshalAs(UnmanagedType.IUnknown)] out object result);
        }

        [ComImport, Guid("C8ADBD64-E71E-48A0-A4DE-185C395CD317"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface ICaptureClient
        {
            void GetBuffer(out IntPtr data, out uint frames, out uint flags, out ulong position, out ulong timestamp);
            void ReleaseBuffer(uint frames);
            void GetNextPacketSize(out uint frames);
        }

        private const int Size = 1024;

        private static double ReadSample(byte[] data, int offset, int bits, bool floating)
        {
            if (floating)
            {
                float sample = BitConverter.ToSingle(data, offset);
                return float.IsNaN(sample) || float.IsInfinity(sample) ? 0 : sample;
            }

            if (bits == 16) return BitConverter.ToInt16(data, offset) / 32768.0;
            if (bits == 32) return BitConverter.ToInt32(data, offset) / 2147483648.0;
            int value = data[offset] | data[offset + 1] << 8 | data[offset + 2] << 16;
            if ((value & 0x800000) != 0) value |= unchecked((int)0xFF000000);
            return value / 8388608.0;
        }

        private static IDevice DefaultOutput(IDeviceEnumerator enumerator)
        {
            IDevice device;
            try { enumerator.GetDefaultAudioEndpoint(0, 0, out device); }
            catch (COMException) { enumerator.GetDefaultAudioEndpoint(0, 1, out device); }
            return device;
        }

        public static void Run(Func<bool> requested, Action<string> publish)
        {
            IDeviceEnumerator enumerator = (IDeviceEnumerator)new DeviceEnumerator();
            IDevice device = null;
            IAudioClient audio = null;
            ICaptureClient capture = null;
            IntPtr format = IntPtr.Zero;
            bool started = false;
            try
            {
                device = DefaultOutput(enumerator);
                string originalEndpoint;
                device.GetId(out originalEndpoint);
                Guid iid = typeof(IAudioClient).GUID;
                object result;
                device.Activate(ref iid, 23, IntPtr.Zero, out result);
                audio = (IAudioClient)result;
                audio.GetMixFormat(out format);
                ushort tag = unchecked((ushort)Marshal.ReadInt16(format, 0));
                int channels = Marshal.ReadInt16(format, 2), sampleRate = Marshal.ReadInt32(format, 4);
                int stride = Marshal.ReadInt16(format, 12), bits = Marshal.ReadInt16(format, 14);
                if (tag == 65534) tag = unchecked((ushort)Marshal.ReadInt16(format, 24));
                bool floating = tag == 3;
                if ((tag != 1 && !floating) || (floating && bits != 32) || (bits != 16 && bits != 24 && bits != 32)
                    || channels < 1 || channels > 64 || stride < channels * (bits / 8) || sampleRate < 8000)
                    throw new InvalidOperationException("Unsupported endpoint format.");

                audio.Initialize(0, 0x00020000, 1000000, 0, format, IntPtr.Zero);
                iid = typeof(ICaptureClient).GUID;
                audio.GetService(ref iid, out result);
                capture = (ICaptureClient)result;
                audio.Start();
                started = true;

                var timer = Stopwatch.StartNew();
                var ring = new double[Size];
                var real = new double[Size];
                var imaginary = new double[Size];
                var window = new double[Size];
                for (int i = 0; i < Size; i++) window[i] = .5 - .5 * Math.Cos(2 * Math.PI * i / (Size - 1));
                var data = new byte[0];
                int head = 0;
                long next = 0, lastSamples = 0, deviceCheck = 0;
                while (requested())
                {
                    uint packet;
                    capture.GetNextPacketSize(out packet);
                    while (packet != 0)
                    {
                        IntPtr buffer;
                        uint frames, flags;
                        ulong pos, timestamp;
                        capture.GetBuffer(out buffer, out frames, out flags, out pos, out timestamp);
                        try
                        {
                            bool silent = (flags & 2) != 0 || buffer == IntPtr.Zero;
                            if (!silent)
                            {
                                int length = checked((int)frames * stride);
                                if (data.Length < length) data = new byte[length];
                                Marshal.Copy(buffer, data, 0, length);
                            }

                            for (int i = Math.Max(0, (int)frames - Size); i < frames; i++)
                            {
                                double sample = 0;
                                if (!silent)
                                    for (int channel = 0; channel < channels; channel++)
                                        sample += ReadSample(data, i * stride + channel * (bits / 8), bits, floating);
                                ring[head] = sample / channels;
                                head = (head + 1) % Size;
                            }
                            lastSamples = timer.ElapsedMilliseconds;
                        }
                        finally { capture.ReleaseBuffer(frames); }
                        capture.GetNextPacketSize(out packet);
                    }
                    long now = timer.ElapsedMilliseconds;
                    if (now >= deviceCheck)
                    {
                        var current = DefaultOutput(enumerator);
                        try
                        {
                            string endpoint;
                            current.GetId(out endpoint);
                            if (!String.Equals(originalEndpoint, endpoint, StringComparison.Ordinal)) break;
                        }
                        finally { Marshal.ReleaseComObject(current); }
                        deviceCheck = now + 2000;
                    }
                    if (now >= next)
                    {
                        if (now - lastSamples > 110) Array.Clear(ring, 0, Size);
                        publish(FormatFrame(ring, head, real, imaginary, window, sampleRate));
                        next = now + 40;
                    }
                    Thread.Sleep(12);
                }
            }
            finally
            {
                if (started) try { audio.Stop(); } catch (COMException) { }
                if (format != IntPtr.Zero) Marshal.FreeCoTaskMem(format);
                if (capture != null) Marshal.ReleaseComObject(capture);
                if (audio != null) Marshal.ReleaseComObject(audio);
                if (device != null) Marshal.ReleaseComObject(device);
                Marshal.ReleaseComObject(enumerator);
            }
        }

        private static string FormatFrame(double[] ring, int head, double[] real, double[] imaginary, double[] window, int sampleRate)
        {
            var line = new StringBuilder(1200);
            line.Append("{\"wave\":[");
            double squares = 0;
            for (int i = 0; i < Size; i++)
            {
                double sample = ring[(head + i) % Size];
                squares += sample * sample;
                real[i] = sample * window[i];
                imaginary[i] = 0;
            }
            for (int i = 0; i < 96; i++)
            {
                if (i != 0) line.Append(',');
                Number(line, Math.Max(-1, Math.Min(1, ring[(head + i * Size / 96) % Size])));
            }
            Transform(real, imaginary);
            line.Append("],\"bins\":[");
            double bass = 0;
            for (int i = 0; i < 32; i++)
            {
                int from = Math.Max(1, (int)(45 * Math.Pow(400, i / 32.0) * Size / sampleRate));
                int to = Math.Min(Size / 2, Math.Max(from + 1, (int)(45 * Math.Pow(400, (i + 1) / 32.0) * Size / sampleRate)));
                double peak = 0;
                for (int bin = from; bin < to; bin++)
                    peak = Math.Max(peak, real[bin] * real[bin] + imaginary[bin] * imaginary[bin]);
                double level = Math.Min(1, Math.Sqrt(Math.Sqrt(peak) * 12 / Size));
                if (i < 7) bass += level / 7;
                if (i != 0) line.Append(',');
                Number(line, level);
            }
            line.Append("],\"energy\":");
            Number(line, Math.Min(1, Math.Sqrt(squares / Size) * 4));
            line.Append(",\"bass\":");
            Number(line, bass);
            return line.Append('}').ToString();
        }

        private static void Number(StringBuilder output, double value)
        {
            output.Append(value.ToString("0.###", CultureInfo.InvariantCulture));
        }

        private static void Transform(double[] real, double[] imaginary)
        {
            for (int i = 1, j = 0; i < Size; i++)
            {
                int bit = Size >> 1;
                while ((j & bit) != 0) { j ^= bit; bit >>= 1; }
                j ^= bit;
                if (i >= j) continue;
                double saved = real[i]; real[i] = real[j]; real[j] = saved;
            }
            for (int length = 2; length <= Size; length <<= 1)
            {
                int half = length / 2;
                double cos = Math.Cos(-2 * Math.PI / length), sin = Math.Sin(-2 * Math.PI / length);
                for (int start = 0; start < Size; start += length)
                {
                    double x = 1, y = 0;
                    for (int i = start; i < start + half; i++)
                    {
                        int j = i + half;
                        double rr = x * real[j] - y * imaginary[j], ii = x * imaginary[j] + y * real[j];
                        real[j] = real[i] - rr; imaginary[j] = imaginary[i] - ii;
                        real[i] += rr; imaginary[i] += ii;
                        double old = x; x = old * cos - y * sin; y = old * sin + y * cos;
                    }
                }
            }
        }
    }
}
