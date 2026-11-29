# Deteksi bagian "mati": rentang ≥ N detik di mana isi layar (di luar zona subtitle & heading) hampir tidak bergerak.
#   python3 scripts/qa-still.py out/qa-a.mp4 0 [detik_min=3] [ambang=auto]
# Mengukur beda rata-rata antar-frame pada wilayah konten (y 150–900 dari 1080, x 80–1840), skala abu-abu.
# Latar (bokeh, simbol melayang) memberi gerak kecil; ambang otomatis = 1,6 × persentil-10 seluruh film.
import json, re, subprocess, sys

video, base = sys.argv[1], int(sys.argv[2])
min_s = float(sys.argv[3]) if len(sys.argv) > 3 else 3.0
tl = json.load(open('public/timeline.json'))
fps = tl['fps']
w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout.strip().split(',')[:2])
cy0, cy1 = int(h * 150 / 1080), int(h * 900 / 1080)
cx0, cx1 = int(w * 80 / 1920), int(w * 1840 / 1920)
crop = f'crop={cx1 - cx0}:{cy1 - cy0}:{cx0}:{cy0}'
cmd = ['ffmpeg', '-v', 'error', '-i', video, '-vf', f'{crop},format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-']
vals = [float(v) for v in re.findall(r'YAVG=([\d.]+)', subprocess.run(cmd, capture_output=True, text=True).stdout)]
s = sorted(vals)
thr = float(sys.argv[4]) if len(sys.argv) > 4 else max(0.05, 1.6 * s[int(len(s) * 0.10)])
scenes = tl['scenes']


def scene_at(t):
    for sc in scenes:
        if sc['start'] <= t < sc['end']:
            return sc['id'], t - sc['start']
    return '?', 0


runs, start = [], None
for i, v in enumerate(vals + [1e9]):
    if v < thr:
        start = i if start is None else start
    elif start is not None:
        if (i - start) / fps >= min_s:
            runs.append((start, i))
        start = None
print(f'ambang beda = {thr:.3f} (p10 = {s[int(len(s) * 0.10)]:.3f}, median = {s[len(s) // 2]:.3f})')
for a, b in runs:
    t0 = (base + a) / fps
    sid, lt = scene_at(t0)
    print(f'{t0:7.1f}–{(base + b) / fps:7.1f} dtk ({(b - a) / fps:4.1f} dtk)  {sid} @ {lt:5.1f}')
print(f'{len(runs)} rentang diam ≥ {min_s} dtk')
