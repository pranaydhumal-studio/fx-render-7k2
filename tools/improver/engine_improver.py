#!/usr/bin/env python3
"""ZERO-TOKEN cinematic engine improver (Pranay 28 Dec 2026 00:34 IST).

Deterministic rule-based loop, NO Muse tokens: QC (tools/qc/qc.py + shot-variety)
-> compare metrics vs reference grammar -> tune scene params.json numbers ->
board stills on GitHub cloud -> full cloud render (20 machines) -> assemble ->
re-QC -> keep best, revert worse. Light only starts it / reads the verdict.

Usage:
  engine_improver.py --slug plotvote-demo-series2-v3 \
      --video ~/workspace/plotvote/demo-series2-v3/qc1080.mp4 \
      --subs ~/workspace/plotvote/demo-series2-v3/subs.ass \
      --reference <reference.mp4> --iterations 5
  Overnight: add --until "2026-12-28 10:00" (IST) --log <log.json> --report <report.md>

Safety: never posts/uploads anywhere, never spends credits (GitHub free cloud
only), max 1 render at a time, pauses 30 min after 3 consecutive gh failures,
demo/episode scene given by --slug only. Exit 0 = target reached, 1 = best effort.
"""
import argparse, copy, json, math, os, re, shutil, statistics, subprocess, sys, time
from datetime import datetime, timedelta, timezone

IST = timezone(timedelta(hours=5, minutes=30))
REPO = os.path.expanduser('~/workspace/cloud-render/ricks-render')
QC = os.path.join(REPO, 'tools/qc/qc.py')
# Reference grammar metrics measured 28 Dec 2026 from Pranay's full reference
# (61.1s, QC 94, variety 88): used when --reference file is not given.
REF_DEFAULT = {'detail': 10.46, 'motion': 32.18, 'brightness': 96.6, 'contrast': 44.67,
               'colour': 34.24, 'avg_shot_s': 1.78, 'locations_per_15s': 6.14,
               'loudness': -13.9}
CLAMPS = {  # param: (min, max) — taste guardrails, never clownish
    'exposureK': (0.82, 1.25), 'saturationK': (1.0, 1.5), 'contrastK': (0.9, 1.35),
    'bloomK': (0.5, 1.6), 'warmK': (0.9, 1.25), 'coneOpacityK': (0.35, 1.8),
    'coneIntensityK': (0.7, 1.8), 'glowK': (0.7, 1.8), 'ambK': (0.7, 1.6),
    'fogFarK': (0.8, 1.8), 'textureRepeatK': (1.0, 3.2), 'bumpK': (0.8, 2.4),
    'dustK': (0.6, 2.6), 'particleK': (0.6, 2.4), 'cameraAmpK': (1.0, 1.9),
    'headK': (0.92, 1.14), 'limbK': (0.9, 1.35), 'outlineK': (0.9, 1.3),
    'dressing': (4, 10), 'exprTimeK': (0.7, 1.2), 'captionSize': (56, 76),
    'captionOutline': (5, 10), 'captionPosY': (1240, 1420),
    'vignette': (0.0, 0.35), 'loudnessDb': (0.0, 8.0)}
# small-detail exploration rotation when rules stall (coordinate ascent)
_EXPLORE_BASE = [('coneOpacityK', 0.85), ('dustK', 1.3), ('textureRepeatK', 1.25),
           ('dressing', +1), ('headK', 1.03), ('limbK', 1.06), ('outlineK', 1.06),
           ('warmK', 1.05), ('captionSize', +3), ('vignette', +0.08),
           ('particleK', 1.25), ('exprTimeK', 0.9), ('coneIntensityK', 1.15),
           ('bumpK', 1.25), ('glowK', 1.15), ('captionPosY', -25),
           ('exposureK', 0.94), ('ambK', 0.92), ('saturationK', 1.08),
           ('fogFarK', 1.2), ('captionOutline', +1)]
