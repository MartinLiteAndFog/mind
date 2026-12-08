#!/usr/bin/env python3
# Look-Paket props: Kontaktbogen aus Kontrollbildern. look-props-sheet.py <out.png> <bild...>
import sys
from PIL import Image, ImageDraw
out, files = sys.argv[1], sys.argv[2:]
cols = 4 if len(files) > 6 else 3 if len(files) > 2 else len(files)
tw, th = 500, 350
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * th), (30, 30, 30))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert('RGB'); im.thumbnail((tw, th))
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x, y)); d.text((x + 6, y + 4), f.split('/')[-1], fill=(255, 255, 0))
sheet.save(out)
