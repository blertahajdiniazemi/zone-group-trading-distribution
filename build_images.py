#!/usr/bin/env python3
"""
Generates the drawn technical illustrations for Zone Trading & Distribution.
Line art in the brand palette rather than stock photography: no invented
product brands, no e-commerce clichés, and it works offline.
"""
import os

BG1, BG2 = "#151B24", "#0C1118"
PRI, SEC, TXT = "#5E80BC", "#D5A65B", "#F5F3EE"

HEAD = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="{bg1}"/>
    <stop offset="100%" stop-color="{bg2}"/>
  </linearGradient>
  <radialGradient id="glow" cx="{gx}%" cy="{gy}%" r="62%">
    <stop offset="0%" stop-color="{pri}" stop-opacity="0.34"/>
    <stop offset="52%" stop-color="{sec}" stop-opacity="0.10"/>
    <stop offset="100%" stop-color="{bg2}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="{pri}"/>
    <stop offset="100%" stop-color="{sec}"/>
  </linearGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M40 0 H0 V40" fill="none" stroke="{txt}" stroke-opacity="0.05" stroke-width="1"/>
  </pattern>
</defs>
<rect width="800" height="600" fill="url(#bg)"/>
<rect width="800" height="600" fill="url(#grid)"/>
<rect width="800" height="600" fill="url(#glow)"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
"""

FOOT = """</g>
<rect x="0.5" y="0.5" width="799" height="599" fill="none" stroke="{txt}" stroke-opacity="0.08"/>
</svg>
"""


def wrap(body, gx=50, gy=38):
    return (
        HEAD.format(bg1=BG1, bg2=BG2, pri=PRI, sec=SEC, txt=TXT, gx=gx, gy=gy)
        + body
        + FOOT.format(txt=TXT)
    )


P = f'stroke="{PRI}"'
S = f'stroke="{SEC}"'
L = f'stroke="{TXT}" stroke-opacity="0.30"'


def corners():
    """Registration marks — the technical-catalogue tell."""
    o = ""
    for x, y, dx, dy in ((54, 54, 1, 1), (746, 54, -1, 1), (54, 546, 1, -1), (746, 546, -1, -1)):
        o += (f'<path d="M{x} {y+22*dy} V{y} H{x+22*dx}" {L} stroke-width="1.4"/>\n')
    return o


# ---------------------------------------------------------------- electronics
def electronics():
    b = corners()
    b += f'<rect x="180" y="170" width="440" height="260" rx="10" {P} stroke-width="2.2"/>\n'
    b += f'<rect x="212" y="202" width="376" height="196" rx="6" {L} stroke-width="1.2"/>\n'
    # main chip
    b += f'<rect x="330" y="248" width="140" height="104" rx="6" {S} stroke-width="2.4"/>\n'
    b += f'<rect x="352" y="270" width="96" height="60" rx="3" {S} stroke-width="1.2" stroke-opacity="0.5"/>\n'
    for i in range(6):
        x = 344 + i * 22
        b += f'<path d="M{x} 248 V228" {S} stroke-width="2"/>\n'
        b += f'<path d="M{x} 352 V372" {S} stroke-width="2"/>\n'
    for i in range(4):
        y = 262 + i * 26
        b += f'<path d="M330 {y} H306" {S} stroke-width="2"/>\n'
        b += f'<path d="M470 {y} H494" {S} stroke-width="2"/>\n'
    # traces
    b += f'<path d="M212 240 H286 V214 H320" {P} stroke-width="1.6" stroke-opacity="0.75"/>\n'
    b += f'<path d="M212 300 H268 V330 H300" {P} stroke-width="1.6" stroke-opacity="0.75"/>\n'
    b += f'<path d="M588 268 H540 V236 H500" {P} stroke-width="1.6" stroke-opacity="0.75"/>\n'
    b += f'<path d="M588 348 H548 V386 H500" {P} stroke-width="1.6" stroke-opacity="0.75"/>\n'
    # components
    for x, y, w, h in ((236, 352, 44, 20), (236, 200, 34, 18), (524, 200, 44, 20)):
        b += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" {P} stroke-width="1.8"/>\n'
    b += f'<circle cx="556" cy="366" r="20" {P} stroke-width="1.8"/>\n'
    b += f'<circle cx="556" cy="366" r="8" {S} stroke-width="1.6"/>\n'
    # connector edge
    for i in range(14):
        x = 208 + i * 28
        b += f'<path d="M{x} 430 V452" {L} stroke-width="3"/>\n'
    return wrap(b, 48, 42)


# -------------------------------------------------------------------- telecom
def telecom():
    b = corners()
    # mast
    b += f'<path d="M400 150 V470" {P} stroke-width="3"/>\n'
    b += f'<path d="M400 470 L336 500 M400 470 L464 500" {P} stroke-width="2.4"/>\n'
    for i in range(7):
        y = 176 + i * 42
        w = 20 + i * 7
        b += f'<path d="M{400-w} {y} H{400+w}" {P} stroke-width="1.6" stroke-opacity="0.7"/>\n'
        b += f'<path d="M{400-w} {y} L{400+w+7} {y+42} M{400+w} {y} L{400-w-7} {y+42}" {P} stroke-width="1.1" stroke-opacity="0.45"/>\n'
    b += f'<path d="M354 174 L400 150 L446 174" {P} stroke-width="2"/>\n'
    # dishes, drawn in profile with feed arms
    b += f'<path d="M404 206 q54 34 0 68" {S} stroke-width="2.4"/>\n'
    b += f'<path d="M404 206 V274" {S} stroke-width="1.3" stroke-opacity="0.5"/>\n'
    b += f'<path d="M431 240 H456" {S} stroke-width="1.8"/>\n'
    b += f'<circle cx="459" cy="240" r="5" {S} stroke-width="1.8"/>\n'
    b += f'<path d="M396 292 q-46 28 0 56" {S} stroke-width="2.4"/>\n'
    b += f'<path d="M396 292 V348" {S} stroke-width="1.3" stroke-opacity="0.5"/>\n'
    b += f'<path d="M373 320 H352" {S} stroke-width="1.8"/>\n'
    b += f'<circle cx="349" cy="320" r="4.5" {S} stroke-width="1.8"/>\n'
    # signal arcs
    for i, r in enumerate((90, 138, 186)):
        op = 0.55 - i * 0.14
        b += (f'<path d="M{460+r-46} 200 a{r} {r} 0 0 1 0 68" {S} stroke-width="1.6" stroke-opacity="{op:.2f}"/>\n')
        b += (f'<path d="M{340-r+46} 320 a{r} {r} 0 0 0 0 -68" {S} stroke-width="1.6" stroke-opacity="{op:.2f}"/>\n')
    # ground cabinet
    b += f'<rect x="560" y="386" width="130" height="96" rx="6" {P} stroke-width="2.2"/>\n'
    for i in range(3):
        b += f'<path d="M578 {406+i*24} H672" {L} stroke-width="1.4"/>\n'
    b += f'<path d="M560 434 H470" {P} stroke-width="1.6" stroke-dasharray="6 7"/>\n'
    b += f'<circle cx="470" cy="434" r="5" fill="{SEC}" stroke="none"/>\n'
    b += f'<path d="M120 500 H680" {L} stroke-width="1.4"/>\n'
    return wrap(b, 50, 34)


# ------------------------------------------------------------------------- IT
def computers():
    b = corners()
    # monitor
    b += f'<rect x="176" y="164" width="330" height="212" rx="8" {P} stroke-width="2.4"/>\n'
    b += f'<rect x="200" y="188" width="282" height="164" rx="4" {L} stroke-width="1.2"/>\n'
    b += f'<path d="M224 300 H300 M224 322 H272" {S} stroke-width="2" stroke-opacity="0.8"/>\n'
    b += f'<path d="M224 214 H330 M224 236 H288 M224 258 H352" {P} stroke-width="1.8" stroke-opacity="0.55"/>\n'
    b += f'<path d="M341 376 V408 M300 408 H382" {P} stroke-width="2.4"/>\n'
    # tower
    b += f'<rect x="546" y="164" width="104" height="244" rx="8" {P} stroke-width="2.4"/>\n'
    for i in range(3):
        b += f'<rect x="566" y="{188+i*30}" width="64" height="16" rx="3" {L} stroke-width="1.3"/>\n'
    b += f'<circle cx="598" cy="300" r="12" {S} stroke-width="2"/>\n'
    b += f'<circle cx="598" cy="300" r="3.5" fill="{SEC}" stroke="none"/>\n'
    for i in range(6):
        b += f'<path d="M568 {332+i*11} H628" {L} stroke-width="1.2"/>\n'
    # laptop
    b += f'<path d="M212 470 L246 402 H434 L468 470 Z" {P} stroke-width="2.2"/>\n'
    b += f'<path d="M262 414 H418 L440 458 H240 Z" {L} stroke-width="1.2"/>\n'
    b += f'<path d="M196 470 H484" {P} stroke-width="2.6"/>\n'
    b += f'<path d="M546 470 H660" {L} stroke-width="1.4"/>\n'
    # storage stack
    for i in range(3):
        y = 408 + i * 22
        b += f'<rect x="546" y="{y}" width="104" height="16" rx="3" {S} stroke-width="1.6" stroke-opacity="0.75"/>\n'
    return wrap(b, 44, 38)


# ------------------------------------------------------------------ networking
def networking():
    b = corners()
    nodes = [(400, 300, 34), (208, 186, 20), (600, 186, 20), (176, 396, 20),
             (628, 400, 20), (400, 470, 22), (250, 300, 16), (556, 300, 16)]
    # links
    for x, y, _ in nodes[1:]:
        b += f'<path d="M400 300 L{x} {y}" {P} stroke-width="1.5" stroke-opacity="0.42"/>\n'
    b += f'<path d="M208 186 L600 186" {S} stroke-width="1.3" stroke-dasharray="7 9" stroke-opacity="0.5"/>\n'
    b += f'<path d="M176 396 L400 470 L628 400" {S} stroke-width="1.3" stroke-dasharray="7 9" stroke-opacity="0.5"/>\n'
    # switch at core
    b += f'<rect x="330" y="266" width="140" height="68" rx="8" {P} stroke-width="2.6"/>\n'
    for i in range(6):
        b += f'<rect x="{346+i*19}" y="286" width="12" height="12" rx="2" {S} stroke-width="1.4"/>\n'
    for i in range(6):
        b += f'<rect x="{346+i*19}" y="308" width="12" height="12" rx="2" {S} stroke-width="1.4"/>\n'
    # outer nodes
    for x, y, r in nodes[1:]:
        b += f'<circle cx="{x}" cy="{y}" r="{r}" {P} stroke-width="2"/>\n'
        b += f'<circle cx="{x}" cy="{y}" r="{r*0.34:.0f}" fill="{SEC}" stroke="none" opacity="0.8"/>\n'
    # access point arcs
    for i, r in enumerate((30, 44, 58)):
        b += (f'<path d="M{600-r*0.7:.0f} {186-r*0.7:.0f} a{r} {r} 0 0 1 {r*1.4:.0f} 0" '
              f'{S} stroke-width="1.4" stroke-opacity="{0.5-i*0.13:.2f}"/>\n')
    return wrap(b, 50, 46)


# ------------------------------------------------------------------ industrial
def industrial():
    b = corners()
    # motor / drive body
    b += f'<rect x="180" y="238" width="230" height="150" rx="12" {P} stroke-width="2.4"/>\n'
    for i in range(7):
        b += f'<path d="M{206+i*28} 238 V388" {L} stroke-width="1.3"/>\n'
    b += f'<rect x="410" y="282" width="46" height="62" rx="4" {P} stroke-width="2"/>\n'
    b += f'<path d="M456 313 H520" {P} stroke-width="4"/>\n'
    # flange + bolts
    b += f'<circle cx="556" cy="313" r="46" {P} stroke-width="2.4"/>\n'
    b += f'<circle cx="556" cy="313" r="20" {S} stroke-width="2"/>\n'
    for i in range(8):
        import math
        a = i * math.pi / 4
        cx, cy = 556 + 34 * math.cos(a), 313 + 34 * math.sin(a)
        b += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="4" {S} stroke-width="1.4"/>\n'
    # base
    b += f'<path d="M160 388 H620 M196 388 V420 M394 388 V420 M160 420 H430" {L} stroke-width="1.6"/>\n'
    # gauge
    b += f'<circle cx="268" cy="168" r="44" {S} stroke-width="2.2"/>\n'
    b += f'<path d="M268 168 L296 144" {S} stroke-width="2.4"/>\n'
    for i in range(9):
        import math
        a = math.radians(150 + i * 30)
        x1, y1 = 268 + 34 * math.cos(a), 168 + 34 * math.sin(a)
        x2, y2 = 268 + 40 * math.cos(a), 168 + 40 * math.sin(a)
        b += f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" {S} stroke-width="1.4" stroke-opacity="0.7"/>\n'
    b += f'<path d="M268 212 V238" {L} stroke-width="1.6"/>\n'
    # cabinet
    b += f'<rect x="472" y="392" width="168" height="112" rx="6" {P} stroke-width="2"/>\n'
    b += f'<path d="M556 392 V504" {L} stroke-width="1.3"/>\n'
    for i in range(3):
        b += f'<circle cx="{498+i*24}" cy="{418}" r="6" {S} stroke-width="1.5"/>\n'
    b += f'<path d="M488 448 H540 M488 470 H524" {L} stroke-width="1.4"/>\n'
    return wrap(b, 40, 40)


# -------------------------------------------------------------------- technical
def technical():
    b = corners()
    # calipers
    b += f'<path d="M180 250 H600" {P} stroke-width="3"/>\n'
    b += f'<path d="M180 250 V196 h26 V250" {P} stroke-width="2.4"/>\n'
    b += f'<path d="M420 250 V190 h30 V250" {S} stroke-width="2.4"/>\n'
    b += f'<path d="M600 250 V214" {P} stroke-width="2.4"/>\n'
    for i in range(22):
        x = 190 + i * 19
        h = 14 if i % 5 == 0 else 8
        b += f'<path d="M{x} 250 V{250+h}" {L} stroke-width="1.3"/>\n'
    b += f'<rect x="404" y="268" width="120" height="52" rx="6" {S} stroke-width="2"/>\n'
    b += f'<path d="M424 296 H504" {S} stroke-width="2.4" stroke-opacity="0.7"/>\n'
    # multimeter
    b += f'<rect x="176" y="330" width="176" height="176" rx="14" {P} stroke-width="2.4"/>\n'
    b += f'<rect x="200" y="354" width="128" height="52" rx="5" {L} stroke-width="1.3"/>\n'
    b += f'<path d="M218 384 H274" {S} stroke-width="2.6"/>\n'
    b += f'<circle cx="264" cy="452" r="34" {P} stroke-width="2"/>\n'
    b += f'<path d="M264 452 L286 432" {S} stroke-width="2.4"/>\n'
    b += f'<circle cx="212" cy="490" r="7" {S} stroke-width="1.5"/>\n'
    b += f'<circle cx="318" cy="490" r="7" {S} stroke-width="1.5"/>\n'
    # probes
    b += f'<path d="M352 480 q90 -10 122 -74" {S} stroke-width="2" stroke-opacity="0.75"/>\n'
    b += f'<path d="M352 496 q120 6 168 -40" {P} stroke-width="2" stroke-opacity="0.6"/>\n'
    # spanner
    b += f'<path d="M628 350 a26 26 0 1 0 -34 34 L500 476 l26 26 L652 380 a26 26 0 0 0 -24 -30 Z" {P} stroke-width="2.2"/>\n'
    return wrap(b, 46, 34)


# ------------------------------------------------------------------ accessories
def accessories():
    b = corners()
    # coiled cable
    b += (f'<path d="M150 200 q60 -46 120 0 t120 0 t120 0 t120 0" {P} stroke-width="2.4"/>\n')
    for i in range(9):
        x = 168 + i * 58
        b += f'<circle cx="{x}" cy="{212 if i%2 else 188}" r="6" {S} stroke-width="1.4" stroke-opacity="0.6"/>\n'
    # connectors row
    xs = [190, 350, 510]
    for i, x in enumerate(xs):
        b += f'<rect x="{x}" y="280" width="120" height="76" rx="8" {P} stroke-width="2.2"/>\n'
        b += f'<path d="M{x+120} 300 h26 v36 h-26" {S} stroke-width="2"/>\n'
        for k in range(4):
            b += f'<path d="M{x+22+k*24} 300 V336" {L} stroke-width="2"/>\n'
    # spools
    b += f'<circle cx="252" cy="450" r="60" {P} stroke-width="2.4"/>\n'
    b += f'<circle cx="252" cy="450" r="22" {S} stroke-width="2"/>\n'
    for r in (34, 44, 54):
        b += f'<circle cx="252" cy="450" r="{r}" {L} stroke-width="1.1"/>\n'
    b += f'<circle cx="470" cy="466" r="44" {P} stroke-width="2.2"/>\n'
    b += f'<circle cx="470" cy="466" r="16" {S} stroke-width="1.8"/>\n'
    b += f'<path d="M312 450 q80 -30 158 16" {S} stroke-width="1.8" stroke-dasharray="8 8"/>\n'
    # small parts tray
    b += f'<rect x="556" y="404" width="112" height="112" rx="8" {P} stroke-width="2"/>\n'
    b += f'<path d="M556 460 H668 M612 404 V516" {L} stroke-width="1.3"/>\n'
    for cx, cy in ((584, 432), (640, 432), (584, 488), (640, 488)):
        b += f'<circle cx="{cx}" cy="{cy}" r="9" {S} stroke-width="1.5"/>\n'
    return wrap(b, 52, 44)


# --------------------------------------------------------------------- project
def projects():
    b = corners()
    # blueprint sheet
    b += f'<rect x="150" y="150" width="300" height="220" rx="6" {P} stroke-width="2.4"/>\n'
    b += f'<path d="M150 336 H450 M366 336 V370" {L} stroke-width="1.4"/>\n'
    b += f'<path d="M182 186 H286 M182 208 H246" {S} stroke-width="1.8" stroke-opacity="0.75"/>\n'
    b += f'<rect x="182" y="236" width="112" height="76" rx="4" {P} stroke-width="1.6" stroke-opacity="0.7"/>\n'
    b += f'<path d="M182 274 H294 M238 236 V312" {L} stroke-width="1.2"/>\n'
    b += f'<path d="M318 246 h96 M318 246 v-8 m0 8 v8 M414 246 v-8 m0 8 v8" {S} stroke-width="1.4"/>\n'
    b += f'<path d="M318 280 H414 M318 302 H386" {L} stroke-width="1.3"/>\n'
    # arrow to crates
    b += f'<path d="M462 300 H540" {S} stroke-width="2" stroke-dasharray="8 8"/>\n'
    b += f'<path d="M528 292 L542 300 L528 308" {S} stroke-width="2"/>\n'
    # crates stack
    def crate(x, y, w, h):
        o = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" {P} stroke-width="2.2"/>\n'
        o += f'<path d="M{x} {y+h*0.34:.0f} H{x+w}" {L} stroke-width="1.3"/>\n'
        o += f'<path d="M{x+w*0.5:.0f} {y} V{y+h}" {L} stroke-width="1.2"/>\n'
        return o
    b += crate(556, 218, 104, 78)
    b += crate(556, 300, 104, 78)
    b += crate(556, 382, 104, 78)
    b += f'<rect x="586" y="332" width="44" height="16" rx="2" {S} stroke-width="1.6"/>\n'
    # pallet
    b += f'<path d="M540 466 H676 M540 466 v22 M676 466 v22 M540 488 H676 M580 466 v22 M636 466 v22" {L} stroke-width="1.6"/>\n'
    # checklist
    b += f'<path d="M182 402 h20 v20 h-20 Z M182 442 h20 v20 h-20 Z M182 482 h20 v20 h-20 Z" {P} stroke-width="1.8"/>\n'
    b += f'<path d="M186 412 l5 6 l10 -13 M186 452 l5 6 l10 -13" {S} stroke-width="2"/>\n'
    b += f'<path d="M222 412 H400 M222 452 H364 M222 492 H386" {L} stroke-width="1.5"/>\n'
    return wrap(b, 56, 36)


# ----------------------------------------------------------------- distribution
def distribution():
    b = corners()
    # racking
    for i in range(3):
        x = 150 + i * 178
        b += f'<path d="M{x} 178 V470 M{x+140} 178 V470" {P} stroke-width="2.2"/>\n'
        for k in range(4):
            y = 178 + k * 98
            b += f'<path d="M{x} {y} H{x+140}" {P} stroke-width="2"/>\n'
        # boxes on shelves
        for k, (bx, bw) in enumerate(((10, 52), (74, 56), (18, 44))):
            y = 178 + k * 98
            b += (f'<rect x="{x+bx}" y="{y+34}" width="{bw}" height="{60}" rx="3" '
                  f'{S} stroke-width="1.6" stroke-opacity="0.7"/>\n')
            b += f'<path d="M{x+bx} {y+56} H{x+bx+bw}" {L} stroke-width="1.2"/>\n'
    b += f'<path d="M130 470 H690" {P} stroke-width="2.4"/>\n'
    # route line beneath
    b += f'<path d="M130 512 H690" {L} stroke-width="1.6" stroke-dasharray="10 10"/>\n'
    for x in (196, 400, 604):
        b += f'<circle cx="{x}" cy="512" r="8" {S} stroke-width="2"/>\n'
        b += f'<circle cx="{x}" cy="512" r="2.6" fill="{SEC}" stroke="none"/>\n'
    return wrap(b, 50, 30)


# -------------------------------------------------------------------- logistics
def logistics():
    b = corners()
    # route across the frame, supplier -> customer, left to right
    b += (f'<path d="M120 420 H250 q40 0 60 -46 L360 262 q22 -46 68 -46 H520 q46 0 66 44 L636 400 q16 34 54 34" '
          f'{P} stroke-width="2.4"/>\n')
    stops = [(120, 420), (310, 350), (428, 216), (586, 288), (690, 434)]
    for i, (x, y) in enumerate(stops):
        col = SEC if i in (0, len(stops) - 1) else PRI
        b += f'<circle cx="{x}" cy="{y}" r="16" stroke="{col}" stroke-width="2.4"/>\n'
        b += f'<circle cx="{x}" cy="{y}" r="5" fill="{col}" stroke="none"/>\n'
        b += f'<path d="M{x} {y-16} V{y-34}" stroke="{col}" stroke-width="1.4" stroke-opacity="0.5"/>\n'
    # packet in transit
    b += f'<rect x="466" y="201" width="30" height="30" rx="4" {S} stroke-width="2.2" transform="rotate(-12 481 216)"/>\n'
    b += f'<path d="M481 201 v30 M466 216 h30" {S} stroke-width="1" stroke-opacity="0.45" transform="rotate(-12 481 216)"/>\n'
    # depot
    b += f'<path d="M150 500 h180 v-56 h-180 Z" {L} stroke-width="1.6"/>\n'
    b += f'<path d="M150 444 l90 -40 l90 40" {P} stroke-width="2"/>\n'
    b += f'<rect x="212" y="462" width="56" height="38" rx="3" {S} stroke-width="1.8"/>\n'
    # destination building
    b += f'<path d="M566 500 h140 v-96 h-140 Z" {L} stroke-width="1.6"/>\n'
    for i in range(3):
        for k in range(2):
            b += (f'<rect x="{586+k*54}" y="{420+i*26}" width="34" height="16" rx="2" '
                  f'{P} stroke-width="1.3" stroke-opacity="0.6"/>\n')
    b += f'<path d="M110 500 H710" {L} stroke-width="1.5"/>\n'
    return wrap(b, 50, 34)


FILES = {
    "elektronike.svg": electronics,
    "telekom.svg": telecom,
    "kompjutere-it.svg": computers,
    "networking.svg": networking,
    "industriale.svg": industrial,
    "teknike.svg": technical,
    "aksesore.svg": accessories,
    "projekte.svg": projects,
    "distribuim.svg": distribution,
    "logjistika.svg": logistics,
}

if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")
    os.makedirs(out, exist_ok=True)
    for name, fn in FILES.items():
        with open(os.path.join(out, name), "w", encoding="utf-8") as f:
            f.write(fn())
        print("wrote", name)
