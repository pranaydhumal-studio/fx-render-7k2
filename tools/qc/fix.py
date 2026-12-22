#!/usr/bin/env python3
"""Auto-fix layer over qc.py. Stdlib + ffmpeg/ffprobe only, zero credits.

Runs QC, applies only detected measurable fixes in one ffmpeg pass,
re-runs QC, loops max 2 rounds. Agent/human only reads final verdict.

Fixable: loudness -> ~-14 LUFS, dead/silent/black/frozen head+tail trim,
pix_fmt -> yuv420p, faststart remux (moov after mdat).
Report-only: missing audio, mid-video black/dead/frozen, flicker in a
finished video (assembly order), score<gate with no measurable defect
(weakest seconds listed; no blind re-render).

Usage: fix.py <video> [--min-score 90] [--out fixed.mp4]
              [--report fix-report.json] [--frames-dir DIR]
Exit: 0 = final PASS, 1 = final FAIL."""
import argparse, json, os, re, struct, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
QC = os.path.join(HERE, 'qc.py')

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def qc(path, min_score, out):
    r = run([sys.executable, QC, path, '--min-score', str(min_score),
             '--out', out])
    with open(out) as f:
        return json.load(f), r.stdout.strip()

def probe(path):
    out = run(['ffprobe', '-v', 'error', '-show_entries',
               'format=duration', '-show_entries',
               'stream=codec_type,pix_fmt,width,height', '-of', 'json',
               path]).stdout
    d = json.loads(out)
    v = next(s for s in d['streams'] if s['codec_type'] == 'video')
    return {'duration': float(d['format']['duration']),
            'pix_fmt': v.get('pix_fmt'), 'w': v['width'], 'h': v['height'],
            'has_audio': any(s['codec_type'] == 'audio'
                             for s in d['streams'])}

def moov_before_mdat(path):
    """True if faststart layout (moov atom before mdat)."""
    try:
        with open(path, 'rb') as f:
            while True:
                hdr = f.read(8)
                if len(hdr) < 8:
                    return True
                size, typ = struct.unpack('>I4s', hdr)
                if typ == b'moov':
                    return True
                if typ == b'mdat':
                    return False
                if size == 1:
                    size = struct.unpack('>Q', f.read(8))[0]
                    f.seek(size - 16, 1)
                elif size == 0:
                    return True
                else:
                    f.seek(size - 8, 1)
    except OSError:
        return True

def loudness(path):
    """Integrated LUFS via ffmpeg loudnorm measurement pass."""
    r = run(['ffmpeg', '-i', path, '-vn', '-af',
             'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',
             '-f', 'null', '-'])
    m = re.search(r'\{\s*"input_i".*?\}', r.stderr, re.S)
    if not m:
        return None
    try:
        d = json.loads(m.group(0))
        return {k: float(d[k]) for k in
                ('input_i', 'input_tp', 'input_lra', 'input_thresh',
                 'target_offset')}
    except (ValueError, KeyError):
        return None

def silence_edges(path, dur):
    """Leading/trailing silence seconds (silencedetect -45dB, 0.3s)."""
    r = run(['ffmpeg', '-i', path, '-vn', '-af',
             'silencedetect=noise=-45dB:d=0.3', '-f', 'null', '-'])
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)',
                                           r.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)',
                                         r.stderr)]
    head = ends[0] if starts and starts[0] < 0.1 and ends else 0.0
    tail = 0.0
    if starts and (len(ends) < len(starts) or ends[-1] >= dur - 0.1):
        tail = dur - starts[-1]
    return head, tail

def edge_run(seconds, total):
    """Contiguous run length from start and from end of a second list."""
    s = set(seconds)
    head = 0
    while head in s:
        head += 1
    tail = 0
    while (total - 1 - tail) in s:
        tail += 1
    return head, tail

