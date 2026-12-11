import asyncio
import json
import os
import subprocess
import wave
import numpy as np
import edge_tts

FFMPEG = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
FFPROBE = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe")
OUT_DIR = os.path.abspath("public/audio/nlt")
os.makedirs(OUT_DIR, exist_ok=True)

# Natural, warm, expressive Indian English narrator voice
VOICE = "en-IN-NeerjaExpressiveNeural"

# Beat-by-beat lines so visuals and subtitles lock 1:1 to exact spoken timestamps
LINES = [
    # Scene 1 - The Problem
    {"id": "s1_riya", "scene": 1, "pause_after": 0.35, "rate": "+2%",
     "text": "Meet Riya. She had a doctor's appointment today, but completely forgot about it."},
    {"id": "s1_priya", "scene": 1, "pause_after": 0.35, "rate": "+2%",
     "text": "Meet Priya. She needs her prescription, but can't find where she kept it."},
    {"id": "s1_jiya", "scene": 1, "pause_after": 0.35, "rate": "+2%",
     "text": "And here's Jiya. She needs to show her previous medical report, but it's nowhere to be found."},
    {"id": "s1_patient4", "scene": 1, "pause_after": 0.55, "rate": "+2%",
     "text": "And one more patient. He wants to check his consultation bill, but can't find that either!"},
    {"id": "s1_summary", "scene": 1, "pause_after": 0.60, "rate": "+0%",
     "text": "Different patients. Different problems. But one common frustration."},

    # Scene 2 - The Solution
    {"id": "s2_intro", "scene": 2, "pause_after": 0.40, "rate": "+2%",
     "text": "But what if managing all these little things became easier? Introducing Sure Plus — Your Smart Clinic Management Solution."},
    {"id": "s2_connected", "scene": 2, "pause_after": 0.35, "rate": "+2%",
     "text": "With Sure Plus, your patients stay connected with your clinic, even after they leave."},
    {"id": "s2_riya", "scene": 2, "pause_after": 0.30, "rate": "+4%",
     "text": "Riya never misses her appointment because she receives call reminders and WhatsApp reminders."},
    {"id": "s2_priya", "scene": 2, "pause_after": 0.30, "rate": "+4%",
     "text": "Priya can easily access her prescription right on her phone."},
    {"id": "s2_jiya", "scene": 2, "pause_after": 0.30, "rate": "+4%",
     "text": "Jiya can find her previous medical reports whenever she needs them."},
    {"id": "s2_patient4", "scene": 2, "pause_after": 0.60, "rate": "+3%",
     "text": "And that last patient? His consultation bill is right there on WhatsApp!"},

    # Scene 3 - The Emotional Connection
    {"id": "s3_emotion1", "scene": 3, "pause_after": 0.30, "rate": "+0%",
     "text": "Because taking care of patients isn't just about treating them during a consultation."},
    {"id": "s3_emotion2", "scene": 3, "pause_after": 0.60, "rate": "+0%",
     "text": "It's about staying connected, making their experience easier, and being there when they need you."},

    # Scene 4 - Brand Reveal
    {"id": "s4_cta1", "scene": 4, "pause_after": 0.35, "rate": "+2%",
     "text": "So, don't let patients slip through the cracks. Make every interaction count."},
    {"id": "s4_cta2", "scene": 4, "pause_after": 0.35, "rate": "+2%",
     "text": "Choose Sure Plus. Manage your clinic smarter. Take care of your patients better."},
    {"id": "s4_tagline", "scene": 4, "pause_after": 0.85, "rate": "+0%",
     "text": "Sure Plus — Better Connected. Better Care."},
]


def get_duration(path: str) -> float:
    res = subprocess.run(
        [FFPROBE, "-v", "quiet", "-print_format", "json", "-show_format", path],
        capture_output=True, text=True, check=True,
    )
    return float(json.loads(res.stdout)["format"]["duration"])


