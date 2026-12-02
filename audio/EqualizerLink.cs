using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Win32;

namespace Orbit
{
    // Writes ORBIT-EQ.txt next to the Equalizer APO configuration and makes sure config.txt includes it.
    // Equalizer APO reloads its configuration by itself, so the new curve is heard right away.
    internal static class EqualizerLink
    {
        private const string IncludeLine = "Include: ORBIT-EQ.txt";
        private const string FileName = "ORBIT-EQ.txt";
        private static readonly UTF8Encoding Utf8 = new UTF8Encoding(false);
        private static readonly Regex Allowed = new Regex(
            @"\A(?:#[^\r\n]*|Preamp: -?\d{1,3}(?:\.\d{1,3})? dB|Filter \d{1,2}: ON (?:PK|LS|HS|HPQ|LPQ) Fc \d{1,5}(?:\.\d{1,3})? Hz(?: Gain -?\d{1,3}(?:\.\d{1,3})? dB)?(?: Q \d{1,3}(?:\.\d{1,3})?)?)?\z",
            RegexOptions.CultureInvariant);
        private static readonly Regex IncludeFound = new Regex(
            @"^\s*Include:\s*ORBIT-EQ\.txt\s*$", RegexOptions.Multiline | RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        private static readonly object Gate = new object();

        private static string ConfigDirectory()
        {
            string root = null;
            try
            {
                using (RegistryKey hive = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, RegistryView.Registry64))
                using (RegistryKey key = hive.OpenSubKey(@"SOFTWARE\EqualizerAPO"))
                {
                    if (key != null) root = key.GetValue("InstallPath") as string;
                }
            }
            catch (Exception) { }
            if (string.IsNullOrEmpty(root))
            {
                string programs = Environment.GetEnvironmentVariable("ProgramW6432");
                if (string.IsNullOrEmpty(programs)) programs = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
                string candidate = Path.Combine(programs, "EqualizerAPO");
                if (Directory.Exists(candidate)) root = candidate;
            }
            if (string.IsNullOrEmpty(root)) return null;
            try
            {
                string config = Path.Combine(root, "config");
                return Directory.Exists(config) ? config : null;
            }
            catch (ArgumentException) { return null; }
        }

        private static string Flag(bool value) { return value ? "true" : "false"; }

        public static string Status()
        {
            string directory = ConfigDirectory();
            bool linked = false;
            if (directory != null)
            {
                try
                {
                    string main = Path.Combine(directory, "config.txt");
                    linked = File.Exists(main) && IncludeFound.IsMatch(File.ReadAllText(main));
                }
                catch (IOException) { }
                catch (UnauthorizedAccessException) { }
            }
            return "{\"installed\":" + Flag(directory != null) + ",\"linked\":" + Flag(linked) + "}";
        }

        private static string Error(string message)
        {
            return "{\"error\":\"" + message + "\"}";
        }

        // Returns JSON. `ok` tells the HTTP layer which status to use.
        public static string Apply(string text, out bool ok)
        {
            ok = false;
            if (text == null || text.Length > 4096) return Error("Perfil de EQ grande demais.");
            string[] lines = text.Split(new[] { "\r\n", "\n" }, StringSplitOptions.None);
            if (lines.Length > 40) return Error("Perfil de EQ com filtros demais.");
            foreach (string line in lines)
            {
                if (!Allowed.IsMatch(line)) return Error("Perfil de EQ nao reconhecido.");
            }
            string directory = ConfigDirectory();
            if (directory == null) return Error("Equalizer APO nao encontrado.");
            lock (Gate)
            {
                try
                {
                    string main = Path.Combine(directory, "config.txt");
                    File.WriteAllText(Path.Combine(directory, FileName), string.Join("\r\n", lines).TrimEnd() + "\r\n", Utf8);
                    string content = File.Exists(main) ? File.ReadAllText(main) : "";
                    if (!IncludeFound.IsMatch(content))
                    {
                        string backup = main + ".orbit-backup";
                        if (File.Exists(main) && !File.Exists(backup)) File.Copy(main, backup);
                        File.WriteAllText(main, content.TrimEnd() + "\r\n" + IncludeLine + "\r\n", Utf8);
                    }
                    ok = true;
                    return "{\"applied\":true}";
                }
                catch (UnauthorizedAccessException)
                {
                    return Error("Sem permissao para gravar na pasta config do Equalizer APO.");
                }
                catch (IOException)
                {
                    return Error("Nao foi possivel gravar o perfil do Equalizer APO.");
                }
            }
        }
    }
}