def check_frames_dir(d):
    """Verify sequential frame naming (assembly-order flicker prevention)."""
    names = sorted(f for f in os.listdir(d)
                   if re.search(r'\.(png|jpe?g)$', f, re.I))
    nums = []
    for n in names:
        m = re.search(r'(\d+)(?=\.[^.]+$)', n)
        if m:
            nums.append(int(m.group(1)))
    if not nums:
        return {'frames': len(names), 'ok': False,
                'problem': 'no numbered frames found'}
    expected = set(range(min(nums), max(nums) + 1))
    missing = sorted(expected - set(nums))
    dupes = len(nums) - len(set(nums))
    return {'frames': len(names), 'first': min(nums), 'last': max(nums),
            'missing': missing[:20], 'missing_count': len(missing),
            'duplicates': dupes,
            'ok': not missing and dupes == 0}

def plan(path, report):
    """Return (fixes, unfixable, ffmpeg plan dict)."""
    p = probe(path)
    dur = p['duration']
    secs = max(1, int(dur + 0.999))
    fixes, unfixable = [], []
    trim_head = trim_tail = 0.0
    for key in ('dead_seconds', 'black_seconds', 'frozen_seconds'):
        h, t = edge_run(report.get(key, []), secs)
        trim_head = max(trim_head, float(h))
        trim_tail = max(trim_tail, float(t))
        mid = [s for s in report.get(key, [])
               if h <= s < secs - t]
        if mid and key != 'frozen_seconds':
            unfixable.append(f'mid-video {key}: {mid} (report only)')
    # If overall audio is just quiet, "silent" edges may be quiet voice:
    # fix loudness this round, judge silence again next round. Dead/black/
    # frozen edge trims above still apply (visual evidence).
    loud_early = loudness(path) if p['has_audio'] else None
    too_quiet = bool(loud_early and loud_early['input_i'] < -17)
    if not too_quiet:
        sh2, st2 = edge_run(report.get('silent_seconds', []), secs)
        if sh2 >= 2:
            trim_head = max(trim_head, float(sh2))
        if st2 >= 2:
            trim_tail = max(trim_tail, float(st2))
    if p['has_audio'] and not too_quiet:
        sh, st = silence_edges(path, dur)
        if sh >= 0.8:
            trim_head = max(trim_head, sh)
        if st >= 0.8:
            trim_tail = max(trim_tail, st)
    else:
        unfixable.append('audio missing (cannot invent voice)')
    # safety: never trim more than 25% of the video from edges
    cap = dur * 0.25
    trim_head, trim_tail = min(trim_head, cap), min(trim_tail, cap)
    if trim_head >= 0.4:
        fixes.append(f'trim dead/silent head {trim_head:.1f}s')
    else:
        trim_head = 0.0
    if trim_tail >= 0.4:
        fixes.append(f'trim dead/silent tail {trim_tail:.1f}s')
    else:
        trim_tail = 0.0
    loud = loud_early
    loud_fix = None
    if loud and (loud['input_i'] < -17 or loud['input_i'] > -11):
        loud_fix = loud
        fixes.append(f"loudness {loud['input_i']:.1f} -> -14 LUFS")
    pix_fix = p['pix_fmt'] != 'yuv420p'
    if pix_fix:
        fixes.append(f"pix_fmt {p['pix_fmt']} -> yuv420p (iPhone-safe)")
    fast_fix = not moov_before_mdat(path)
    if fast_fix and not (trim_head or trim_tail or loud_fix or pix_fix):
        fixes.append('faststart remux (moov before mdat)')
    if not report['gates']['flicker_gate']['pass']:
        unfixable.append('flicker in first 3s of finished video '
                         '(assembly order; re-assemble from frames, '
                         'verify with --frames-dir)')
    if (not report['gates']['score_gate']['pass'] and not fixes):
        unfixable.append(
            f"score {report['score']} < gate with no measurable defect; "
            f"weakest seconds {report['weakest_seconds']} "
            '(story/hook fix needed, no blind re-render)')
    return fixes, unfixable, {'trim_head': trim_head, 'trim_tail': trim_tail,
                              'loud': loud_fix, 'pix_fix': pix_fix,
                              'fast_fix': fast_fix, 'probe': p}

