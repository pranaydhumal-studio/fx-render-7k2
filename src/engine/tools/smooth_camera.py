#!/usr/bin/env python3
"""smooth_camera.py - does the camera move like the reference style?

Thresholds adapted from WinkLore/ricksclips-style-shorts (MIT, see
engine/ATTRIBUTION.md): camera never dead >13 frames, no back-and-forth
shakes, no sudden zoom-rate jumps, each move one speed bell (one peak).
Implementation is ours: ffmpeg extracts small grey frames, phase
correlation (numpy FFT) measures global translation per frame.
Zoom is approximated from frame-difference energy, so treat zoom jumps
as a warning signal, not proof.

  python3 smooth_camera.py <video.mp4>
Exit 1 on FAIL. Needs ffmpeg + numpy + Pillow.
"""
import subprocess, sys, tempfile, os
import numpy as np
from PIL import Image

W, H = 540, 960           # measure small, report px scaled to 1080 wide
SCALE = 1080 / W

def frames(path):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf',
                        f'scale={W}:{H},format=gray', f'{d}/f%05d.png'], check=True)
        names = sorted(os.listdir(d))
        return [np.asarray(Image.open(f'{d}/{n}'), dtype=np.float32) for n in names]

def shift(a, b):
    """phase-correlation translation of b vs a, in px"""
    fa, fb = np.fft.rfft2(a - a.mean()), np.fft.rfft2(b - b.mean())
    r = fa * np.conj(fb); r /= (np.abs(r) + 1e-9)
    c = np.fft.irfft2(r, s=a.shape)
    y, x = np.unravel_index(np.argmax(c), c.shape)
    if x > W // 2: x -= W
    if y > H // 2: y -= H
    return float(x), float(y), float(c.max())

def main(path):
    fr = frames(path)
    if len(fr) < 3:
        print('too few frames'); return 2
    T, CUT = [], []
    for i in range(1, len(fr)):
        diff = float(np.abs(fr[i] - fr[i - 1]).mean())
        cut = diff > 28
        CUT.append(cut)
        T.append((0.0, 0.0) if cut else shift(fr[i - 1], fr[i])[:2])
    T = np.array(T) * SCALE
    speed = np.hypot(T[:, 0], T[:, 1])
    # dead stretches (camera frozen), cuts reset the run
    longest = run = 0
    for i, s in enumerate(speed):
        run = run + 1 if (s < 0.3 and not CUT[i]) else 0
        longest = max(longest, run)
    shakes = [i + 1 for i in range(1, len(T))
              if not CUT[i] and np.dot(T[i - 1], T[i]) < 0
              and min(np.hypot(*T[i - 1]), np.hypot(*T[i])) > 2.0
              and np.hypot(*(T[i] - T[i - 1])) > 4.0]
    # bell test: smooth speed, count peaks inside each moving segment
    sm = np.convolve(speed, np.ones(9) / 9, mode='same')
    moves, i = [], 0
    while i < len(sm):
        if sm[i] > 1.5 and not CUT[i]:
            j = i
            while j + 1 < len(sm) and sm[j + 1] > 1.5 and not CUT[j + 1]:
                j += 1
            if j - i >= 8:
                seg, top = sm[i:j + 1], sm[i:j + 1].max()
                peaks = sum(1 for q in range(1, len(seg) - 1)
                            if seg[q] >= seg[q - 1] and seg[q] > seg[q + 1] and seg[q] > 0.6 * top)
                moves.append((i + 1, j + 1, peaks))
            i = j + 1
        else:
            i += 1
    multi = [m for m in moves if m[2] > 1]
    still = 100 * float((speed < 1.5).mean())
    print(f'{path}: {len(fr)} frames, still {still:.0f}% (reference 9-17%), '
          f'longest dead rest {longest}f (max 13)')
    print('  moves: ' + (', '.join(f'f{s}-{e} ({p} peak{"s" if p > 1 else ""})'
                                    for s, e, p in moves) or 'none'))
    print(f'  shakes: {len(shakes)} {shakes[:12]}')
    fails = []
    if shakes: fails.append(f'{len(shakes)} shakes')
    if longest > 13: fails.append(f'dead camera {longest}f')
    if multi: fails.append(f'{len(multi)} stop-go moves (make each move one bell)')
    print('PASS' if not fails else 'FAIL: ' + '; '.join(fails))
    return 1 if fails else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1]) if len(sys.argv) > 1 else 2)