# Bidirectional: rule-driven params saturate at clamps (28 Dec busy-loop root
# cause), so exploration must also try the opposite direction of every knob.
EXPLORE = _EXPLORE_BASE + [(k, -d if k in ('dressing', 'captionSize', 'captionPosY',
                                           'vignette', 'captionOutline') else 1 / d)
                           for k, d in _EXPLORE_BASE]
ADDITIVE = ('dressing', 'captionSize', 'captionPosY', 'vignette', 'captionOutline')


def run(cmd, cwd=None, check=False, timeout=None):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    if check and r.returncode != 0:
        raise RuntimeError(f"{' '.join(cmd[:4])}... failed: {r.stderr[-400:]}")
    return r


def qc(video, prev, out):
    run([sys.executable, QC, video, '--out', out] + (['--prev', prev] if prev else []))
    return json.load(open(out))


def metrics(rep):
    ps = rep['per_second']
    m = {k: statistics.mean(p[k] for p in ps)
         for k in ('motion', 'brightness', 'contrast', 'colour', 'detail')}
    v = rep.get('shot_variety') or {}
    g = v.get('gates', {})
    m['avg_shot_s'] = g.get('avg_shot_gate', {}).get('avg_shot_s', 9)
    m['locations_per_15s'] = g.get('location_gate', {}).get('locations_per_15s', 0)
    m['loudness'] = rep['gates']['audio_gate'].get('loudness_dbfs_approx') or -20
    return m


def closeness(m, ref):
    """0-100: how close our grammar metrics sit to the reference's (log-ratio)."""
    weights = {'detail': 3, 'avg_shot_s': 3, 'motion': 2, 'locations_per_15s': 2,
               'brightness': 1.5, 'colour': 1.5, 'contrast': 1}
    tot = wsum = 0.0
    for k, w in weights.items():
        if ref.get(k) and m.get(k):
            tot += w * max(0.0, 1 - abs(math.log(m[k] / ref[k])) / 0.9)
            wsum += w
    return round(100 * tot / wsum, 1) if wsum else 0


def clamp(p):
    for k, (lo, hi) in CLAMPS.items():
        if k in p:
            p[k] = max(lo, min(hi, p[k]))
            if k in ('dressing', 'captionSize', 'captionOutline', 'captionPosY'):
                p[k] = int(round(p[k]))
            else:
                p[k] = round(float(p[k]), 4)
    return p


def rules(p, rep, ref, step):
    """Deterministic fixes from QC metrics. Returns list of change strings."""
    m, ch = metrics(rep), []
    def mul(k, f, why):
        old = p[k]; p[k] = old * (1 + (f - 1) * step)
        if abs(p[k] - old) > 1e-4:
            ch.append(f'{k} {old:.3g}->{p[k]:.3g} ({why})')
    def add(k, d, why):
        old = p[k]; p[k] = old + d * step
        if abs(p[k] - old) > 1e-4:
            ch.append(f'{k} {old:.3g}->{p[k]:.3g} ({why})')
    parts = rep['parts']
    if m['colour'] < 48:  # visual score + reference warmth: richer colour
        mul('saturationK', 1.16, f"colour {m['colour']:.0f} low")
        mul('warmK', 1.04, 'warmth toward reference')
    if m['contrast'] < 62:
        mul('contrastK', 1.10, f"contrast {m['contrast']:.0f} low")
    if m['detail'] < ref['detail']:  # reference sets are denser-textured
        mul('textureRepeatK', 1.30, f"detail {m['detail']:.1f} < ref {ref['detail']}")
        mul('bumpK', 1.20, 'texture depth')
        add('dressing', 1, 'denser set')
    if m['brightness'] > ref['brightness'] * 1.35:
        mul('exposureK', 0.97, f"brightness {m['brightness']:.0f} >> ref {ref['brightness']:.0f}")
        mul('ambK', 0.95, 'darker cinematic base')
    elif m['brightness'] < 85:
        mul('exposureK', 1.10, 'too dark'); mul('ambK', 1.12, 'lift ambient')
    if rep['black_seconds']:
        mul('exposureK', 1.15, 'black seconds'); mul('ambK', 1.2, 'black seconds')
    if m['avg_shot_s'] > ref['avg_shot_s'] * 1.25:
        mul('cameraAmpK', 1.18, f"avg shot {m['avg_shot_s']}s > ref {ref['avg_shot_s']}s")
    if m['motion'] < ref['motion'] * 0.9:
        mul('cameraAmpK', 1.12, 'motion below reference')
        mul('particleK', 1.15, 'more life in frame')
    if m['locations_per_15s'] < ref['locations_per_15s']:
        mul('fogFarK', 1.15, 'show more set depth'); add('dressing', 1, 'location richness')
    if parts['hook_25'] < 23.5:
        mul('cameraAmpK', 1.10, 'hook energy'); mul('bloomK', 1.10, 'hook glow')
    if rep['gates']['flicker_gate']['flicker']:
        mul('coneOpacityK', 0.75, 'flicker: soften cone'); mul('bloomK', 0.85, 'flicker')
    if m['loudness'] < ref['loudness'] - 2:
        add('loudnessDb', 2.5, f"loudness {m['loudness']} < ref {ref['loudness']}")
    return ch


