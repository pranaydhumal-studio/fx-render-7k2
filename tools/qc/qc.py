#!/usr/bin/env python3
"""Video QC gate. Stdlib + ffmpeg/ffprobe only, zero credits.

Checks: virality score /100 (hook motion/audio first 2s, cuts/pacing,
dead seconds, contrast/colour/detail, audio, format), first-3s flicker
(A-B-A alternating frames), black/frozen frames, dead seconds
(>2s silence or no movement), resolution/fps/duration, loudness approx.

Usage: qc.py <video> [--min-score 90] [--prev prev-episode.mp4] [--no-variety] [--out qc-report.json]
Shot-variety gate (qc_shot_variety.py) is ON by default; --prev adds
same-composition-vs-previous-episode check; --no-variety only for non-story formats.
Exit code: 0 = PASS, 1 = FAIL (score gate / flicker / dead seconds)."""
import argparse, array, json, math, os, statistics, subprocess, sys

W, H = 72, 128  # analysis frame size (9:16-ish, small = fast)

def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries',
        'format=duration', '-show_entries',
        'stream=codec_type,width,height,r_frame_rate', '-of', 'json', path],
        capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    v = next(s for s in d['streams'] if s['codec_type'] == 'video')
    has_audio = any(s['codec_type'] == 'audio' for s in d['streams'])
    num, _, den = (v.get('r_frame_rate') or '30/1').partition('/')
    fps = (float(num) / float(den)) if den and float(den) else 30.0
    return float(d['format']['duration']), v['width'], v['height'], fps, has_audio

def raw_frames(path, fps, seconds=None):
    """Yield small RGB frames as bytes."""
    cmd = ['ffmpeg', '-v', 'error', '-i', path]
    if seconds:
        cmd += ['-t', str(seconds)]
    cmd += ['-vf', f'fps={fps},scale={W}:{H}', '-f', 'rawvideo',
            '-pix_fmt', 'rgb24', '-']
    raw = subprocess.run(cmd, capture_output=True).stdout
    size = W * H * 3
    return [raw[i:i + size] for i in range(0, len(raw) - size + 1, size)]

def gray(frame):
    return bytes((frame[i] + frame[i + 1] + frame[i + 2]) // 3
                 for i in range(0, len(frame), 3))

def mean_abs_diff(a, b, step=2):
    s = n = 0
    for i in range(0, min(len(a), len(b)), step):
        s += abs(a[i] - b[i]); n += 1
    return s / max(n, 1)