def apply_fix(src, dst, pl):
    p = pl['probe']
    dur = p['duration'] - pl['trim_head'] - pl['trim_tail']
    cmd = ['ffmpeg', '-v', 'error', '-y']
    if pl['trim_head']:
        cmd += ['-ss', f"{pl['trim_head']:.2f}"]
    cmd += ['-i', src, '-t', f'{dur:.2f}']
    reencode = bool(pl['trim_head'] or pl['trim_tail'] or pl['pix_fix'])
    if reencode:
        cmd += ['-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                '-profile:v', 'high', '-crf', '18', '-preset', 'medium']
    else:
        cmd += ['-c:v', 'copy']
    if p['has_audio']:
        if pl['loud']:
            # Two-pass measured loudnorm to -14 LUFS. (Plain gain cannot
            # reach -14 on voice: true-peak cap stops it ~-20 LUFS.)
            m = pl['loud']
            cmd += ['-af',
                    f"loudnorm=I=-14:TP=-1.5:LRA=11:"
                    f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
                    f"measured_LRA={m['input_lra']}:"
                    f"measured_thresh={m['input_thresh']}:"
                    f"offset={m['target_offset']}:linear=true",
                    '-c:a', 'aac', '-b:a', '160k', '-ar', '48000']
        elif reencode:
            cmd += ['-c:a', 'aac', '-b:a', '160k']
        else:
            cmd += ['-c:a', 'copy']
    cmd += ['-movflags', '+faststart', dst]
    r = run(cmd)
    if r.returncode != 0:
        raise RuntimeError(f'ffmpeg fix failed: {r.stderr[-500:]}')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--min-score', type=int, default=90)
    ap.add_argument('--out', default=None)
    ap.add_argument('--report', default='fix-report.json')
    ap.add_argument('--frames-dir', default=None)
    args = ap.parse_args()
    src = args.video
    out = args.out or (os.path.splitext(src)[0] + '-fixed.mp4')
    frames_check = check_frames_dir(args.frames_dir) \
        if args.frames_dir else None
    before, _ = qc(src, args.min_score, 'qc-before.json')
    current, report = src, before
    all_fixes, unfixable = [], []
    for rnd in range(1, 3):  # max 2 fix rounds
        fixes, unfix, pl = plan(current, report)
        unfixable = unfix
        if not fixes:
            break
        tmp = out if rnd == 1 else out + '.tmp.mp4'
        apply_fix(current, tmp, pl)
        if tmp != out:
            os.replace(tmp, out)
        all_fixes += [f'round{rnd}: {f}' for f in fixes]
        current = out
        report, _ = qc(current, args.min_score, 'qc-after.json')
        if report['verdict'] == 'PASS':
            # still surface report-only items from the final state
            _, unfixable, _ = plan(current, report)
            break
    final = report
    result = {
        'input': os.path.basename(src),
        'output': os.path.basename(current) if all_fixes else None,
        'before': {'score': before['score'], 'verdict': before['verdict']},
        'after': {'score': final['score'], 'verdict': final['verdict']},
        'fixes_applied': all_fixes,
        'unfixable': unfixable,
        'weakest_seconds': final['weakest_seconds'],
        'frames_dir_check': frames_check,
        'note': 'Auto-fix covers measurable defects only. Script, voice '
                'acting, caption spelling/sync, mid-video and story-level '
                'issues still need agent/human.'}
    with open(args.report, 'w') as f:
        json.dump(result, f, indent=1)
    print(f"FIX {before['score']}/100 {before['verdict']} -> "
          f"{final['score']}/100 {final['verdict']}")
    for f in all_fixes:
        print('  fixed:', f)
    for u in unfixable:
        print('  unfixable:', u)
    if frames_check:
        print('  frames-dir:', 'OK' if frames_check['ok']
              else f"PROBLEM {frames_check}")
    print('report:', args.report)
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
            f.write(f"score={final['score']}\nverdict={final['verdict']}\n")
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a') as f:
            f.write(f"## QC+FIX {final['verdict']} — "
                    f"{before['score']} -> {final['score']}/100\n\n"
                    + ''.join(f'- fixed: {x}\n' for x in all_fixes)
                    + ''.join(f'- unfixable: {x}\n' for x in unfixable))
    sys.exit(0 if final['verdict'] == 'PASS' else 1)

if __name__ == '__main__':
    main()
