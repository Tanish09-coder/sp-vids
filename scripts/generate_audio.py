import asyncio
import json
import os
import subprocess
import wave
import numpy as np
import edge_tts

FFMPEG = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
FFPROBE = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe")
OUT_DIR = os.path.abspath("public/audio")
os.makedirs(OUT_DIR, exist_ok=True)

VOICE = "hi-IN-SwaraNeural"

SCENES = [
    {
        "id": "scene1",
        "start": 0.25,
        "max_dur": 3.45,
        "text_tts": "हर डॉक्टर का treatment approach अलग होता है।",
        "text_hinglish": "Har doctor ka treatment approach alag hota hai.",
        "subtitle_chunks": [
            "Har doctor ka",
            "treatment approach alag hota hai.",
        ],
        "rate": "+8%",
    },
    {
        "id": "scene2",
        "start": 4.25,
        "max_dur": 3.40,
        "text_tts": "लेकिन सबके लिए एक ही generic clinical pad?",
        "text_hinglish": "Lekin sabke liye ek hi generic clinical pad?",
        "subtitle_chunks": [
            "Lekin sabke liye",
            "ek hi generic clinical pad?",
        ],
        "rate": "+8%",
    },
    {
        "id": "scene3",
        "start": 8.20,
        "max_dur": 5.55,
        "text_tts": "Unnecessary sections, missing speciality specific details, और documentation का extra hassle!",
        "text_hinglish": "Unnecessary sections, missing speciality-specific details aur documentation ka extra hassle!",
        "subtitle_chunks": [
            "Unnecessary sections,",
            "missing speciality-specific details",
            "aur documentation ka extra hassle!",
        ],
        "rate": "+16%",
    },
    {
        "id": "scene4",
        "start": 14.35,
        "max_dur": 4.05,
        "text_tts": "इस problem का solution है Sure Plus!",
        "text_hinglish": "Is problem ka solution hai Sure+!",
        "subtitle_chunks": [
            "Is problem ka solution hai",
            "Sure+!",
        ],
        "rate": "+8%",
    },
    {
        "id": "scene5",
        "start": 19.25,
        "max_dur": 5.30,
        "text_tts": "अब हर speciality के लिए customised digital clinical pad.",
        "text_hinglish": "Ab har speciality ke liye customised digital clinical pad.",
        "subtitle_chunks": [
            "Ab har speciality ke liye",
            "customised digital clinical pad.",
        ],
        "rate": "+8%",
    },
    {
        "id": "scene6",
        "start": 25.30,
        "max_dur": 4.35,
        "text_tts": "Sure Plus, Your Speciality, Your Workflow, Your Digital Pad.",
        "text_hinglish": "Sure+ — Your Speciality. Your Workflow. Your Digital Pad.",
        "subtitle_chunks": [
            "Sure+ — Your Speciality.",
            "Your Workflow. Your Digital Pad.",
        ],
        "rate": "+12%",
    },
]


