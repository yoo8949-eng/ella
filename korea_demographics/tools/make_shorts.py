"""Vertical YouTube Shorts (1080x1920) cut from a 지식파노라마 video.
Each short = one or more script paragraphs. The 16:9 picture is re-rendered without subtitles (index.html?nosub=1),
placed in the middle over a blurred copy of itself, with a big title on top and large subtitles below.
usage: make_shorts.py RENDER_DIR MIX_WAV CONFIG_JSON OUTDIR
config: [{"name": "...", "title": ["line 1", "line 2"], "paras": [0, 4]}, ...]
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
R, MIX, CFG, OUT = sys.argv[1:5]
TOOLS = os.path.dirname(os.path.abspath(__file__))
FONTS = TOOLS
s = open(os.path.join(R, 'data.js'), encoding='utf-8').read()
D = json.loads(s[s.index('=') + 1:s.index(';\n')])
cfg = json.load(open(CFG, encoding='utf-8'))
os.makedirs(OUT, exist_ok=True); tmp = os.path.join(OUT, '_tmp'); os.makedirs(tmp, exist_ok=True)

def rng(p):
    a, b = D['ptimes'][p]
    return max(0.0, a - 0.05), min(D['total'], b + 0.35)

jobs = []
for sh in cfg:
    for p in sh['paras']:
        a, b = rng(p); jobs.append((p, a, b))
jobs = sorted(set(jobs))

def render(j):
    p, a, b = j
    out = os.path.join(tmp, f'p{p:02d}.mp4')
    if not os.path.exists(out):
        subprocess.run(['node', os.path.join(TOOLS, 'render.mjs'), 'video', str(int(round(a * 30))), str(int(round(b * 30))), out],
                       cwd=R, env={**os.environ, 'HTML': 'index.html?nosub=1'}, check=True, stdout=subprocess.DEVNULL)
    wav = os.path.join(tmp, f'p{p:02d}.wav')
    n = int(round(b * 30)) - int(round(a * 30))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{int(round(a*30))/30:.4f}', '-t', f'{n/30:.4f}', '-i', MIX, '-ac', '2', '-ar', '48000', wav], check=True)
    return p
with ThreadPoolExecutor(4) as ex:
    for p in ex.map(render, jobs): print('rendered paragraph', p, flush=True)

def ts(x):
    cs = int(round(x * 100)); return f'{cs//360000}:{cs%360000//6000:02d}:{cs%6000//100:02d}.{cs%100:02d}'

HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Pretendard Black,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,7,4,8,50,50,170,1
Style: Sub,Pretendard ExtraBold,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&HD0000000,0,0,0,0,100,100,0,0,3,14,0,8,70,70,1230,1
Style: Brand,Pretendard Bold,40,&H00E6D2C8,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,3,0,2,50,50,150,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
for sh in cfg:
    name = sh['name']; parts = []; off = 0.0; ev = []
    for p in sh['paras']:
        a, b = rng(p); n = int(round(b * 30)) - int(round(a * 30)); dur = n / 30
        for sub in D['subs']:
            if sub['p'] == p:
                st = max(0, sub['start'] - int(round(a*30))/30) + off; en = min(dur, sub['end'] - int(round(a*30))/30) + off
                if en > st: ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Sub,,0,0,0,,{sub['text']}")
        parts.append((p, dur)); off += dur
    total = off
    t1, t2 = sh['title']
    ev.insert(0, f"Dialogue: 1,{ts(0)},{ts(total)},Title,,0,0,0,,{t1}\\N{{\\c&H66D1FF&}}{t2}")
    ev.insert(1, f"Dialogue: 1,{ts(0)},{ts(total)},Brand,,0,0,0,,● 지식파노라마 · 전체 영상은 채널에서")
    ass = os.path.join(tmp, f'{name}.ass'); open(ass, 'w', encoding='utf-8').write(HEAD + '\n'.join(ev) + '\n')
    # concat parts (video+audio), with a short fade-in at each join
    inputs, fc = [], ''
    for i, (p, dur) in enumerate(parts):
        inputs += ['-i', os.path.join(tmp, f'p{p:02d}.mp4'), '-i', os.path.join(tmp, f'p{p:02d}.wav')]
        fc += f'[{2*i}:v]fade=in:st=0:d=0.2[v{i}];[{2*i+1}:a]afade=in:st=0:d=0.05[a{i}];'
    fc += ''.join(f'[v{i}][a{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=1:a=1[cv][ca];'
    fc += ('[cv]split[bgs][fgs];[bgs]scale=-2:1920,crop=1080:1920,boxblur=28:3,eq=brightness=-0.28[bg];'
           '[fgs]scale=1080:-2[fg];[bg][fg]overlay=0:590[ov];'
           f"[ov]ass='{ass}':fontsdir='{FONTS}'[outv]")
    out = os.path.join(OUT, f'{name}.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', fc, '-map', '[outv]', '-map', '[ca]',
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    print(name, f'{total:.1f}s', flush=True)
