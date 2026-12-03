#!/usr/bin/env python3
"""Trasforma una mappa HTML (1190 x 842 px, A4 orizzontale) in PDF da stampare e in immagine JPG per il sito.

Funziona su Windows, Linux e macOS con Playwright (Chromium). La prima volta:
    pip install playwright
    python -m playwright install chromium

Uso:
    python render_map.py <mappa.html> <uscita.pdf> [<uscita.jpg>] [--pagine N]

Con --pagine N la pagina HTML contiene N pagine una sotto l'altra (ognuna alta 842 px):
viene creato un PDF di N pagine e, se è indicato un .jpg, un'immagine per ogni pagina
(il nome finisce con -1.jpg, -2.jpg …).
"""
import argparse
import pathlib
import sys

W, H = 1191, 842  # A4 orizzontale in px CSS (1190.55 arrotondato)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html")
    ap.add_argument("pdf")
    ap.add_argument("jpg", nargs="?")
    ap.add_argument("--pagine", type=int, default=1)
    a = ap.parse_args()
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        sys.exit("Manca Playwright. Installa con:  pip install playwright  e poi  python -m playwright install chromium")

    src = pathlib.Path(a.html).resolve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": W, "height": H * a.pagine}, device_scale_factor=1.5)
        page.goto(src.as_uri())
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(800)  # tempo per i font e gli script che disegnano
        # 1190,55 px della mappa devono diventare 297 mm: a 96 dpi 297 mm sono 1122,5 px
        page.pdf(path=a.pdf, width="297mm", height="210mm", print_background=True, scale=1122.5 / 1190.55,
                 margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        if a.jpg:
            base = pathlib.Path(a.jpg)
            stem = base.stem[:-2] if base.stem.endswith("-1") else base.stem
            for i in range(a.pagine):
                out = base.with_name(f"{stem}-{i + 1}.jpg")
                out.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(out), type="jpeg", quality=88,
                                clip={"x": 0, "y": H * i, "width": W, "height": H})
                print(out)
        browser.close()
    print(a.pdf)


if __name__ == "__main__":
    main()