def frame_stats(frame, g):
    mean = sum(g) / len(g)
    var = sum((x - mean) ** 2 for x in g[::2]) / max(len(g[::2]), 1)
    contrast = math.sqrt(var)
    colour = 0.0
    for i in range(0, len(frame), 6):
        colour += (abs(frame[i] - frame[i + 1]) + abs(frame[i + 1] - frame[i + 2])) / 2
    colour /= max(len(frame) // 6, 1)
    detail = 0.0
    for y in range(0, H, 2):
        row = y * W
        for x in range(0, W - 1, 2):
            detail += abs(g[row + x] - g[row + x + 1])
    detail /= max((H // 2) * (W // 2), 1)
    return mean, contrast, colour, detail

def audio_per_second(path, dur):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1',
        '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    x = array.array('f'); x.frombytes(raw[:len(raw) // 4 * 4])
    if not x:
        return [], None
    per = 16000
    rms = []
    for i in range(0, len(x), per):
        chunk = x[i:i + per]
        rms.append(math.sqrt(sum(v * v for v in chunk) / len(chunk)) if chunk else 0.0)
    overall = math.sqrt(sum(v * v for v in x) / len(x))
    loud_db = round(20 * math.log10(overall), 1) if overall > 0 else None
    return rms, loud_db

def flicker_check(path):
    """First 3s at 30fps: A-B-A alternating frames or brightness oscillation.
    (30fps sampling: 15fps aliases away frame-alternating flicker.)"""
    frames = [gray(f) for f in raw_frames(path, 30, seconds=3.2)]
    if len(frames) < 6:
        return {'checked_frames': len(frames), 'aba_events': 0, 'oscillations': 0,
                'flicker': False}
    diffs = [mean_abs_diff(frames[i], frames[i - 1]) for i in range(1, len(frames))]
    med = statistics.median(diffs) if diffs else 0
    aba = 0
    for i in range(1, len(frames) - 1):
        jump = mean_abs_diff(frames[i], frames[i - 1])
        back = mean_abs_diff(frames[i + 1], frames[i - 1])
        if jump > max(12, med * 3) and back < jump * 0.45:
            aba += 1
    means = [sum(f) / len(f) for f in frames]
    osc = 0
    for i in range(1, len(means) - 1):
        d1, d2 = means[i] - means[i - 1], means[i + 1] - means[i]
        if abs(d1) > 6 and abs(d2) > 6 and (d1 > 0) != (d2 > 0):
            osc += 1
    return {'checked_frames': len(frames), 'aba_events': aba,
            'brightness_oscillations': osc, 'median_diff': round(med, 2),
            'flicker': aba >= 2 or osc >= 4}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--min-score', type=int, default=90)
    ap.add_argument('--out', default='qc-report.json')
    ap.add_argument('--prev', default=None, help='previous episode file for same-composition check')
    ap.add_argument('--no-variety', action='store_true', help='skip shot-variety gate (non-story formats only)')
    args = ap.parse_args()
    path = args.video
    dur, w, h, fps, has_audio = probe(path)
    frames = raw_frames(path, 2)
    grays = [gray(f) for f in frames]
    motion = [0.0] + [mean_abs_diff(grays[i], grays[i - 1])
                      for i in range(1, len(grays))]
    stats = [frame_stats(f, g) for f, g in zip(frames, grays)]
    rms, loud_db = audio_per_second(path, dur) if has_audio else ([], None)
    secs = max(1, int(math.ceil(dur)))
    per_sec = []
    for s in range(secs):
        idx = [i for i in range(len(frames)) if s <= i / 2 < s + 1] \
            or [min(len(frames) - 1, s * 2)]
        per_sec.append({
            'sec': s,
            'motion': round(statistics.mean(motion[i] for i in idx), 2),
            'brightness': round(statistics.mean(stats[i][0] for i in idx), 1),
            'contrast': round(statistics.mean(stats[i][1] for i in idx), 1),
            'colour': round(statistics.mean(stats[i][2] for i in idx), 1),
            'detail': round(statistics.mean(stats[i][3] for i in idx), 2),
            'audio': round(rms[s], 3) if s < len(rms) else 0.0})
    cuts = sum(1 for m in motion[1:] if m > 18)
    dead = [p['sec'] for p in per_sec if p['motion'] < 1.2 and p['audio'] < 0.02]
    silent = [p['sec'] for p in per_sec if p['audio'] < 0.01]
    black = [p['sec'] for p in per_sec if p['brightness'] < 8]
    frozen = [p['sec'] for p in per_sec[1:] if p['motion'] < 0.3]
    # longest run of dead seconds (>2s run = gate fail)
    longest_dead_run = run = 0
    dead_set = set(dead)
    for s in range(secs):
        run = run + 1 if s in dead_set else 0
        longest_dead_run = max(longest_dead_run, run)
    hook_motion = statistics.mean(p['motion'] for p in per_sec[:2])
    hook_audio = statistics.mean(p['audio'] for p in per_sec[:2])
    hook = min(25, math.log1p(hook_motion) * 4.2
               + (6 if hook_audio > 0.03 else hook_audio * 120)
               + min(4, per_sec[0]['contrast'] / 16))
    cpm = cuts / max(dur, 1) * 60
    pacing = max(0, 25 - len(dead) * 3 - max(0, 15 - cpm) * 0.7
                 - max(0, cpm - 70) * 0.06)
    visual = min(20, statistics.mean(s[1] for s in stats) / 7
                 + statistics.mean(s[2] for s in stats) / 6
                 + statistics.mean(s[3] for s in stats) / 3.2)
    audio_score = max(0, 15 - len(silent) * 2) if rms and max(rms) > 0.03 else 0
    fmt = (6 if abs(w / h - 9 / 16) < 0.03 else 2) \
        + (5 if 25 <= dur <= 95 else 2) + (4 if fps >= 24 else 1)
    score = int(round(hook + pacing + visual + audio_score + fmt))
    flick = flicker_check(path)
    gates = {
        'score_gate': {'min': args.min_score, 'score': score,
                       'pass': score >= args.min_score},
        'flicker_gate': {'pass': not flick['flicker'], **flick},
        'dead_second_gate': {'pass': longest_dead_run <= 2,
                             'longest_dead_run_s': longest_dead_run,
                             'dead_seconds': dead},
        'audio_gate': {'pass': has_audio and audio_score > 0,
                       'has_audio': has_audio, 'loudness_dbfs_approx': loud_db},
        'black_frame_gate': {'pass': len(black) == 0, 'black_seconds': black},
    }
    variety = None
    if not args.no_variety:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from qc_shot_variety import analyze as variety_analyze
        variety = variety_analyze(path, args.prev)
        gates['shot_variety_gate'] = {'pass': variety['pass'],
                                      'score': variety['score'],
                                      **{k: v for k, v in variety['gates'].items()}}
    passed = all(g['pass'] for g in gates.values())
    weak = sorted(per_sec, key=lambda p: p['motion'] + p['audio'] * 40)[:3]
    report = {
        'file': os.path.basename(path), 'duration_s': round(dur, 1),
        'size': f'{w}x{h}', 'fps': round(fps, 1), 'score': score,
        'verdict': 'PASS' if passed else 'FAIL',
        'parts': {'hook_25': round(hook, 1), 'pacing_25': round(pacing, 1),
                  'visual_20': round(visual, 1), 'audio_15': audio_score,
                  'format_15': fmt},
        'cuts': cuts, 'cuts_per_min': round(cpm, 1),
        'dead_seconds': dead, 'silent_seconds': silent,
        'black_seconds': black, 'frozen_seconds': frozen,
        'weakest_seconds': [p['sec'] for p in weak],
        'gates': gates, 'shot_variety': variety, 'per_second': per_sec,
        'note': 'Measurable signals only (motion/cuts/contrast/colour/detail/'
                'audio/format/flicker). Caption spelling/sync and voice '
                'acting still need ear/eye. No view guarantee.'}
    with open(args.out, 'w') as f:
        json.dump(report, f, indent=1)
    print(f"QC {report['verdict']}  SCORE {score}/100  {w}x{h} {dur:.1f}s {fps:.0f}fps")
    print('parts:', report['parts'])
    print(f"cuts {cuts} ({round(cpm,1)}/min)  dead {dead}  silent {silent}  "
          f"black {black}  frozen {frozen}")
    print(f"flicker: {'FAIL' if flick['flicker'] else 'ok'} "
          f"(aba={flick['aba_events']}, osc={flick['brightness_oscillations']})  "
          f"loudness~{loud_db} dBFS  weakest {report['weakest_seconds']}")
    if variety:
        vg = variety['gates']
        print(f"shot-variety: {'PASS' if variety['pass'] else 'FAIL'} {variety['score']}/100 "
              f"avg_shot={vg['avg_shot_gate']['avg_shot_s']}s "
              f"same_frame={vg['same_composition_gate']['dup_frame_pct']}% "
              f"locations={vg['location_gate']['locations']} "
              f"static_run={vg['static_gate']['longest_static_run_s']}s"
              + (f" prev_match={vg['prev_episode_gate']['prev_match_pct']}%"
                 if 'prev_episode_gate' in vg else ''))
    for name, g in gates.items():
        print(f"  {name}: {'PASS' if g['pass'] else 'FAIL'}")
    print('report:', args.out)
    # GitHub Actions outputs/summary when running there
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
            f.write(f"score={score}\nverdict={report['verdict']}\n")
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a') as f:
            f.write(f"## QC {report['verdict']} — {score}/100\n\n"
                    f"`{report['file']}` {w}x{h} {dur:.1f}s\n\n"
                    + ''.join(f"- {n}: {'PASS' if g['pass'] else 'FAIL'}\n"
                              for n, g in gates.items())
                    + f"- weakest seconds: {report['weakest_seconds']}\n")
    sys.exit(0 if passed else 1)

if __name__ == '__main__':
    main()
