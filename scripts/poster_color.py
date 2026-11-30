#!/usr/bin/env python3
"""Color principal de un cartel o logo (mismo cálculo que src/lib/poster-color.ts).

Uso:  python3 scripts/poster_color.py <archivo-de-imagen>
Imprime #rrggbb, o «ninguno» si el cartel no tiene un color vivo (se usará el naranja de You In).
Guarda el resultado en events.accent_color al integrar un evento.
"""
import sys
from PIL import Image


def dominant_accent(path):
    im = Image.open(path).convert("RGBA").resize((64, 64))
    vivid, total = [], 0
    for r8, g8, b8, a in im.getdata():
        if a < 128:
            continue
        total += 1
        r, g, b = r8 / 255, g8 / 255, b8 / 255
        mx, mn = max(r, g, b), min(r, g, b)
        l, c = (mx + mn) / 2, mx - mn
        if c == 0:
            continue
        s = c / (1 - abs(2 * l - 1))
        if s < 0.35 or l < 0.2 or l > 0.88:
            continue
        if mx == r:
            h = ((g - b) / c) % 6
        elif mx == g:
            h = (b - r) / c + 2
        else:
            h = (r - g) / c + 4
        h = (h * 60 + 360) % 360
        vivid.append((r8, g8, b8, c, int(h // 20) % 18, s * c * c))
    weight = [0.0] * 18
    for p in vivid:
        weight[p[4]] += p[5]
    best = max(range(18), key=lambda i: weight[i])
    if not total or weight[best] < total * 0.015:
        return None
    in_bin = [p for p in vivid if p[4] == best]
    max_c = max(p[3] for p in in_bin)
    top = [p for p in in_bin if p[3] >= max_c * 0.8]
    return "#" + "".join(f"{round(sum(p[i] for p in top) / len(top)):02x}" for i in range(3))


if __name__ == "__main__":
    print(dominant_accent(sys.argv[1]) or "ninguno")