def write_wav(path: str, stereo_float: np.ndarray, sr: int = 44100):
    data = np.nan_to_num(stereo_float, nan=0.0, posinf=0.0, neginf=0.0)
    data = np.clip(data, -0.98, 0.98)
    pcm = (data * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def to_trimmed_wav(mp3_path: str, wav_path: str):
    raw_wav = wav_path + ".raw.wav"
    subprocess.run(
        [FFMPEG, "-y", "-i", mp3_path, "-ar", "44100", "-ac", "2", raw_wav],
        capture_output=True, check=True,
    )
    with wave.open(raw_wav, "rb") as wf:
        sr = wf.getframerate()
        nch = wf.getnchannels()
        frames = wf.readframes(wf.getnframes())
    arr = np.frombuffer(frames, dtype=np.int16).astype(np.float64) / 32768.0
    arr = arr.reshape(-1, 2) if nch == 2 else np.stack([arr, arr], axis=1)

    mag = np.max(np.abs(arr), axis=1)
    idx = np.where(mag > 0.01)[0]
    if len(idx) > 0:
        pad = int(0.035 * sr)
        arr = arr[max(0, idx[0] - pad) : min(len(arr), idx[-1] + pad)]

    sr_ms = int(0.02 * sr)
    rms = np.array([
        np.sqrt(np.mean(arr[k : k + sr_ms] ** 2))
        for k in range(0, len(arr), sr_ms)
    ])
    keep = []
    silent = 0
    for b_idx, r in enumerate(rms):
        chunk = arr[b_idx * sr_ms : (b_idx + 1) * sr_ms]
        if r < 0.008:
            silent += 1
            if silent <= 8:
                keep.append(chunk)
        else:
            silent = 0
            keep.append(chunk)
    if keep:
        arr = np.concatenate(keep, axis=0)

    peak = np.max(np.abs(arr))
    if peak > 0:
        arr = arr * (0.90 / peak)
    write_wav(wav_path, arr, sr)
    if os.path.exists(raw_wav):
        os.remove(raw_wav)


def split_subtitles(text: str, start: float, dur: float):
    # Split cleanly at sentence punctuation or ~7-word chunks
    display = text.replace("Sure Plus", "Sure+")
    words = display.split()
    chunks = []
    buf = []
    for w in words:
        buf.append(w)
        if len(buf) >= 7 or w.endswith((".", "!", "?", "—")):
            chunks.append(" ".join(buf))
            buf = []
    if buf:
        chunks.append(" ".join(buf))

    total_chars = sum(len(c) for c in chunks)
    cues = []
    cur = start
    for i, c in enumerate(chunks):
        cd = dur * (len(c) / max(1, total_chars))
        cues.append({
            "start": round(cur, 3),
            "end": round(cur + cd + (0.12 if i == len(chunks) - 1 else 0.0), 3),
            "text": c,
        })
        cur += cd
    return cues


async def generate_all_vo():
    t_cursor = 0.35
    lines_out = []
    scene_bounds = {}

    for line in LINES:
        mp3_path = os.path.join(OUT_DIR, f"{line['id']}.mp3")
        wav_path = os.path.join(OUT_DIR, f"{line['id']}.wav")
        comm = edge_tts.Communicate(line["text"], VOICE, rate=line["rate"], pitch="+0Hz")
        await comm.save(mp3_path)
        to_trimmed_wav(mp3_path, wav_path)
        dur = get_duration(wav_path)

        sc = str(line["scene"])
        if sc not in scene_bounds:
            scene_bounds[sc] = {"start": 0.0 if sc == "1" else round(t_cursor - 0.25, 3)}

        entry = {
            "id": line["id"],
            "scene": line["scene"],
            "start": round(t_cursor, 3),
            "duration": round(dur, 3),
            "end": round(t_cursor + dur, 3),
            "file": f"audio/nlt/{line['id']}.wav",
            "text": line["text"].replace("Sure Plus", "Sure+"),
            "subtitles": split_subtitles(line["text"], t_cursor, dur),
        }
        lines_out.append(entry)
        t_cursor += dur + line["pause_after"]
        scene_bounds[sc]["end"] = round(t_cursor, 3)

    # Round total duration neatly to whole frame multiple at 30fps
    total_dur = round(t_cursor + 0.3, 2)
    total_frames = int(np.ceil(total_dur * 30.0))
    total_dur = round(total_frames / 30.0, 3)
    scene_bounds["4"]["end"] = total_dur

    # Make scene boundaries contiguous
    for s_idx in ["1", "2", "3"]:
        nxt = str(int(s_idx) + 1)
        scene_bounds[nxt]["start"] = scene_bounds[s_idx]["end"]

    return lines_out, scene_bounds, total_dur, total_frames


def generate_bgm(lines_out, total_dur: float, sr: int = 44100):
    """Warm, empathetic & uplifting acoustic-corporate storytelling score at 104 BPM."""
    n = int(total_dur * sr)
    t = np.linspace(0, total_dur, n, endpoint=False)

    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [246.94, 293.66, 392.00, 493.88],  # G/B
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
    ]
    roots = [130.81, 123.47, 110.00, 87.31]
    beat_dur = 60.0 / 104.0
    bar_dur = beat_dur * 4.0

    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

    for bar_idx in range(int(np.ceil(total_dur / bar_dur))):
        b0 = bar_idx * bar_dur
        b1 = min(total_dur, (bar_idx + 1) * bar_dur)
        i0, i1 = int(b0 * sr), int(b1 * sr)
        if i1 <= i0:
            continue
        lt = t[i0:i1] - b0
        env = np.maximum(0.0, np.minimum(1.0, lt / 0.35) * np.minimum(1.0, (b1 - t[i0:i1]) / 0.35))
        chord = chords[bar_idx % len(chords)]
        pad_l = np.zeros(i1 - i0)
        pad_r = np.zeros(i1 - i0)
        for k, f in enumerate(chord):
            s = np.sin(2 * np.pi * f * lt) + 0.25 * np.sin(2 * np.pi * f * 1.002 * lt)
            pan = 0.35 + k * 0.1
            pad_l += s * (1.0 - pan)
            pad_r += s * pan
        bass = 0.45 * np.sin(2 * np.pi * roots[bar_idx % len(roots)] * lt) * np.exp(-lt * 0.5)
        left[i0:i1] += (0.12 * pad_l + 0.14 * bass) * env
        right[i0:i1] += (0.12 * pad_r + 0.14 * bass) * env

    # Soft marimba arpeggio
    step_dur = beat_dur / 2.0
    for step in range(int(total_dur / step_dur)):
        s_t = step * step_dur
        chord = chords[int(s_t / bar_dur) % len(chords)]
        note = chord[(step * 2 + (step // 4)) % len(chord)]
        i0 = int(s_t * sr)
        i1 = min(n, i0 + int(0.38 * sr))
        lt = t[i0:i1] - s_t
        pluck = (np.sin(2 * np.pi * note * lt) + 0.2 * np.sin(2 * np.pi * note * 3 * lt) * np.exp(-lt * 20)) * np.exp(-lt * 10.0) * (1.0 - np.exp(-lt * 280.0))
        vel = 0.10 if step % 2 == 0 else 0.06
        pan = 0.38 if step % 2 == 0 else 0.62
        left[i0:i1] += vel * pluck * (1.0 - pan)
        right[i0:i1] += vel * pluck * pan

    global_env = np.minimum(1.0, t / 0.8) * np.minimum(1.0, (total_dur - t) / 1.5)
    left *= global_env
    right *= global_env

    # Smooth ducking under narration
    duck = np.ones(n, dtype=np.float64)
    for ln in lines_out:
        s0 = max(0.0, ln["start"] - 0.15)
        s1 = min(total_dur, ln["end"] + 0.20)
        i0, i1 = int(s0 * sr), int(s1 * sr)
        st = t[i0:i1]
        fd = np.clip((st - s0) / 0.15, 0.0, 1.0)
        fu = np.clip((s1 - st) / 0.22, 0.0, 1.0)
        dip = 1.0 - 0.66 * np.minimum(fd, fu)
        duck[i0:i1] = np.minimum(duck[i0:i1], dip)

    stereo = np.stack([left * duck, right * duck], axis=1)
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo * (0.34 / peak)
    write_wav(os.path.join(OUT_DIR, "bgm_nlt.wav"), stereo, sr)


def generate_sfx(lines_out, scene_bounds, total_dur: float, sr: int = 44100):
    n = int(total_dur * sr)
    t = np.linspace(0, total_dur, n, endpoint=False)
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(108)

    def add_whoosh(ct, amp=0.13):
        s0, s1 = max(0.0, ct - 0.21), min(total_dur, ct + 0.21)
        i0, i1 = int(s0 * sr), int(s1 * sr)
        if i1 <= i0:
            return
        lt = t[i0:i1] - s0
        ph = np.clip(lt / (s1 - s0), 0.0, 1.0)
        env = np.maximum(0.0, np.sin(np.pi * ph)) ** 1.6
        soft = np.convolve(rng.normal(0, 1, i1 - i0), np.ones(40) / 40.0, mode="same")
        sig = amp * env * (soft * 1.4 + 0.25 * np.sin(2 * np.pi * (190 + 240 * ph) * lt))
        left[i0:i1] += sig * 0.92
        right[i0:i1] += sig

    def add_chime(st, freqs=(587.33, 739.99, 880.0, 1174.66), amp=0.10):
        for idx, f in enumerate(freqs):
            t0 = st + idx * 0.055
            if t0 >= total_dur:
                continue
            i0, i1 = int(t0 * sr), min(n, int((t0 + 0.75) * sr))
            lt = t[i0:i1] - t0
            sig = amp * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 400.0))
            left[i0:i1] += sig
            right[i0:i1] += sig

    def add_ping(st, freq=880.0, amp=0.09):
        if st >= total_dur:
            return
        i0, i1 = int(st * sr), min(n, int((st + 0.18) * sr))
        lt = t[i0:i1] - st
        sig = amp * (np.sin(2 * np.pi * freq * lt) + 0.4 * np.sin(2 * np.pi * freq * 1.5 * lt)) * np.exp(-lt * 18.0)
        left[i0:i1] += sig
        right[i0:i1] += sig

    # Scene transitions
    for sc in ["2", "3", "4"]:
        add_whoosh(scene_bounds[sc]["start"], amp=0.14)

    # Problem pops in Scene 1 & WhatsApp/phone dings in Scene 2
    by_id = {ln["id"]: ln for ln in lines_out}
    for key, f in [("s1_riya", 520), ("s1_priya", 540), ("s1_jiya", 560), ("s1_patient4", 580)]:
        add_ping(by_id[key]["start"] + 0.4, freq=f, amp=0.06)

    add_chime(by_id["s2_intro"]["start"] + 1.8, amp=0.09)
    for key in ["s2_riya", "s2_priya", "s2_jiya", "s2_patient4"]:
        add_ping(by_id[key]["start"] + 0.5, freq=1046.5, amp=0.085)

    add_chime(by_id["s4_tagline"]["start"], amp=0.10)
    write_wav(os.path.join(OUT_DIR, "sfx_nlt.wav"), np.stack([left, right], axis=1), sr)


async def main():
    lines_out, scene_bounds, total_dur, total_frames = await generate_all_vo()
    meta = {
        "fps": 30,
        "totalDurationSec": total_dur,
        "totalFrames": total_frames,
        "scenes": {
            sc: {
                "startSec": b["start"],
                "endSec": b["end"],
                "startFrame": int(round(b["start"] * 30)),
                "endFrame": int(round(b["end"] * 30)),
                "durationFrames": int(round(b["end"] * 30)) - int(round(b["start"] * 30)),
            }
            for sc, b in scene_bounds.items()
        },
        "lines": lines_out,
    }
    with open(os.path.join(OUT_DIR, "nlt_timings.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)
    generate_bgm(lines_out, total_dur)
    generate_sfx(lines_out, scene_bounds, total_dur)
    print(f"Total duration: {total_dur:.2f}s ({total_frames} frames @ 30fps)")
    for sc, sb in meta["scenes"].items():
        print(f"  Scene {sc}: {sb['startSec']:.2f}s -> {sb['endSec']:.2f}s (frames {sb['startFrame']}..{sb['endFrame']}, dur={sb['durationFrames']})")


if __name__ == "__main__":
    asyncio.run(main())
