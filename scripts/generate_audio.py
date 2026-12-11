#!/usr/bin/env python3
"""Generate lightweight, cozy procedural WAV sound effects for Pocket Bakery."""
import math
import os
import random
import struct
import wave

SAMPLE_RATE = 22050
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "audio")
os.makedirs(OUT_DIR, exist_ok=True)


def write_wav(filename, samples):
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.95, min(0.95, s))
            frames += struct.pack("<h", int(clamped * 32767))
        wf.writeframes(bytes(frames))


def gen_tap():
    dur = 0.08
    n = int(SAMPLE_RATE * dur)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 55)
        freq = 520 - 180 * (t / dur)
        out.append(0.45 * env * math.sin(2 * math.pi * freq * t))
    write_wav("tap.wav", out)


def gen_squish():
    dur = 0.14
    n = int(SAMPLE_RATE * dur)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * t / dur) * math.exp(-t * 14)
        freq = 180 + 160 * math.sin(math.pi * t / dur)
        noise = (random.random() * 2 - 1) * 0.06
        out.append(0.42 * env * (math.sin(2 * math.pi * freq * t) + noise))
    write_wav("squish.wav", out)


def gen_roll():
    dur = 0.16
    n = int(SAMPLE_RATE * dur)
    out = []
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * t / dur)
        raw = random.random() * 2 - 1
        lp = lp * 0.82 + raw * 0.18
        wood = 0.15 * math.sin(2 * math.pi * (140 + 40 * t / dur) * t)
        out.append(0.38 * env * (lp * 0.7 + wood))
    write_wav("roll.wav", out)


def gen_sprinkle():
    dur = 0.18
    n = int(SAMPLE_RATE * dur)
    out = []
    freqs = [1318.5, 1567.9, 1975.5]
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for idx, f in enumerate(freqs):
            dt = t - idx * 0.035
            if dt > 0:
                val += 0.22 * math.exp(-dt * 28) * math.sin(2 * math.pi * f * dt)
        out.append(val)
    write_wav("sprinkle.wav", out)


def gen_slice():
    dur = 0.15
    n = int(SAMPLE_RATE * dur)
    out = []
    prev = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * t / dur) * math.exp(-t * 10)
        raw = random.random() * 2 - 1
        hp = raw - prev * 0.7
        prev = raw
        tone = 0.18 * math.sin(2 * math.pi * (900 + 600 * t / dur) * t)
        out.append(0.36 * env * (hp * 0.65 + tone))
    write_wav("slice.wav", out)


def gen_ding():
    dur = 0.75
    n = int(SAMPLE_RATE * dur)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 4.8)
        s = (
            0.55 * math.sin(2 * math.pi * 1567.98 * t)
            + 0.25 * math.sin(2 * math.pi * 3135.96 * t) * math.exp(-t * 3)
            + 0.12 * math.sin(2 * math.pi * 4703.9 * t) * math.exp(-t * 6)
        )
        out.append(0.5 * env * s)
    write_wav("ding.wav", out)


def gen_success():
    dur = 0.85
    n = int(SAMPLE_RATE * dur)
    notes = [(0.0, 523.25), (0.11, 659.25), (0.22, 783.99), (0.34, 1046.5)]
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for start, f in notes:
            dt = t - start
            if dt >= 0:
                env = min(1.0, dt * 80) * math.exp(-dt * 5.2)
                val += 0.28 * env * (
                    math.sin(2 * math.pi * f * dt) + 0.3 * math.sin(2 * math.pi * f * 2 * dt)
                )
        out.append(val)
    write_wav("success.wav", out)


def gen_fail():
    dur = 0.65
    n = int(SAMPLE_RATE * dur)
    notes = [(0.0, 392.0, 349.2), (0.22, 329.6, 261.6)]
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for start, f1, f2 in notes:
            dt = t - start
            if 0 <= dt <= 0.35:
                env = min(1.0, dt * 40) * math.exp(-dt * 6.5)
                f = f1 + (f2 - f1) * min(1.0, dt / 0.28)
                val += 0.35 * env * (
                    math.sin(2 * math.pi * f * dt) + 0.2 * math.sin(2 * math.pi * f * 2 * dt)
                )
        out.append(val)
    write_wav("fail.wav", out)


if __name__ == "__main__":
    random.seed(42)
    gen_tap()
    gen_squish()
    gen_roll()
    gen_sprinkle()
    gen_slice()
    gen_ding()
    gen_success()
    gen_fail()
    print("Generated 8 audio files in", OUT_DIR)
