import json
import os
import subprocess
import wave
import numpy as np

FFMPEG = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
NLT_DIR = os.path.abspath("public/audio/nlt")

with open(os.path.join(NLT_DIR, "nlt_timings.json"), "r", encoding="utf-8") as f:
    meta = json.load(f)


def read_wav(path):
    with wave.open(path, "rb") as wf:
        sr = wf.getframerate()
        nch = wf.getnchannels()
        raw = wf.readframes(wf.getnframes())
    arr = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768.0
    return (arr.reshape(-1, 2) if nch == 2 else np.stack([arr, arr], axis=1)), sr


bgm, sr = read_wav(os.path.join(NLT_DIR, "bgm_nlt.wav"))
sfx, _ = read_wav(os.path.join(NLT_DIR, "sfx_nlt.wav"))
n = max(len(bgm), len(sfx), int(meta["totalDurationSec"] * sr))

mix = np.zeros((n, 2), dtype=np.float64)
mix[: len(bgm)] += bgm * 0.76
mix[: len(sfx)] += sfx * 0.85

for ln in meta["lines"]:
    vo_path = os.path.abspath(os.path.join("public", ln["file"]))
    vo, _ = read_wav(vo_path)
    i0 = int(round(ln["start"] * sr))
    i1 = min(n, i0 + len(vo))
    mix[i0:i1] += vo[: i1 - i0] * 1.0

mix = np.clip(mix, -0.98, 0.98)
master_wav = os.path.join(NLT_DIR, "master_nlt.wav")
master_mp3 = os.path.join(NLT_DIR, "master_nlt.mp3")

with wave.open(master_wav, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    wf.writeframes((mix * 32767.0).astype(np.int16).tobytes())

subprocess.run(
    [FFMPEG, "-y", "-i", master_wav, "-b:a", "192k", master_mp3],
    capture_output=True,
    check=True,
)

# Remove bulky intermediate wav/mp3 files so public/ stays super lean
for fname in os.listdir(NLT_DIR):
    if fname not in ("nlt_timings.json", "master_nlt.mp3"):
        os.remove(os.path.join(NLT_DIR, fname))

print("Mixed master_nlt.mp3 size:", os.path.getsize(master_mp3), "bytes")
