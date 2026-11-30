# Renderar en GIF till MP4 med Figmas utsnitt (CROP-transform eller FILL) på #EBEBEB,
# och låter videon börja på den bildruta som bäst matchar startbilden.
import sys, subprocess, os
from PIL import Image, ImageSequence, ImageChops, ImageStat
src, still, out, mode = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
W, H = 768, 512
BG = (235, 235, 235)
g = Image.open(src)
iw, ih = g.size
if mode == 'fill':
    s = max(W / iw, H / ih); sw, sh = round(iw * s), round(ih * s); ox, oy = (W - sw) // 2, (H - sh) // 2
else:  # crop:a,tx,d,ty
    a, tx, d, ty = map(float, mode.split(':')[1].split(','))
    sw, sh = round(W / a), round(H / d); ox, oy = round(-tx / a * W), round(-ty / d * H)
frames, durs = [], []
for fr in ImageSequence.Iterator(g):
    f = fr.convert('RGBA').resize((sw, sh), Image.LANCZOS)
    c = Image.new('RGB', (W, H), BG); c.paste(f, (ox, oy), f)
    frames.append(c); durs.append(max(fr.info.get('duration', 100), 20))
ref = Image.open(still).convert('RGB').resize((W // 4, H // 4))
diffs = [sum(ImageStat.Stat(ImageChops.difference(f.resize((W // 4, H // 4)), ref)).mean) / 3 for f in frames]
best = min(range(len(frames)), key=lambda i: diffs[i])
print(f'{os.path.basename(src)}: {len(frames)} rutor, startruta {best} (diff {diffs[best]:.1f}, ruta 0: {diffs[0]:.1f})')
order = list(range(best, len(frames))) + list(range(0, best))
tmp = os.path.join(os.environ['HOME'], 'work', 'frames'); os.makedirs(tmp, exist_ok=True)
for f in os.listdir(tmp): os.remove(os.path.join(tmp, f))
lines = []
for k, i in enumerate(order):
    p = os.path.join(tmp, f'{k:04d}.png'); frames[i].save(p)
    lines.append(f"file '{p}'\nduration {durs[i] / 1000:.3f}")
lines.append(f"file '{os.path.join(tmp, f'{len(order) - 1:04d}.png')}'")
lst = os.path.join(tmp, 'list.txt'); open(lst, 'w').write('\n'.join(lines))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-vf', 'fps=10,format=yuv420p',
                '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-movflags', '+faststart', out], check=True)
print('klar:', out, os.path.getsize(out), 'byte')
