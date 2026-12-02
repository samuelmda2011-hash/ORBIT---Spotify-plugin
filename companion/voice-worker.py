"""One local synthesis job. Reads text from stdin and writes a WAV to a private directory."""
import ctypes
import json
from pathlib import Path
import sys
import time
import wave


def peak_memory_mb():
    if sys.platform == "win32":
        from ctypes import wintypes
        class Counters(ctypes.Structure):
            _fields_ = [
                ("cb", wintypes.DWORD), ("page_faults", wintypes.DWORD),
                *[(name, ctypes.c_size_t) for name in (
                    "peak_working_set", "working_set", "peak_paged", "paged",
                    "peak_nonpaged", "nonpaged", "pagefile", "peak_pagefile",
                )],
            ]
        counters = Counters()
        counters.cb = ctypes.sizeof(counters)
        current = ctypes.windll.kernel32.GetCurrentProcess
        current.restype = wintypes.HANDLE
        info = ctypes.windll.psapi.GetProcessMemoryInfo
        info.argtypes = [wintypes.HANDLE, ctypes.POINTER(Counters), wintypes.DWORD]
        if info(current(), ctypes.byref(counters), counters.cb):
            return round(counters.peak_working_set / (1024 * 1024))
        return None
    import resource
    peak = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
    return round(peak / (1024 * 1024 if sys.platform == "darwin" else 1024))


def main():
    engine, voice, folder, output = sys.argv[1:]
    folder = Path(folder)
    request = json.load(sys.stdin)
    start = time.perf_counter()
    cpu = time.process_time()
    if engine == "piper":
        from piper import PiperVoice, SynthesisConfig
        model = PiperVoice.load(folder / f"{voice}.onnx", use_cuda=False)
        with wave.open(output, "wb") as wav:
            model.synthesize_wav(request["text"], wav,
                                 syn_config=SynthesisConfig(length_scale=1 / request["speed"]))
    elif engine == "kokoro":
        from kokoro_onnx import Kokoro
        import numpy as np
        model = Kokoro(str(folder / "kokoro-v1.0.int8.onnx"), str(folder / "voices-v1.0.bin"))
        samples, rate = model.create(request["text"], voice, speed=request["speed"], lang="pt-br")
        pcm = (np.clip(samples, -1, 1) * 32767).astype("<i2")
        with wave.open(output, "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(rate)
            wav.writeframes(pcm.tobytes())
    else:
        raise ValueError("Engine inválido")
    with wave.open(output, "rb") as wav:
        duration = wav.getnframes() / wav.getframerate()
    print(json.dumps({
        "ramMiB": peak_memory_mb(),
        "cpuMs": round((time.process_time() - cpu) * 1000),
        "synthesisMs": round((time.perf_counter() - start) * 1000),
        "audioMs": round(duration * 1000),
    }))


if __name__ == "__main__":
    main()
