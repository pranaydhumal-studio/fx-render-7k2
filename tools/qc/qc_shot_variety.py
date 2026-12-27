#!/usr/bin/env python3
"""Shot-variety QC gate. Stdlib + ffmpeg only, zero tokens/credits.

Catches Pranay's 28 Dec defect: two characters standing in the same frame
episode after episode (PlotVote Parts 12-15), vs reference grammar (new
shot/location/action every 1-3s).

Gates (calibrated 28 Dec 2026: Part15 FAIL, Series2 demo PASS, reference PASS):
  avg shot <= 4.0s        (cut = hash jump AND colour-histogram jump)
  same-composition <= 40% (1fps frames with a near-identical frame >1s away,
                           perceptual hash hamming <= 20/144)
  locations >= 2 per 15s  (colour-histogram clusters of 1fps keyframes)
  static run <= 3s        (frame-diff < 5, vote end-card excluded)
  prev-episode match <= 40% (only with --prev: same composition as last ep)

Usage: qc_shot_variety.py <video> [--prev <prev-episode>] [--out variety.json]
Exit 0 = PASS, 1 = FAIL. Importable: analyze(path, prev=None) -> dict.
"""
import argparse, json, math, os, statistics, subprocess, sys

W, H, FPS = 72, 128, 4

def _frames(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf',
                          f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo',
                          '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    size = W * H * 3
    return [raw[i:i + size] for i in range(0, len(raw) - size + 1, size)]

def _features(frames):
    """Per frame: gray bytes, 144-bit perceptual hash, 64-bin colour hist."""
    grays, hashes, hists = [], [], []
    for fr in frames:
        g = bytes((fr[i] + fr[i + 1] + fr[i + 2]) // 3
                  for i in range(0, len(fr), 3))
        grays.append(g)
        # 16 rows x 9 cols block means -> bits vs frame mean
        blocks = []
        for by in range(16):
            for bx in range(9):
                s = 0
                for y in range(by * 8, by * 8 + 8):
                    row = g[y * W + bx * 8: y * W + bx * 8 + 8]
                    s += sum(row)
                blocks.append(s / 64)
        mean = sum(blocks) / len(blocks)
        h = 0
        for b in blocks:
            h = (h << 1) | (1 if b > mean else 0)
        hashes.append(h)
        hist = [0] * 64
        for i in range(0, len(fr), 3):
            hist[(fr[i] >> 6) * 16 + (fr[i + 1] >> 6) * 4 + (fr[i + 2] >> 6)] += 1
        tot = sum(hist) or 1
        hists.append([c / tot for c in hist])
    return grays, hashes, hists

def _cos(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)) or 1
    nb = math.sqrt(sum(y * y for y in b)) or 1
    return dot / (na * nb)