def git_push_params(slug, msg):
    paths = [f'cutout/videos/{slug}/params.json', f'cutout/videos/{slug}/scene.js',
             'cutout/kit/params.js', 'cutout/kit/cine.js', 'cutout/kit/core.js',
             'cutout/kit/index.js', 'tools/improver/engine_improver.py']
    run(['git', 'add', '--'] + paths, cwd=REPO)
    if run(['git', 'diff', '--cached', '--quiet'], cwd=REPO).returncode == 0:
        return True
    r = run(['git', 'commit', '-q', '-m', msg], cwd=REPO)
    if r.returncode != 0:
        return False
    # Concurrent channel jobs push to same repo: rebase+retry, never fatal.
    for attempt in range(4):
        if run(['git', 'push', '-q', 'origin', 'HEAD'], cwd=REPO, timeout=180).returncode == 0:
            return True
        print(f'git push rejected (attempt {attempt+1}/4), pull --rebase', flush=True)
        run(['git', 'pull', '--rebase', '--autostash', '-q', 'origin', 'HEAD'], cwd=REPO, timeout=300)
        time.sleep(10 * (attempt + 1))
    return False


def gh_render(slug, total_frames, workdir):
    """Board stills first, then 20-chunk render. Returns chunks dir or raises."""
    for mode in ('board', 'render'):
        # max 1 render at a time: wait out any in-progress cutout run
        for _ in range(60):
            r = run(['gh', 'run', 'list', '--workflow', 'cutout-render.yml',
                     '--status', 'in_progress', '--json', 'databaseId'], cwd=REPO)
            try:
                busy = json.loads(r.stdout or '[]')
            except Exception:
                busy = []
            if not busy:
                break
            time.sleep(20)
        r = run(['gh', 'workflow', 'run', 'cutout-render.yml', '-f', f'mode={mode}',
                 '-f', f'video={slug}', '-f', f'total_frames={total_frames}'], cwd=REPO)
        if r.returncode != 0:
            raise RuntimeError(f'gh dispatch {mode} failed: {r.stderr[-300:]}')
        time.sleep(12)
        r = run(['gh', 'run', 'list', '--workflow', 'cutout-render.yml', '--limit', '1',
                 '--json', 'databaseId'], cwd=REPO)
        run_id = json.loads(r.stdout)[0]['databaseId']
        r = run(['gh', 'run', 'watch', str(run_id), '--exit-status'], cwd=REPO, timeout=2400)
        if r.returncode != 0:
            raise RuntimeError(f'gh {mode} run {run_id} failed')
        if mode == 'board':
            d = os.path.join(workdir, 'board'); shutil.rmtree(d, ignore_errors=True)
            run(['gh', 'run', 'download', str(run_id), '-n', 'cutout-board', '-D', d], cwd=REPO)
    chunks = os.path.join(workdir, 'chunks'); shutil.rmtree(chunks, ignore_errors=True)
    os.makedirs(chunks)
    r = run(['gh', 'run', 'download', str(run_id), '-D', chunks], cwd=REPO, timeout=600)
    if r.returncode != 0:
        raise RuntimeError(f'gh download failed: {r.stderr[-300:]}')
    return chunks


