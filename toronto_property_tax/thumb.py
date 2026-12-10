"""Thumbnail for the 토론토 재산세 지원 video (no person -> big headline + falling cliff line). 1280x720 JPG."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
H = '/home/user/ella/korea_demographics/tools/'
out = sys.argv[1]
W, Hh = 1280, 720
im = Image.new('RGB', (W, Hh), (6, 10, 19))
d = ImageDraw.Draw(im)
# subtle vignette / grid
for y in range(0, Hh, 40):
    d.line([(0, y), (W, y)], fill=(12, 18, 32))
for x in range(0, W, 40):
    d.line([(x, 0), (x, Hh)], fill=(12, 18, 32))
# red glow for the cliff
glow = Image.new('RGB', (W, Hh), (0, 0, 0))
gd = ImageDraw.Draw(glow)
pts = [(880, 330), (960, 300), (1040, 260), (1120, 210), (1200, 160), (1250, 130)]
gd.line(pts, fill=(255, 59, 71), width=34)
glow = glow.filter(ImageFilter.GaussianBlur(28))
im = Image.blend(im, Image.eval(glow, lambda v: v), 0.0)
im.paste(Image.composite(glow, im, glow.convert('L').point(lambda v: min(255, v * 2))), (0, 0))
d = ImageDraw.Draw(im)
d.line(pts, fill=(255, 70, 80), width=16, joint='curve')
# drop marker
F = lambda w, s: ImageFont.truetype(H + f'Pretendard-{w}.otf', s)
def shadow_text(xy, s, font, fill, anchor='la', stroke=10):
    x, y = xy
    d.text((x + 6, y + 8), s, font=font, fill=(0, 0, 0), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
    d.text((x, y), s, font=font, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
shadow_text((60, 70), '토론토 집주인 어르신', F('Black', 76), (255, 255, 255))
shadow_text((60, 180), '재산세', F('Black', 170), (255, 59, 71), stroke=12)
shadow_text((60, 400), '안 내도 된다?', F('Black', 96), (255, 255, 255))
shadow_text((60, 530), '수도·쓰레기 요금도 환급', F('ExtraBold', 70), (255, 209, 102))
# chips
def chip(x, y, s, font, bg, fg):
    tw = d.textlength(s, font=font); h = font.size * 1.5
    d.rounded_rectangle([x, y, x + tw + 44, y + h], radius=h / 2, fill=bg)
    d.text((x + 22, y + h / 2), s, font=font, fill=fg, anchor='lm')
chip(900, 640, '신청 안 하면 못 받아요', F('Bold', 36), (255, 59, 71), (255, 255, 255))

d.text((1065, 400), '인상분', font=F('Black', 56), fill=(255, 255, 255), anchor='mm', stroke_width=6, stroke_fill=(0, 0, 0))
d.text((1065, 500), '→ $0', font=F('Black', 96), fill=(60, 220, 140), anchor='mm', stroke_width=8, stroke_fill=(0, 0, 0))
d.text((W - 30, 30), '지식파노라마', font=F('SemiBold', 30), fill=(200, 210, 230), anchor='ra')
im.save(out, quality=92)
print(out)