def _diff(a, b):
    return sum(abs(a[i] - b[i]) for i in range(0, len(a), 2)) / (len(a) // 2)

def analyze(path, prev=None):
    frames = _frames(path)
    if len(frames) < 8:
        return {'pass': False, 'error': 'too few frames', 'score': 0}
    dur = len(frames) / FPS
    grays, hashes, hists = _features(frames)
    # body region: skip 1s thumbnail head + vote end-card tail
    lo = FPS
    hi = max(lo + FPS, len(frames) - (3 * FPS if dur > 12 else FPS))
    diffs = [_diff(grays[i], grays[i - 1]) for i in range(1, len(frames))]
    # cuts: composition hash jump AND colour jump (camera drift alone != cut)
    cuts = 0
    for i in range(max(1, lo), hi):
        ham = bin(hashes[i] ^ hashes[i - 1]).count('1')
        if ham > 35 and _cos(hists[i], hists[i - 1]) < 0.95:
            cuts += 1
    body_s = (hi - lo) / FPS
    avg_shot = body_s / (cuts + 1)
    # 1fps keyframes in body
    kf = list(range(lo, hi, FPS))
    dup = 0
    for a, i in enumerate(kf):
        for b, j in enumerate(kf):
            if abs(a - b) > 1 and bin(hashes[i] ^ hashes[j]).count('1') <= 20:
                dup += 1
                break
    dup_pct = round(100 * dup / max(len(kf), 1), 1)
    # locations: greedy colour-histogram clusters
    centers = []
    for i in kf:
        if not any(_cos(hists[i], hists[c]) > 0.94 for c in centers):
            centers.append(i)
    locations = len(centers)
    loc_per_15 = round(locations / max(body_s, 1) * 15, 2)
    # static / standing-still runs (excl. end card)
    body_diffs = diffs[lo:hi - 1]
    low = [d < 5 for d in body_diffs]
    longest = run = 0
    for x in low:
        run = run + 1 if x else 0
        longest = max(longest, run)
    static_run_s = round(longest / FPS, 2)
    low_pct = round(100 * sum(low) / max(len(low), 1), 1)
    median_motion = round(statistics.median(body_diffs), 2) if body_diffs else 0
    # previous-episode composition match
    prev_match_pct = None
    if prev:
        pf = _frames(prev)
        _, ph, phist = _features(pf)
        pdur = len(pf) / FPS
        plo, phi = FPS, max(FPS + FPS, len(pf) - (3 * FPS if pdur > 12 else FPS))
        pkf = list(range(plo, phi, FPS))
        matched = 0
        for i in kf:
            if any(bin(hashes[i] ^ ph[j]).count('1') <= 20
                   or _cos(hists[i], phist[j]) > 0.97 for j in pkf):
                matched += 1
        prev_match_pct = round(100 * matched / max(len(kf), 1), 1)
    gates = {
        'avg_shot_gate': {'pass': avg_shot <= 4.0, 'avg_shot_s': round(avg_shot, 2),
                          'cuts': cuts, 'cuts_per_15s': round(cuts / max(body_s, 1) * 15, 1)},
        'same_composition_gate': {'pass': dup_pct <= 40, 'dup_frame_pct': dup_pct},
        'location_gate': {'pass': loc_per_15 >= 2.0, 'locations': locations,
                          'locations_per_15s': loc_per_15},
        'static_gate': {'pass': static_run_s <= 3.0, 'longest_static_run_s': static_run_s,
                        'low_motion_pct': low_pct, 'median_motion': median_motion},
    }
    if prev_match_pct is not None:
        gates['prev_episode_gate'] = {'pass': prev_match_pct <= 40,
                                      'prev_match_pct': prev_match_pct}
    def scale(v, good, bad):
        return max(0.0, min(1.0, (v - bad) / (good - bad))) if good != bad else 0
    score = int(round(
        25 * scale(avg_shot, 2.5, 4.5) + 30 * scale(dup_pct, 0, 45)
        + 20 * scale(loc_per_15, 4, 0.8) + 15 * scale(median_motion, 18, 8)
        + 10 * scale(low_pct, 0, 25)))
    return {'file': os.path.basename(path), 'duration_s': round(dur, 1),
            'score': score, 'pass': all(g['pass'] for g in gates.values()),
            'gates': gates}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--prev', default=None)
    ap.add_argument('--out', default=None)
    args = ap.parse_args()
    r = analyze(args.video, args.prev)
    if args.out:
        with open(args.out, 'w') as f:
            json.dump(r, f, indent=1)
    g = r.get('gates', {})
    print(f"SHOT-VARIETY {'PASS' if r['pass'] else 'FAIL'}  SCORE {r['score']}/100  "
          f"{r.get('file')} {r.get('duration_s')}s")
    for name, gate in g.items():
        detail = ' '.join(f"{k}={v}" for k, v in gate.items() if k != 'pass')
        print(f"  {name}: {'PASS' if gate['pass'] else 'FAIL'}  {detail}")
    sys.exit(0 if r['pass'] else 1)

if __name__ == '__main__':
    main()