def assemble(chunks, audio_src, subs, params, out, workdir):
    files = []
    for root, _, fs in os.walk(chunks):
        for f in fs:
            if f.endswith('.mp4'):
                m = re.search(r'chunk-(\d+)', f)
                files.append((int(m.group(1)) if m else 99, os.path.join(root, f)))
    files.sort()
    if not files:
        raise RuntimeError('no chunk mp4s downloaded')
    lst = os.path.join(workdir, 'concat.txt')
    open(lst, 'w').write(''.join(f"file '{p}'\n" for _, p in files))
    raw = os.path.join(workdir, 'raw.mp4')
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst,
         '-c', 'copy', raw], check=True)
    vf = []
    if params.get('vignette', 0) > 0.01:
        vf.append(f"vignette=angle={params['vignette']:.3f}")
    if subs and os.path.exists(subs):
        s = open(subs).read()
        s = re.sub(r'(Style: Sub,[^,]+,)\d+', rf"\g<1>{int(params['captionSize'])}", s)
        s = re.sub(r'(Style: Sub(?:,[^,]*){16},)\d+', rf"\g<1>{int(params['captionOutline'])}", s)
        s = re.sub(r'\\pos\(540,\d+\)', rf"\\pos(540,{int(params['captionPosY'])})", s)
        sp = os.path.join(workdir, 'subs.ass'); open(sp, 'w').write(s)
        vf.append(f"ass={sp}")
    af = f"volume={params.get('loudnessDb', 0):.1f}dB" if params.get('loudnessDb') else 'anull'
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', raw, '-i', audio_src,
           '-map', '0:v', '-map', '1:a', '-af', af, '-shortest',
           '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
           '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', out]
    if vf:
        cmd[8:8] = ['-vf', ','.join(vf)]
    run(cmd, check=True, timeout=900)
    return out


