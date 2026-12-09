"""Lager utskriftsmalene til YFF Vg1 – Smak på logistikk (PDF og Word).
Kjør fra rotmappen:  python3 _verktoy/yff-vg1-maler/lag_maler.py
Krever: pip install reportlab python-docx
Resultatet havner i yff/vg1/maler/. Alt innhold er egenprodusert og fiktivt."""
import os
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.graphics.barcode import code128, qr
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
from pypdf import PdfWriter, PdfReader
import docx
from docx.shared import Pt, Cm

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
pdfmetrics.registerFont(TTFont('DejaVu', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DejaVu-B', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
UT = 'yff/vg1/maler'
os.makedirs(UT, exist_ok=True)
W, H = A4
GUL = colors.HexColor('#f2b84b')
GRA = colors.HexColor('#666666')
LYS = colors.HexColor('#eeeeee')
FIRMA = 'Lager Øst AS'
SITE = 'tllfluenseren.no/yff/vg1'

# ---------- Vareregister (fiktivt) ----------
NAVN = [
    ('Brus 0,33 l boks (24-pk)', 8, False), ('Brus 1,5 l (6-pk)', 9, False), ('Mineralvann 0,5 l (24-pk)', 12, False),
    ('Juice 1 l (12-pk)', 12, False), ('Kaffe 500 g (12-pk)', 6, False), ('Teposer (20 esker)', 2, False),
    ('Knekkebrød (10-pk)', 4, False), ('Havregryn 1 kg (8-pk)', 8, False), ('Pasta 500 g (20-pk)', 10, False),
    ('Tomatsaus på glass (12-pk)', 7, True), ('Syltetøy på glass (12-pk)', 6, True), ('Hermetiske bønner (24-pk)', 10, False),
    ('Toalettpapir (8 ruller)', 2, False), ('Tørkerull (4 ruller)', 2, False), ('Oppvaskmiddel (12 fl.)', 7, False),
    ('Vaskepulver 3 kg (4-pk)', 12, False), ('Håndsåpe (12 fl.)', 5, False), ('Sjampo (12 fl.)', 5, False),
    ('Batterier AA (10-pk)', 3, False), ('LED-pærer (10-pk)', 2, True), ('Skruer (5 esker)', 10, False),
    ('Malerkoster (12 stk)', 3, False), ('Malertape (24 ruller)', 5, False), ('Arbeidshansker (12 par)', 3, False),
    ('Refleksvester (10 stk)', 3, False), ('Strekkfilm (6 ruller)', 14, False), ('Pakketeip (36 ruller)', 9, False),
    ('Kopipapir A4 (5 pakker)', 12, False), ('Permer (10 stk)', 6, False), ('Kulepenner (50 stk)', 1, False),
    ('Tallerkener, keramikk (12 stk)', 9, True), ('Drikkeglass (24 stk)', 7, True), ('Kjøkkenhåndklær (20 stk)', 3, False),
    ('Dyrefôr 3 kg (4-pk)', 12, False), ('Plantejord 20 l (2 sekker)', 14, False), ('Grillkull 5 kg (2 sekker)', 10, False),
]
VARER = []
i = 0
for r in 'ABC':
    for p in range(1, 7):
        for n in (1, 2):
            navn, kg, skjor = NAVN[i]
            if n == 2:
                kg = min(kg, 5)  # lette esker på nivå 2 (HMS)
            VARER.append(dict(nr=1001 + i, navn=navn, kg=kg, skjor=skjor, lok=f'{r}-0{p}-{n}'))
            i += 1
V = {v['nr']: v for v in VARER}

PLUKK = [
    (4711, [(1027, 2), (1003, 1), (1014, 3), (1031, 1), (1008, 2), (1020, 1)]),
    (4712, [(1012, 1), (1034, 2), (1001, 1), (1025, 3), (1017, 1), (1006, 2)]),
    (4713, [(1033, 3), (1009, 1), (1022, 2), (1004, 1), (1028, 1), (1015, 2)]),
]

FOLGE = {
    'A': dict(mottaker='Butikken Sentrum, Storgata 12', ordre='7001',
              kolli=[1003, 1009, 1012, 1018, 1021, 1026, 1031, 1001, 1015, 1028],
              avvik=['Kolli 10 (1028 Kopipapir) mangler: ikke legg den esken i leveransen. Følgeseddelen sier 10 kolli, det kommer 9.',
                     'Kolli 4 skal være 1018 Sjampo, men legg en eske merket 1019 Batterier: feil vare.',
                     'Kolli 7 (1031 Tallerkener, skjørt): klem inn ett hjørne og riv litt i teipen: synlig skade.']),
    'B': dict(mottaker='Kiosken på kaia, Havnegata 3', ordre='7002',
              kolli=[1002, 1005, 1010, 1013, 1016, 1019, 1024, 1027, 1030, 1035],
              avvik=['Legg med én ekstra eske (f.eks. 1007 Knekkebrød) som ikke står på følgeseddelen: overlevering, 11 kolli.',
                     'Kolli 2 (1005 Kaffe): spray vann på esken så den blir våt og myk: fuktskade.',
                     'Kolli 3 (1010 Tomatsaus, skjørt): åpne teipen og lukk den slurvete igjen: åpnet kolli, mulig svinn.']),
    'C': dict(mottaker='Byggmakker Vest, Industriveien 8', ordre='7003',
              kolli=[1036, 1004, 1023, 1011, 1029, 1032, 1022, 1008, 1021, 1034],
              avvik=['Kolli 5 (1029 Permer) mangler: legg ikke med esken.',
                     'Kolli 9 skal være 1021 Skruer, men legg en eske merket 1012 Hermetiske bønner: sifrene er byttet om.',
                     'Kolli 1 (1036 Grillkull): bulk et hjørne og skriv «KNUST?» med blyant på esken: skade.']),
}


def topptekst(c, tittel, under='', side=None):
    c.setFillColor(GUL); c.rect(0, H - 14 * mm, W, 14 * mm, stroke=0, fill=1)
    c.setFillColor(colors.black); c.setFont('DejaVu-B', 14)
    c.drawString(15 * mm, H - 9.5 * mm, tittel)
    c.setFont('DejaVu', 9); c.drawRightString(W - 15 * mm, H - 9.5 * mm, 'YFF Vg1 · Smak på logistikk')
    if under:
        c.setFont('DejaVu', 10); c.setFillColor(GRA); c.drawString(15 * mm, H - 21 * mm, under); c.setFillColor(colors.black)
    c.setFont('DejaVu', 7.5); c.setFillColor(GRA)
    c.drawString(15 * mm, 8 * mm, f'{SITE} · Fritt til bruk i undervisning · Fiktive varer og firma')
    c.setFillColor(colors.black)


def tabell(c, x, y, kol, rader, h=8 * mm, font=10, hode=True):
    """kol = [(tekst, bredde)], rader = lister med tekst. Returnerer ny y."""
    tot = sum(b for _, b in kol)
    if hode:
        c.setFillColor(LYS); c.rect(x, y - h, tot, h, stroke=1, fill=1); c.setFillColor(colors.black)
        c.setFont('DejaVu-B', font - 1); xx = x
        for t, b in kol:
            c.drawString(xx + 2 * mm, y - h + 2.7 * mm, t); xx += b
        y -= h
    c.setFont('DejaVu', font)
    for r in rader:
        c.rect(x, y - h, tot, h); xx = x
        for (t, b), v in zip(kol, r):
            c.line(xx, y, xx, y - h)
            c.drawString(xx + 2 * mm, y - h + 2.7 * mm, str(v)); xx += b
        y -= h
    return y


def boks(c, x, y, w, h, r=4 * mm, dash=False):
    if dash:
        c.setDash(3, 3)
    c.roundRect(x, y, w, h, r)
    c.setDash()


filer = []


def ny(navn):
    sti = f'{UT}/{navn}.pdf'; filer.append(sti)
    c = canvas.Canvas(sti, pagesize=A4); c.setTitle(navn.replace('-', ' ').capitalize()); c.setAuthor('TLLfluenseren.no')
    return c


# ---------- 1 Vareregister ----------
c = ny('vareregister')
topptekst(c, 'Vareregister og lagerkart', 'Alle 36 varer med varenummer, lokasjon og anbefalt vekt på treningsesken. Nivå 2 har lette esker.')
kol = [('Varenr.', 22 * mm), ('Vare', 78 * mm), ('Lokasjon', 26 * mm), ('Vekt ca.', 22 * mm), ('Skjørt', 18 * mm)]
y = tabell(c, 15 * mm, H - 28 * mm, kol, [[v['nr'], v['navn'], v['lok'], f"{v['kg']} kg", 'Ja' if v['skjor'] else ''] for v in VARER], h=6.6 * mm, font=9)
c.setFont('DejaVu', 9); c.drawString(15 * mm, y - 6 * mm, 'Lokasjon = reol-plass-nivå. B-04-2 betyr reol B, plass 04, nivå 2. Fyll eskene med sand, bøker eller vannflasker til omtrent riktig vekt.')
c.showPage(); c.save()

# ---------- 2 Vareetiketter ----------
c = ny('vareetiketter')
lw, lh = 90 * mm, 62 * mm
for idx, v in enumerate(VARER):
    pos = idx % 8
    if pos == 0:
        if idx:
            c.showPage()
        topptekst(c, 'Vareetiketter', 'Klipp ut og tape én etikett på hver eske. Strekkoden og QR-koden kan leses med mobilen.')
    col, row = pos % 2, pos // 2
    x = 15 * mm + col * (lw + 0 * mm); y = H - 30 * mm - (row + 1) * lh
    boks(c, x + 1 * mm, y + 1 * mm, lw - 2 * mm, lh - 2 * mm, dash=True)
    c.setFont('DejaVu-B', 34); c.drawString(x + 6 * mm, y + lh - 16 * mm, str(v['nr']))
    c.setFont('DejaVu', 10.5); c.drawString(x + 6 * mm, y + lh - 23 * mm, v['navn'])
    c.setFont('DejaVu', 9); c.setFillColor(GRA)
    c.drawString(x + 6 * mm, y + lh - 29 * mm, f"Lokasjon {v['lok']} · ca. {v['kg']} kg · {FIRMA}"); c.setFillColor(colors.black)
    if v['skjor']:
        c.setFillColor(colors.black); c.roundRect(x + 56 * mm, y + lh - 16 * mm, 28 * mm, 9 * mm, 2 * mm, fill=1)
        c.setFillColor(colors.white); c.setFont('DejaVu-B', 11); c.drawCentredString(x + 70 * mm, y + lh - 13 * mm, 'SKJØRT'); c.setFillColor(colors.black)
    bc = code128.Code128(str(v['nr']), barHeight=14 * mm, barWidth=0.42 * mm)
    bc.drawOn(c, x + 2 * mm, y + 7 * mm)
    q = qr.QrCodeWidget(f"{v['nr']};{v['navn']};{v['lok']}"); b = q.getBounds(); s = 24 * mm
    d = Drawing(s, s, transform=[s / (b[2] - b[0]), 0, 0, s / (b[3] - b[1]), 0, 0]); d.add(q)
    renderPDF.draw(d, c, x + lw - s - 5 * mm, y + 4 * mm)
c.showPage(); c.save()

# ---------- 3 Følgesedler (elev) og fasit (lærer) ----------
c = ny('folgesedler')
for k, f in FOLGE.items():
    topptekst(c, f'Følgeseddel · Leveranse {k}', 'Kontroller hvert kolli. Kryss av OK, eller skriv avviket. Meld avvik før sjåføren kjører.')
    c.setFont('DejaVu', 11)
    c.drawString(15 * mm, H - 32 * mm, f'Avsender: {FIRMA}, Lagerveien 1')
    c.drawString(15 * mm, H - 38 * mm, f"Mottaker: {f['mottaker']}")
    c.drawString(15 * mm, H - 44 * mm, f"Ordrenr.: {f['ordre']}    Dato: ______________    Transportør: Fjordfrakt AS")
    c.setFont('DejaVu-B', 11); c.drawString(15 * mm, H - 52 * mm, f"Antall kolli: {len(f['kolli'])}    Totalvekt: ca. {sum(V[n]['kg'] for n in f['kolli'])} kg")
    kol = [('Kolli', 14 * mm), ('Varenr.', 20 * mm), ('Beskrivelse', 70 * mm), ('Vekt', 16 * mm), ('OK', 12 * mm), ('Avvik', 48 * mm)]
    y = tabell(c, 15 * mm, H - 58 * mm, kol, [[j + 1, n, V[n]['navn'], f"{V[n]['kg']} kg", '☐', ''] for j, n in enumerate(f['kolli'])], h=10 * mm)
    c.setFont('DejaVu', 11)
    c.drawString(15 * mm, y - 12 * mm, 'Avvik meldt til sjåfør:  ☐ Ja   ☐ Nei      Antall avvik: ______')
    c.drawString(15 * mm, y - 24 * mm, 'Mottatt og kvittert av: ______________________     Sjåfør: ______________________')
    c.setFont('DejaVu', 9); c.setFillColor(GRA)
    c.drawString(15 * mm, y - 34 * mm, 'Tips: Når du kvitterer uten å melde avvik, er det vanskelig å reklamere etterpå.'); c.setFillColor(colors.black)
    c.showPage()
# blank
topptekst(c, 'Følgeseddel · tom mal', 'Lag din egen leveranse.')
c.setFont('DejaVu', 11)
for j, t in enumerate(['Avsender:', 'Mottaker:', 'Ordrenr.:                         Dato:                         Transportør:']):
    c.drawString(15 * mm, H - (32 + 6 * j) * mm, t)
kol = [('Kolli', 14 * mm), ('Varenr.', 20 * mm), ('Beskrivelse', 70 * mm), ('Vekt', 16 * mm), ('OK', 12 * mm), ('Avvik', 48 * mm)]
y = tabell(c, 15 * mm, H - 56 * mm, kol, [[j + 1, '', '', '', '☐', ''] for j in range(15)], h=10 * mm)
c.drawString(15 * mm, y - 12 * mm, 'Avvik meldt til sjåfør:  ☐ Ja   ☐ Nei      Mottatt og kvittert av: ______________________')
c.showPage(); c.save()

c = ny('folgesedler-laererens-fasit')
topptekst(c, 'Følgesedler · lærerens fasit', 'Skal ikke deles ut. Slik bygger du hver leveranse med tre avvik.')
y = H - 32 * mm
for k, f in FOLGE.items():
    c.setFont('DejaVu-B', 13); c.drawString(15 * mm, y, f"Leveranse {k} · ordre {f['ordre']} · {f['mottaker']}"); y -= 7 * mm
    c.setFont('DejaVu', 10)
    c.drawString(15 * mm, y, 'Kolli på seddelen: ' + ', '.join(f"{j + 1}:{n}" for j, n in enumerate(f['kolli']))); y -= 7 * mm
    for a in f['avvik']:
        ord_ = a.split(' '); linje = '• '
        for o in ord_:
            if c.stringWidth(linje + o, 'DejaVu', 10) > 175 * mm:
                c.drawString(18 * mm, y, linje); y -= 5.5 * mm; linje = '  '
            linje += o + ' '
        c.drawString(18 * mm, y, linje); y -= 7 * mm
    y -= 6 * mm
c.setFont('DejaVu-B', 11); c.drawString(15 * mm, y, 'Slik gjør du det'); y -= 7 * mm
c.setFont('DejaVu', 10)
for t in ['1. Skriv ut vareetikettene og tape dem på eskene.', '2. Sett sammen leveransen etter listen over, og lag avvikene.',
          '3. Del ut følgeseddelen og avviksskjemaet. Du spiller sjåføren som har dårlig tid.',
          '4. Etterpå: gå gjennom avvikene og snakk om hvem som betaler når avvik ikke meldes.']:
    c.drawString(18 * mm, y, t); y -= 6 * mm
c.showPage(); c.save()

# ---------- 4 Avviksskjema ----------
c = ny('avviksskjema')
for halv in (0, 1):
    yo = H if halv == 0 else H / 2 + 6 * mm
    if halv == 0:
        topptekst(c, 'Avviksskjema · varemottak', 'To skjema per ark. Ett per leveranse.')
    y0 = yo - 30 * mm
    if halv == 1:
        c.setFont('DejaVu-B', 13); c.drawString(15 * mm, y0 + 9 * mm, 'Avviksskjema · varemottak')
    c.setFont('DejaVu', 10.5)
    c.drawString(15 * mm, y0, 'Ordrenr.: __________   Dato: __________   Kontrollert av: ________________________')
    kol = [('Kolli', 16 * mm), ('Varenr.', 22 * mm), ('Type avvik', 46 * mm), ('Beskrivelse', 62 * mm), ('Bilde nr.', 34 * mm)]
    y = tabell(c, 15 * mm, y0 - 5 * mm, kol, [['', '', '☐ Mangler ☐ Skade ☐ Feil', '', ''] for _ in range(5)], h=11 * mm, font=9)
    c.drawString(15 * mm, y - 8 * mm, 'Meldt til sjåfør kl. ______   Signatur sjåfør: ________________   Signatur mottaker: ________________')
    if halv == 0:
        c.setDash(4, 4); c.line(10 * mm, H / 2 + 12 * mm, W - 10 * mm, H / 2 + 12 * mm); c.setDash()
c.showPage(); c.save()

# ---------- 5 Lokasjonsskilt ----------
c = ny('lokasjonsskilt')
sw, sh = 90 * mm, 80 * mm
for idx, v in enumerate(VARER):
    pos = idx % 6
    if pos == 0:
        if idx:
            c.showPage()
        topptekst(c, 'Lokasjonsskilt', 'Klipp ut og tape på gulvet eller hylla. Seks skilt per ark.')
    col, row = pos % 2, pos // 2
    x = 15 * mm + col * sw; y = H - 25 * mm - (row + 1) * sh
    boks(c, x + 1 * mm, y + 1 * mm, sw - 2 * mm, sh - 2 * mm, dash=True)
    r, p, n = v['lok'].split('-')
    c.setFont('DejaVu-B', 44); c.drawCentredString(x + sw / 2, y + sh - 34 * mm, v['lok'])
    c.setFont('DejaVu', 13); c.drawCentredString(x + sw / 2, y + sh - 46 * mm, f'Reol {r} · Plass {p} · Nivå {n}')
    c.setFillColor(GUL if n == '1' else LYS); c.rect(x + 8 * mm, y + 10 * mm, sw - 16 * mm, 12 * mm, fill=1, stroke=0); c.setFillColor(colors.black)
    c.setFont('DejaVu-B', 12); c.drawCentredString(x + sw / 2, y + 14 * mm, 'NIVÅ 1 · GULV' if n == '1' else 'NIVÅ 2 · OPPÅ')
c.showPage(); c.save()

# ---------- 6 Plukklister ----------
c = ny('plukklister')
for ordre, linjer in PLUKK + [(None, None)]:
    topptekst(c, f'Plukkliste · ordre {ordre}' if ordre else 'Plukkliste · tom mal', 'Kryss av når varen ligger i plukkassen. Skriv tid og feil nederst.')
    c.setFont('DejaVu', 11); c.drawString(15 * mm, H - 32 * mm, 'Kunde: Nettbutikken Vestlandshandel' if ordre else 'Kunde: ______________________')
    c.drawString(15 * mm, H - 38 * mm, 'Plukker: ______________________   Kontrollør: ______________________')
    kol = [('Linje', 14 * mm), ('Lokasjon', 28 * mm), ('Varenr.', 22 * mm), ('Vare', 70 * mm), ('Antall', 18 * mm), ('Plukket', 28 * mm)]
    rader = [[j + 1, V[n]['lok'], n, V[n]['navn'], a, '☐'] for j, (n, a) in enumerate(linjer)] if linjer else [[j + 1, '', '', '', '', '☐'] for j in range(10)]
    y = tabell(c, 15 * mm, H - 46 * mm, kol, rader, h=12 * mm, font=11)
    c.setFont('DejaVu-B', 12)
    c.drawString(15 * mm, y - 14 * mm, 'Runde 1 tid: ________   Feil: ____   Straff (30 s per feil): ________   Sum: ________')
    c.drawString(15 * mm, y - 26 * mm, 'Runde 2 tid: ________   Feil: ____   Straff (30 s per feil): ________   Sum: ________')
    c.setFont('DejaVu', 10); c.drawString(15 * mm, y - 38 * mm, 'Tips til runde 2: Sorter linjene etter lokasjon (A før B før C, lavt plassnummer først) før du går.')
    c.showPage()
c.save()

# ---------- 7 Håndteringssymboler ----------
c = ny('handteringssymboler')
topptekst(c, 'Håndteringssymboler', 'Klipp ut og tape på esken. Tre symboler, to sett per ark.')


def pil_opp(c, x, y, s):
    for dx in (-0.18, 0.18):
        cx = x + s / 2 + dx * s
        c.setLineWidth(s * 0.06); c.line(cx, y + s * 0.2, cx, y + s * 0.7)
        p = c.beginPath(); p.moveTo(cx - s * 0.12, y + s * 0.62); p.lineTo(cx, y + s * 0.85); p.lineTo(cx + s * 0.12, y + s * 0.62); p.close(); c.drawPath(p, fill=1, stroke=0)
    c.setLineWidth(s * 0.05); c.line(x + s * 0.2, y + s * 0.12, x + s * 0.8, y + s * 0.12); c.setLineWidth(1)


def glass(c, x, y, s):
    c.setLineWidth(s * 0.045)
    p = c.beginPath(); p.moveTo(x + s * 0.3, y + s * 0.85); p.lineTo(x + s * 0.7, y + s * 0.85)
    p.curveTo(x + s * 0.72, y + s * 0.6, x + s * 0.6, y + s * 0.5, x + s * 0.5, y + s * 0.5)
    p.curveTo(x + s * 0.4, y + s * 0.5, x + s * 0.28, y + s * 0.6, x + s * 0.3, y + s * 0.85); c.drawPath(p)
    c.line(x + s * 0.5, y + s * 0.5, x + s * 0.5, y + s * 0.2); c.line(x + s * 0.35, y + s * 0.2, x + s * 0.65, y + s * 0.2)
    c.setLineWidth(s * 0.03); c.line(x + s * 0.48, y + s * 0.85, x + s * 0.55, y + s * 0.7); c.line(x + s * 0.55, y + s * 0.7, x + s * 0.5, y + s * 0.62)
    c.setLineWidth(1)


def paraply(c, x, y, s):
    c.setLineWidth(s * 0.045)
    p = c.beginPath(); p.moveTo(x + s * 0.15, y + s * 0.55); p.curveTo(x + s * 0.2, y + s * 0.9, x + s * 0.8, y + s * 0.9, x + s * 0.85, y + s * 0.55); p.close(); c.drawPath(p, fill=1)
    c.line(x + s * 0.5, y + s * 0.55, x + s * 0.5, y + s * 0.2)
    p = c.beginPath(); p.arc(x + s * 0.42, y + s * 0.12, x + s * 0.58, y + s * 0.28, 180, 180); c.drawPath(p)
    for dx in (0.12, 0.3, 0.7, 0.88):
        c.line(x + s * dx, y + s * 0.98, x + s * (dx - 0.04), y + s * 0.92)
    c.setLineWidth(1)


sym = [(pil_opp, 'DENNE SIDEN OPP'), (glass, 'SKJØRT – HÅNDTERES VARSOMT'), (paraply, 'HOLDES TØRT')]
for sett in range(2):
    for j, (f, t) in enumerate(sym):
        x = 15 * mm + j * 60 * mm; y = H - 30 * mm - (sett + 1) * 105 * mm
        boks(c, x, y, 56 * mm, 100 * mm, dash=True)
        f(c, x + 8 * mm, y + 40 * mm, 40 * mm)
        c.setFont('DejaVu-B', 9.5); c.drawCentredString(x + 28 * mm, y + 22 * mm, t.split(' – ')[0])
        if ' – ' in t:
            c.setFont('DejaVu', 9); c.drawCentredString(x + 28 * mm, y + 16 * mm, t.split(' – ')[1])
c.showPage(); c.save()

# ---------- 8 Pallekort ----------
c = ny('pallekort')
for halv in (0, 1):
    if halv == 0:
        topptekst(c, 'Pallekort', 'To kort per ark. Fest på pallen etter at den er viklet.')
    y0 = H - 30 * mm if halv == 0 else H / 2 - 4 * mm
    boks(c, 15 * mm, y0 - 120 * mm, W - 30 * mm, 118 * mm)
    c.setFont('DejaVu-B', 22); c.drawString(22 * mm, y0 - 14 * mm, 'PALLEKORT')
    c.setFont('DejaVu', 12)
    felt = ['Pallnr.:', 'Mottaker:', 'Antall kolli:', 'Totalvekt (kg):', 'Høyde inkl. pall (cm):', 'Bygget av:', 'Kontrollert av:']
    for j, t in enumerate(felt):
        yy = y0 - (28 + j * 12) * mm
        c.drawString(22 * mm, yy, t); c.line(75 * mm, yy - 1 * mm, W - 25 * mm, yy - 1 * mm)
    c.setFont('DejaVu', 10)
    c.drawString(22 * mm, y0 - 114 * mm, '☐ Tyngst nederst   ☐ Ikke overheng   ☐ Kryssstablet   ☐ Strekkfilm   ☐ Står etter vippetest')
c.showPage(); c.save()

# ---------- 9 Lasteplan ----------
c = canvas.Canvas(f'{UT}/lasteplan.pdf', pagesize=landscape(A4)); filer.append(f'{UT}/lasteplan.pdf')
LW, LH = landscape(A4)
c.setFillColor(GUL); c.rect(0, LH - 14 * mm, LW, 14 * mm, stroke=0, fill=1); c.setFillColor(colors.black)
c.setFont('DejaVu-B', 14); c.drawString(15 * mm, LH - 9.5 * mm, 'Lasteplan · lasterom 2,4 × 7 m (målestokk 1:35)')
c.setFont('DejaVu', 10); c.drawString(15 * mm, LH - 21 * mm, 'Klipp ut pallene nederst og flytt dem rundt. Tegn piler for spennbånd. Fronten er til venstre.')
sk = 1000 / 35 * mm / 1000  # mm på papir per mm i virkeligheten
x0, y0 = 30 * mm, LH - 30 * mm - 2400 * sk
c.setLineWidth(2); c.rect(x0, y0, 7000 * sk, 2400 * sk); c.setLineWidth(1)
c.setFillColor(LYS); c.rect(x0 - 12 * mm, y0, 12 * mm, 2400 * sk, fill=1); c.setFillColor(colors.black)
c.saveState(); c.translate(x0 - 5 * mm, y0 + 1200 * sk); c.rotate(90); c.setFont('DejaVu-B', 10); c.drawCentredString(0, 0, 'FRONT'); c.restoreState()
c.setDash(1, 3)
for m in range(1, 7):
    c.line(x0 + m * 1000 * sk, y0, x0 + m * 1000 * sk, y0 + 2400 * sk)
c.setDash()
c.setFont('DejaVu', 8)
for m in range(0, 8):
    c.drawCentredString(x0 + m * 1000 * sk, y0 - 4 * mm, f'{m} m')
c.setFont('DejaVu-B', 10); c.drawString(15 * mm, y0 - 14 * mm, 'Paller å klippe ut (EUR-pall 1200 × 800 mm):')
for j in range(12):
    px = 15 * mm + (j % 6) * (1200 * sk + 6 * mm); py = y0 - 18 * mm - (j // 6 + 1) * (800 * sk + 4 * mm)
    boks(c, px, py, 1200 * sk, 800 * sk, r=1 * mm, dash=True)
    c.setFont('DejaVu', 9); c.drawCentredString(px + 600 * sk, py + 400 * sk - 1 * mm, f'Pall {j + 1}')
    c.drawCentredString(px + 600 * sk, py + 4 * mm, '____ kg')
c.setFont('DejaVu', 7.5); c.setFillColor(GRA); c.drawString(15 * mm, 8 * mm, f'{SITE} · Fritt til bruk i undervisning'); c.setFillColor(colors.black)
c.showPage(); c.save()

# ---------- 10 Situasjonskort M6 ----------
c = ny('situasjonskort-kunden-ringer')
topptekst(c, 'Situasjonskort · Kunden ringer', 'Klipp ut. Elev A er kunde og leser kortet, elev B er kundebehandler.')
kort = [
    ('Forsinket', 'Pakken skulle kommet i går. Du skal åpne butikken lørdag og trenger varene før fredag kl. 12. Du er stresset og litt sint.'),
    ('Skadet', 'Du har fått en eske der hjørnet er knust. Tre av tolv glass er knust, og det renner tomatsaus. Du vil ha nye varer, ikke penger tilbake.'),
    ('Feil vare', 'Du bestilte 20 kasser brus, men fikk 20 kasser mineralvann. Du har bursdagsfest for 60 barn i morgen.'),
    ('Regneoppgave', 'Du ligger 210 km unna. Bilen holder 70 km/t i snitt. Lasting tar 45 min, ferjer og venting 1 time til sammen. Bilen går kl. 07.00. Når er varene fremme?'),
    ('Mangler', 'Følgeseddelen sier 10 kolli, men du fikk 9. Du har allerede kvittert. Hva gjør dere nå?'),
    ('Ekstra', 'Du fikk en eske som du ikke har bestilt. Du lurer på om du kan beholde den, eller om noen henter den.'),
]
for j, (t, tekst) in enumerate(kort):
    col, row = j % 2, j // 2
    x = 15 * mm + col * 90 * mm; y = H - 30 * mm - (row + 1) * 82 * mm
    boks(c, x + 1 * mm, y + 1 * mm, 88 * mm, 80 * mm, dash=True)
    c.setFillColor(GUL); c.roundRect(x + 6 * mm, y + 62 * mm, 40 * mm, 10 * mm, 2 * mm, fill=1, stroke=0); c.setFillColor(colors.black)
    c.setFont('DejaVu-B', 12); c.drawString(x + 9 * mm, y + 65 * mm, t.upper())
    c.setFont('DejaVu', 11); yy = y + 54 * mm; linje = ''
    for o in tekst.split(' '):
        if c.stringWidth(linje + o, 'DejaVu', 11) > 76 * mm:
            c.drawString(x + 6 * mm, yy, linje); yy -= 5.6 * mm; linje = ''
        linje += o + ' '
    c.drawString(x + 6 * mm, yy, linje)
c.showPage(); c.save()

# ---------- 11 Brusspillet ----------
c = ny('brusspillet-kundekort')
topptekst(c, 'Brusspillet · kundekort (hemmelige)', 'Klipp ut, legg i bunke med uke 1 øverst. Butikken snur ett kort hver uke.')
for u in range(1, 21):
    j = u - 1; col, row = j % 4, j // 4
    x = 15 * mm + col * 45 * mm; y = H - 30 * mm - (row + 1) * 50 * mm
    boks(c, x + 1 * mm, y + 1 * mm, 43 * mm, 48 * mm, dash=True)
    c.setFont('DejaVu', 10); c.drawCentredString(x + 22.5 * mm, y + 38 * mm, f'Uke {u}')
    c.setFont('DejaVu-B', 30); c.drawCentredString(x + 22.5 * mm, y + 20 * mm, str(4 if u <= 4 else 8))
    c.setFont('DejaVu', 9); c.drawCentredString(x + 22.5 * mm, y + 10 * mm, 'kasser')
c.showPage(); c.save()

c = ny('brusspillet-spilleark')
for ledd in ['Butikken', 'Grossisten', 'Distributøren', 'Brusfabrikken']:
    topptekst(c, f'Brusspillet · spilleark · {ledd}', 'Start: 12 kasser på lager og 4 kasser i hver av de to «på vei»-rutene. Lager 1 kr/kasse/uke, restordre 2 kr.')
    kol = [('Uke', 12 * mm), ('Varer inn', 22 * mm), ('Bestilling inn', 26 * mm), ('Sendt', 18 * mm), ('Lager', 18 * mm), ('Restordre', 22 * mm), ('Min bestilling', 26 * mm), ('Kostnad', 36 * mm)]
    y = tabell(c, 15 * mm, H - 28 * mm, kol, [[u, '', '', '', '', '', '', ''] for u in range(1, 21)], h=10.5 * mm)
    c.setFont('DejaVu-B', 11); c.drawString(15 * mm, y - 10 * mm, 'Sum kostnad: ____________ kr')
    c.showPage()
c.save()

c = ny('brusspillet-bestillingslapper')
topptekst(c, 'Brusspillet · bestillingslapper', 'Klipp ut. Skriv bestillingen og send den med forsiden ned til leddet over.')
for j in range(40):
    col, row = j % 4, j // 4
    x = 15 * mm + col * 45 * mm; y = H - 28 * mm - (row + 1) * 25 * mm
    boks(c, x + 1 * mm, y + 1 * mm, 43 * mm, 23 * mm, r=2 * mm, dash=True)
    c.setFont('DejaVu', 9); c.drawString(x + 4 * mm, y + 17 * mm, 'Fra: ____________  Uke: ___')
    c.setFont('DejaVu-B', 10); c.drawString(x + 4 * mm, y + 7 * mm, 'Bestilling: ______ kasser')
c.showPage(); c.save()

# ---------- Samlet PDF ----------
ut = PdfWriter()
for f in filer:
    if 'fasit' in f:
        continue
    for p in PdfReader(f).pages:
        ut.add_page(p)
with open(f'{UT}/alle-elevark.pdf', 'wb') as fh:
    ut.write(fh)

# ---------- Word-maler (redigerbare) ----------
def word(navn, tittel, intro, kol, rader, etter=()):
    d = docx.Document()
    for s in d.sections:
        s.left_margin = s.right_margin = Cm(1.8); s.top_margin = s.bottom_margin = Cm(1.5)
    d.styles['Normal'].font.name = 'Calibri'; d.styles['Normal'].font.size = Pt(11)
    d.add_heading(tittel, 1)
    for t in intro:
        d.add_paragraph(t)
    t = d.add_table(rows=1, cols=len(kol)); t.style = 'Table Grid'
    for c_, h in zip(t.rows[0].cells, kol):
        c_.text = h; c_.paragraphs[0].runs[0].bold = True
    for r in rader:
        cs = t.add_row().cells
        for c_, v in zip(cs, r):
            c_.text = str(v)
    for e in etter:
        d.add_paragraph(e)
    d.add_paragraph(f'{SITE} · Fritt til bruk i undervisning').runs[0].font.size = Pt(8)
    d.save(f'{UT}/{navn}.docx')


word('folgeseddel-mal', 'Følgeseddel', ['Avsender: ', 'Mottaker: ', 'Ordrenr.:            Dato:            Transportør: '],
     ['Kolli', 'Varenr.', 'Beskrivelse', 'Vekt', 'OK', 'Avvik'], [[j + 1, '', '', '', '☐', ''] for j in range(12)],
     ['Avvik meldt til sjåfør: ☐ Ja ☐ Nei', 'Mottatt og kvittert av: ______________________   Sjåfør: ______________________'])
word('avviksskjema-mal', 'Avviksskjema · varemottak', ['Ordrenr.:            Dato:            Kontrollert av: '],
     ['Kolli', 'Varenr.', 'Type avvik', 'Beskrivelse', 'Bilde nr.'], [['', '', '☐ Mangler ☐ Skade ☐ Feil', '', ''] for _ in range(8)],
     ['Meldt til sjåfør kl. ______   Signatur sjåfør: ______________   Signatur mottaker: ______________'])
word('plukkliste-mal', 'Plukkliste', ['Ordrenr.:            Kunde: ', 'Plukker:                         Kontrollør: '],
     ['Linje', 'Lokasjon', 'Varenr.', 'Vare', 'Antall', 'Plukket'], [[j + 1, '', '', '', '', '☐'] for j in range(12)],
     ['Tid: ________   Feil: ____   Straff (30 s per feil): ________   Sum: ________'])
word('pallekort-mal', 'Pallekort', [], ['Felt', 'Verdi'],
     [[t, ''] for t in ['Pallnr.', 'Mottaker', 'Antall kolli', 'Totalvekt (kg)', 'Høyde inkl. pall (cm)', 'Bygget av', 'Kontrollert av']],
     ['☐ Tyngst nederst  ☐ Ikke overheng  ☐ Kryssstablet  ☐ Strekkfilm  ☐ Står etter vippetest'])
word('vareregister', 'Vareregister · Lager Øst AS (fiktivt)', ['Rediger gjerne varene så de passer det dere har på skolen.'],
     ['Varenr.', 'Vare', 'Lokasjon', 'Vekt ca.', 'Skjørt'], [[v['nr'], v['navn'], v['lok'], f"{v['kg']} kg", 'Ja' if v['skjor'] else ''] for v in VARER])
print('Ferdig:', len(filer), 'PDF + samlet + 5 Word')