def get_duration(path: str) -> float:
    res = subprocess.run(
        [FFPROBE, "-v", "quiet", "-print_format", "json", "-show_format", path],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(json.loads(res.stdout)["format"]["duration"])


async def synth_one(text: str, out_mp3: str, rate: str):
    comm = edge_tts.Communicate(text, VOICE, rate=rate, pitch="+2Hz")
    await comm.save(out_mp3)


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
        capture_output=True,
        check=True,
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
    keep_chunks = []
    silent_run = 0
    for b_idx, r in enumerate(rms):
        chunk = arr[b_idx * sr_ms : (b_idx + 1) * sr_ms]
        if r < 0.008:
            silent_run += 1
            if silent_run <= 6:
                keep_chunks.append(chunk)
        else:
            silent_run = 0
            keep_chunks.append(chunk)
    if keep_chunks:
        arr = np.concatenate(keep_chunks, axis=0)

    peak = np.max(np.abs(arr))
    if peak > 0:
        arr = arr * (0.90 / peak)
    write_wav(wav_path, arr, sr)
    if os.path.exists(raw_wav):
        os.remove(raw_wav)


def build_subtitle_cues(start: float, dur: float, chunks: list[str]):
    total_chars = sum(len(c) for c in chunks)
    cues = []
    cur = start
    for idx, ch in enumerate(chunks):
        frac = len(ch) / max(1, total_chars)
        ch_dur = dur * frac
        end_t = start + dur + 0.15 if idx == len(chunks) - 1 else cur + ch_dur
        cues.append({"start": round(cur, 3), "end": round(end_t, 3), "text": ch})
        cur += ch_dur
    return cues


async def generate_voiceovers():
    timings = []
    for s in SCENES:
        mp3_path = os.path.join(OUT_DIR, f"vo_{s['id']}.mp3")
        wav_path = os.path.join(OUT_DIR, f"vo_{s['id']}.wav")
        rate_num = int(s["rate"].replace("%", "").replace("+", ""))

        dur = 0.0
        for attempt in range(4):
            rate_str = f"{rate_num:+d}%"
            await synth_one(s["text_tts"], mp3_path, rate_str)
            to_trimmed_wav(mp3_path, wav_path)
            dur = get_duration(wav_path)
            print(f"{s['id']} attempt {attempt+1} rate={rate_str}: {dur:.2f}s (max {s['max_dur']:.2f}s)")
            if dur <= s["max_dur"] or rate_num >= 24:
                break
            rate_num = min(24, rate_num + 5)

        timings.append({
            "id": s["id"],
            "start": s["start"],
            "duration": dur,
            "end": s["start"] + dur,
            "file": f"audio/vo_{s['id']}.wav",
            "hinglish": s["text_hinglish"],
            "subtitles": build_subtitle_cues(s["start"], dur, s["subtitle_chunks"]),
        })
    return timings


def generate_bgm(timings, duration=30.0, sr=44100):
    """Playful, warm upbeat marimba + pizzicato corporate-cartoon score at 112 BPM."""
    n = int(duration * sr)
    t = np.linspace(0, duration, n, endpoint=False)

    # Bright, friendly storytelling progression: Cmaj7 -> G6 -> Am7 -> Fmaj7
    chords = [
        [261.63, 329.63, 392.00, 493.88, 523.25],
        [246.94, 293.66, 392.00, 493.88, 587.33],
        [220.00, 261.63, 329.63, 392.00, 523.25],
        [174.61, 220.00, 261.63, 329.63, 440.00],
    ]
    bass_notes = [130.81, 98.00, 110.00, 87.31]

    beat_dur = 60.0 / 112.0  # ~0.5357s
    bar_dur = beat_dur * 4.0

    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

    # Warm felt pad
    for bar_idx in range(int(np.ceil(duration / bar_dur))):
        b_start = bar_idx * bar_dur
        b_end = min(duration, (bar_idx + 1) * bar_dur)
        i0, i1 = int(b_start * sr), int(b_end * sr)
        if i1 <= i0:
            continue
        lt = t[i0:i1] - b_start
        env = np.maximum(0.0, np.minimum(1.0, lt / 0.25) * np.minimum(1.0, (b_end - t[i0:i1]) / 0.25))
        chord = chords[bar_idx % len(chords)]
        pad = np.zeros(i1 - i0)
        for freq in chord[:3]:
            pad += np.sin(2 * np.pi * freq * lt)
        left[i0:i1] += 0.08 * pad * env
        right[i0:i1] += 0.08 * pad * env

    # Bouncy acoustic marimba / pizzicato eighth-note arpeggio
    step_dur = beat_dur / 2.0
    pattern = [0, 2, 4, 2, 1, 3, 4, 2]
    for step in range(int(duration / step_dur)):
        s_t = step * step_dur
        bar_idx = int(s_t / bar_dur)
        chord = chords[bar_idx % len(chords)]
        note = chord[pattern[step % len(pattern)]]
        i0 = int(s_t * sr)
        i1 = min(n, i0 + int(0.35 * sr))
        lt = t[i0:i1] - s_t
        marimba = (
            np.sin(2 * np.pi * note * lt)
            + 0.28 * np.sin(2 * np.pi * note * 4.0 * lt) * np.exp(-lt * 24.0)
        ) * np.exp(-lt * 11.0) * (1.0 - np.exp(-lt * 320.0))
        vel = 0.14 if step % 2 == 0 else 0.085
        pan = 0.36 if step % 2 == 0 else 0.64
        left[i0:i1] += vel * marimba * (1.0 - pan)
        right[i0:i1] += vel * marimba * pan

    # Friendly pizzicato bass bounce on beats 1 & 3 (and upbeat 2.5)
    for bar_idx in range(int(np.ceil(duration / bar_dur))):
        root = bass_notes[bar_idx % len(bass_notes)]
        for offset_beat, amp in [(0.0, 0.20), (1.5, 0.12), (2.0, 0.17), (3.0, 0.12)]:
            bt = bar_idx * bar_dur + offset_beat * beat_dur
            if bt >= duration:
                continue
            i0 = int(bt * sr)
            i1 = min(n, i0 + int(0.32 * sr))
            lt = t[i0:i1] - bt
            bass = (np.sin(2 * np.pi * root * lt) + 0.3 * np.sin(2 * np.pi * root * 2 * lt)) * np.exp(-lt * 8.0) * (1.0 - np.exp(-lt * 250.0))
            left[i0:i1] += amp * bass
            right[i0:i1] += amp * bass

    global_env = np.minimum(1.0, t / 0.6) * np.minimum(1.0, (duration - t) / 1.2)
    left *= global_env
    right *= global_env

    # Smooth ducking under narration
    duck = np.ones(n, dtype=np.float64)
    for tm in timings:
        s0 = max(0.0, tm["start"] - 0.15)
        s1 = min(duration, tm["end"] + 0.20)
        i0, i1 = int(s0 * sr), int(s1 * sr)
        seg_t = t[i0:i1]
        fade_down = np.clip((seg_t - s0) / 0.15, 0.0, 1.0)
        fade_up = np.clip((s1 - seg_t) / 0.22, 0.0, 1.0)
        dip = 1.0 - 0.66 * np.minimum(fade_down, fade_up)
        duck[i0:i1] = np.minimum(duck[i0:i1], dip)

    stereo = np.stack([left * duck, right * duck], axis=1)
    peak = np.max(np.abs(stereo))
    if peak > 0:
        stereo = stereo * (0.34 / peak)
    write_wav(os.path.join(OUT_DIR, "bgm_corporate.wav"), stereo, sr)
    print("Generated cartoon BGM.")


def generate_sfx(duration=30.0, sr=44100):
    n = int(duration * sr)
    t = np.linspace(0, duration, n, endpoint=False)
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(77)

    def add_whoosh(center_t, amp=0.14):
        w_dur = 0.42
        s0, s1 = max(0.0, center_t - w_dur / 2), min(duration, center_t + w_dur / 2)
        i0, i1 = int(s0 * sr), int(s1 * sr)
        if i1 <= i0:
            return
        lt = t[i0:i1] - s0
        phase = np.clip(lt / (s1 - s0), 0.0, 1.0)
        env = np.maximum(0.0, np.sin(np.pi * phase)) ** 1.6
        noise = rng.normal(0, 1, i1 - i0)
        soft = np.convolve(noise, np.ones(40) / 40.0, mode="same")
        tone = 0.3 * np.sin(2 * np.pi * (200 + 260 * phase) * lt)
        sig = amp * env * (soft * 1.5 + tone)
        left[i0:i1] += sig * 0.92
        right[i0:i1] += sig * 1.0

    def add_thud(start_t, amp=0.18):
        i0 = int(start_t * sr)
        i1 = min(n, i0 + int(0.16 * sr))
        lt = t[i0:i1] - start_t
        freq = 160.0 * np.exp(-lt * 25.0) + 60.0
        sig = amp * np.sin(2 * np.pi * np.cumsum(freq) / sr) * np.exp(-lt * 22.0)
        left[i0:i1] += sig
        right[i0:i1] += sig

    def add_pop(start_t, f0=520.0, f1=980.0, amp=0.11):
        i0 = int(start_t * sr)
        i1 = min(n, i0 + int(0.11 * sr))
        lt = t[i0:i1] - start_t
        phase = np.clip(lt / 0.11, 0.0, 1.0)
        freq = f0 + (f1 - f0) * phase
        sig = amp * np.sin(2 * np.pi * np.cumsum(freq) / sr) * np.exp(-lt * 26.0)
        left[i0:i1] += sig
        right[i0:i1] += sig

    def add_sparkle(start_t, freqs=(523.25, 659.25, 783.99, 1046.5, 1318.5), amp=0.10):
        for idx, f in enumerate(freqs):
            st = start_t + idx * 0.055
            if st >= duration:
                continue
            i0 = int(st * sr)
            i1 = min(n, i0 + int(0.75 * sr))
            lt = t[i0:i1] - st
            sig = amp * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 400.0))
            left[i0:i1] += sig * (0.85 if idx % 2 == 0 else 1.0)
            right[i0:i1] += sig * (1.0 if idx % 2 == 0 else 0.85)

    # Transitions
    for tr in [4.0, 8.0, 14.0, 19.0, 25.0]:
        add_whoosh(tr, amp=0.14)

    # Scene 2 generic pad drops + confused bubble pops
    for th in [4.45, 4.70, 4.95]:
        add_thud(th, amp=0.14)
    for bp in [5.55, 5.85, 6.15]:
        add_pop(bp, f0=480, f1=880, amp=0.09)

    # Scene 3 comedic scribbles / paper rustles
    for sc in [8.8, 10.2, 11.6]:
        add_whoosh(sc, amp=0.08)

    # Scene 4 Sure+ sparkle morph
    add_sparkle(14.3, amp=0.10)
    add_sparkle(16.4, freqs=(659.25, 783.99, 1046.5, 1318.5), amp=0.08)

    # Scene 5 three custom tablet UI pops
    for tp in [19.6, 21.3, 23.0]:
        add_pop(tp, f0=620, f1=1080, amp=0.08)

    # Scene 6 brand finale chord
    add_sparkle(25.25, freqs=(523.25, 659.25, 783.99, 1046.5), amp=0.10)

    write_wav(os.path.join(OUT_DIR, "sfx_track.wav"), np.stack([left, right], axis=1), sr)
    print("Generated cartoon SFX.")


async def main():
    timings = await generate_voiceovers()
    with open(os.path.join(OUT_DIR, "vo_timings.json"), "w", encoding="utf-8") as f:
        json.dump(timings, f, indent=2)
    generate_bgm(timings)
    generate_sfx()
    print("\nCartoon VO Timings:")
    for tm in timings:
        print(f"  {tm['id']}: {tm['start']:.2f}s -> {tm['end']:.2f}s ({tm['duration']:.2f}s)")


if __name__ == "__main__":
    asyncio.run(main())