def score_of(rep, ref):
    v = (rep.get('shot_variety') or {}).get('score', 0)
    return rep['score'], v, closeness(metrics(rep), ref)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug', required=True)
    ap.add_argument('--video', required=True, help='current best mp4 (audio source + baseline)')
    ap.add_argument('--subs', default=None)
    ap.add_argument('--prev', default=None)
    ap.add_argument('--reference', default=None, help='reference mp4 for grammar metrics')
    ap.add_argument('--iterations', type=int, default=5)
    ap.add_argument('--target-score', type=int, default=92)
    ap.add_argument('--target-variety', type=int, default=90)
    ap.add_argument('--target-closeness', type=float, default=82)
    ap.add_argument('--until', default=None, help='"YYYY-MM-DD HH:MM" IST (overnight)')
    ap.add_argument('--log', default=None)
    ap.add_argument('--report', default=None)
    ap.add_argument('--best-out', default=None)
    ap.add_argument('--workdir', default=None)
    a = ap.parse_args()
    slug_dir = os.path.join(REPO, 'cutout/videos', a.slug)
    params_path = os.path.join(slug_dir, 'params.json')
    params = clamp(json.load(open(params_path)))
    workdir = a.workdir or os.path.join('/tmp', f'improver-{a.slug}')
    os.makedirs(workdir, exist_ok=True)
    log_path = a.log or os.path.join(workdir, 'improver-log.json')
    until = (datetime.strptime(a.until, '%Y-%m-%d %H:%M').replace(tzinfo=IST)
             if a.until else None)
    ref = dict(REF_DEFAULT)
    if a.reference and os.path.exists(os.path.expanduser(a.reference)):
        ref = metrics(qc(os.path.expanduser(a.reference), None,
                         os.path.join(workdir, 'ref-qc.json')))
    dur = json.loads(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                          '-of', 'json', a.video], check=True).stdout)['format']['duration']
    total_frames = math.ceil(float(dur) * 30)
    log = {'slug': a.slug, 'started_ist': datetime.now(IST).isoformat(),
           'reference_metrics': {k: round(v, 2) for k, v in ref.items()},
           'target': {'score': a.target_score, 'variety': a.target_variety,
                      'closeness': a.target_closeness}, 'iterations': []}
    if os.path.exists(log_path):
        try:
            log['iterations'] = json.load(open(log_path)).get('iterations', [])
        except Exception:
            pass

    def save_log(best):
        log['best'] = best
        log['updated_ist'] = datetime.now(IST).isoformat()
        json.dump(log, open(log_path, 'w'), indent=1)
        if a.report:
            rows = '\n'.join(
                f"| {i['iter']} | {i['score']} | {i['variety']} | {i['closeness']} | "
                f"{'; '.join(i['changes']) or 'baseline'} |" for i in log['iterations'])
            open(a.report, 'w').write(
                f"# Engine improver — {a.slug} (zero-token)\n\n"
                f"Updated {log['updated_ist']} IST · target QC>={a.target_score}, "
                f"variety>={a.target_variety}, closeness>={a.target_closeness}\n\n"
                f"**Best: QC {best['score']}/100 · variety {best['variety']}/100 · "
                f"reference closeness {best['closeness']}/100 · file `{best['file']}`**\n\n"
                f"| iter | QC | variety | closeness | changes |\n|---|---|---|---|---|\n{rows}\n\n"
                f"Reference metrics: `{log['reference_metrics']}`\n"
                f"Best params: `{json.dumps(best['params'])}`\n")

    base_rep = qc(a.video, a.prev, os.path.join(workdir, 'qc-base.json'))
    bs, bv, bc = score_of(base_rep, ref)
    best = {'score': bs, 'variety': bv, 'closeness': bc, 'file': os.path.abspath(a.video),
            'params': copy.deepcopy(params)}
    best_key = (bs, bv, bc)
    if not log['iterations']:
        log['iterations'].append({'iter': 0, 'score': bs, 'variety': bv, 'closeness': bc,
                                  'changes': [], 'params': copy.deepcopy(params),
                                  'at_ist': datetime.now(IST).isoformat()})
    save_log(best)
    print(f"baseline QC {bs} variety {bv} closeness {bc}", flush=True)

    # Resume checkpoint from log so restarts continue, never restart counting.
    state = {}
    if os.path.exists(log_path):
        try:
            state = json.load(open(log_path)).get('state', {})
        except Exception:
            state = {}
    step = state.get('step', 1.0)
    explore_i = state.get('explore_i', 0)
    tried = set(state.get('tried', []))
    gh_fails, it = 0, max([i.get('iter', 0) for i in log['iterations']] + [0])
    it_start = it
    cur_rep, cur_params = base_rep, copy.deepcopy(params)
    while (it - it_start) < a.iterations or (until and datetime.now(IST) < until):
        if (best['score'] >= a.target_score and best['variety'] >= a.target_variety
                and best['closeness'] >= a.target_closeness):
            print('TARGET REACHED', flush=True); break
        if until and datetime.now(IST) >= until:
            print('STOP TIME REACHED', flush=True); break
        it += 1
        try:
            open('/home/hatch/workspace/plotvote/improver-heartbeat.txt','w').write(
                f"{datetime.now(IST).isoformat()} iter {it} best {best_key}\n")
        except Exception:
            pass
        trial = copy.deepcopy(cur_params)
        changes = rules(trial, cur_rep, ref, step)
        trial = clamp(trial)
        # ROOT-CAUSE FIX (28 Dec): rule params saturate at clamps, so rules
        # report changes that clamp straight back to cur_params. Old code
        # `continue`d here -> busy loop (iter 525243, no render, CPU burn).
        # Now: fall through to bidirectional exploration, skip tried sets,
        # and NEVER spin — every path either renders or sleeps.
        def _key(p):
            return json.dumps(p, sort_keys=True)
        if trial == cur_params or _key(trial) in tried:
            found = False
            for _ in range(len(EXPLORE)):
                k, d = EXPLORE[explore_i % len(EXPLORE)]; explore_i += 1
                cand = copy.deepcopy(cur_params)
                old = cand[k]
                cand[k] = old + d if k in ADDITIVE else old * d
                cand = clamp(cand)
                if cand != cur_params and _key(cand) not in tried:
                    trial, found = cand, True
                    changes = [f'{k} {old:.3g}->{cand[k]:.3g} (explore small detail)']
                    break
            if not found:
                print('all explore knobs clamped/tried; sleeping 10 min, '
                      'clearing tried set', flush=True)
                tried.clear(); step = 1.0
                log['state'] = {'step': step, 'explore_i': explore_i,
                                'tried': sorted(tried)}
                save_log(best)
                time.sleep(600)
                continue
        tried.add(_key(trial))
        log['state'] = {'step': step, 'explore_i': explore_i, 'tried': sorted(tried)}
        save_log(best)  # checkpoint BEFORE render: kill/restart resumes here
        json.dump(trial, open(params_path, 'w'), indent=1)
        try:
            if not git_push_params(a.slug, f'improver {a.slug} iter {it}'):
                raise RuntimeError('git push failed')
            chunks = gh_render(a.slug, total_frames, workdir)
            out = os.path.join(workdir, f'iter{it}.mp4')
            assemble(chunks, a.video, a.subs, trial, out, workdir)
            gh_fails = 0
        except Exception as e:
            json.dump(cur_params, open(params_path, 'w'), indent=1)  # no compounding
            gh_fails += 1
            print(f'iter {it} FAILED ({gh_fails}/3): {e}', flush=True)
            log['iterations'].append({'iter': it, 'score': None, 'variety': None,
                                      'closeness': None, 'changes': changes,
                                      'error': str(e)[:300],
                                      'at_ist': datetime.now(IST).isoformat()})
            save_log(best)
            if gh_fails >= 3:
                print('pausing 30 min after 3 gh failures', flush=True)
                time.sleep(1800); gh_fails = 0
            else:
                time.sleep(60)
            continue
        rep = qc(out, a.prev, os.path.join(workdir, f'qc-iter{it}.json'))
        s, v, c = score_of(rep, ref)
        log['iterations'].append({'iter': it, 'score': s, 'variety': v, 'closeness': c,
                                  'changes': changes, 'params': copy.deepcopy(trial),
                                  'at_ist': datetime.now(IST).isoformat()})
        key = (s, v, c)
        print(f"iter {it}: QC {s} variety {v} closeness {c} | {'; '.join(changes)}", flush=True)
        if key > best_key:
            best_key = key
            best = {'score': s, 'variety': v, 'closeness': c, 'file': out,
                    'params': copy.deepcopy(trial)}
            cur_rep, cur_params = rep, trial
            if a.best_out:
                shutil.copy(out, a.best_out)
                # 480p sample beside it
                run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', 'scale=540:960',
                     '-c:a', 'copy', a.best_out.replace('.mp4', '-480p.mp4')])
            print(f'  NEW BEST {key}', flush=True)
        else:
            # revert worse: restore best params, shrink step, explore from best
            cur_params = copy.deepcopy(best['params'])
            json.dump(cur_params, open(params_path, 'w'), indent=1)
            git_push_params(a.slug, f'improver {a.slug} revert to best after iter {it}')
            step = max(0.2, step * 0.65)
            print(f'  worse than best {best_key}; reverted, step={step:.2f}', flush=True)
        save_log(best)
    # leave params.json at best
    json.dump(best['params'], open(params_path, 'w'), indent=1)
    git_push_params(a.slug, f'improver {a.slug} final best params')
    save_log(best)
    ok = (best['score'] >= a.target_score and best['variety'] >= a.target_variety
          and best['closeness'] >= a.target_closeness)
    print(f"VERDICT {'PASS target reached' if ok else 'BEST-EFFORT'} "
          f"QC {best['score']} variety {best['variety']} closeness {best['closeness']} "
          f"file {best['file']} log {log_path}", flush=True)
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
