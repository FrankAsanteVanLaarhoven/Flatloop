#!/usr/bin/env python3
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CHROME = os.environ.get(
    "CHROMIUM_PATH", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
)

# Signature Flatloop Interlocking Spatial Loop Emblem
# 100% culturally & religiously neutral, zero crosses, zero green, true clipPath over-under weave
ICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070b1a"/>
      <stop offset="50%" stop-color="#171f52"/>
      <stop offset="100%" stop-color="#3b32b3"/>
    </linearGradient>
    <radialGradient id="aura" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.54"/>
      <stop offset="55%" stop-color="#312e81" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#070b1a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="whiteLoop" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
    <linearGradient id="accentLoop" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c4b5fd"/>
    </linearGradient>
    <filter id="drop" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#020617" flood-opacity="0.48"/>
    </filter>
    <filter id="weaveShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#020617" flood-opacity="0.42"/>
    </filter>
    <!-- Clean clip path covering only the lower half of the rotated coordinate space -->
    <clipPath id="lowerWeave">
      <rect x="400" y="512" width="440" height="280"/>
    </clipPath>
    <clipPath id="upperWeave">
      <rect x="200" y="240" width="440" height="272"/>
    </clipPath>
  </defs>

  <!-- Deep midnight obsidian-cobalt backdrop -->
  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#aura)"/>

  <!-- Precision architectural HUD rings -->
  <circle cx="512" cy="512" r="408" fill="none" stroke="#a5b4fc" stroke-opacity="0.14" stroke-width="4"/>
  <circle cx="512" cy="512" r="360" fill="none" stroke="#93c5fd" stroke-opacity="0.11" stroke-width="3" stroke-dasharray="14 20"/>

  <!-- Bespoke Flatloop Interlocking Architectural-Hex + Loop Monogram -->
  <g transform="rotate(-26 512 512)" filter="url(#drop)">
    <!-- 1. Right/Upper-Right Smooth Continuous Loop (Sky-Cobalt-Violet gradient) -->
    <rect x="448" y="346" width="346" height="332" rx="152"
          fill="none" stroke="url(#accentLoop)" stroke-width="76"/>

    <!-- 2. Left/Lower-Left Chamfered Studio-Keystone Loop (Pure White — passes OVER top) -->
    <rect x="230" y="346" width="346" height="332" rx="92"
          fill="none" stroke="url(#whiteLoop)" stroke-width="76"/>

    <!-- 3. Clean clipped lower-half re-draw of Accent Loop passing OVER White Loop -->
    <g clip-path="url(#lowerWeave)" filter="url(#weaveShadow)">
      <rect x="448" y="346" width="346" height="332" rx="152"
            fill="none" stroke="url(#accentLoop)" stroke-width="76"/>
    </g>

    <!-- 4. Clean clipped upper-half highlight of White Loop passing OVER Accent Loop -->
    <g clip-path="url(#upperWeave)" filter="url(#weaveShadow)">
      <rect x="230" y="346" width="346" height="332" rx="92"
            fill="none" stroke="url(#whiteLoop)" stroke-width="76"/>
    </g>
  </g>
</svg>"""

SPLASH_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <radialGradient id="sg" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#171f52"/>
      <stop offset="100%" stop-color="#070b1a"/>
    </radialGradient>
    <linearGradient id="sWhite" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
    <linearGradient id="sAccent" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c4b5fd"/>
    </linearGradient>
    <clipPath id="sLower"><rect x="400" y="512" width="440" height="280"/></clipPath>
    <clipPath id="sUpper"><rect x="200" y="240" width="440" height="272"/></clipPath>
  </defs>
  <rect width="1024" height="1024" fill="url(#sg)"/>
  <g transform="translate(362,362) scale(0.293)">
    <rect width="1024" height="1024" rx="236" fill="#2e2a8f"/>
    <g transform="rotate(-26 512 512)">
      <rect x="448" y="346" width="346" height="332" rx="152" fill="none" stroke="url(#sAccent)" stroke-width="82"/>
      <rect x="230" y="346" width="346" height="332" rx="92" fill="none" stroke="url(#sWhite)" stroke-width="82"/>
      <g clip-path="url(#sLower)">
        <rect x="448" y="346" width="346" height="332" rx="152" fill="none" stroke="url(#sAccent)" stroke-width="82"/>
      </g>
      <g clip-path="url(#sUpper)">
        <rect x="230" y="346" width="346" height="332" rx="92" fill="none" stroke="url(#sWhite)" stroke-width="82"/>
      </g>
    </g>
  </g>
</svg>"""


def render_svg(page, svg, size, out_path, round_mask=False):
    page.set_viewport_size({"width": size, "height": size})
    radius = "50%" if round_mask else "0"
    page.set_content(
        f"""<!doctype html><html><body style="margin:0;padding:0;overflow:hidden;background:#070b1a">
        <div style="width:{size}px;height:{size}px;border-radius:{radius};overflow:hidden;display:flex">
        {svg.replace('width="1024" height="1024"', f'width="{size}" height="{size}"')}
        </div></body></html>"""
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(out_path), omit_background=False)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        page = browser.new_page(device_scale_factor=1)
        try:
            render_svg(
                page,
                ICON_SVG,
                1024,
                ROOT / "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png",
            )
            render_svg(page, ICON_SVG, 180, ROOT / "app/apple-touch-icon.png")
            render_svg(page, ICON_SVG, 512, ROOT / "app/icon-512.png")

            splash_dir = ROOT / "ios/App/App/Assets.xcassets/Splash.imageset"
            render_svg(page, SPLASH_SVG, 1024, splash_dir / "splash-2732x2732.png")
            for extra in ["splash-2732x2732-1.png", "splash-2732x2732-2.png"]:
                (splash_dir / extra).write_bytes((splash_dir / "splash-2732x2732.png").read_bytes())

            densities = {
                "mdpi": 48,
                "hdpi": 72,
                "xhdpi": 96,
                "xxhdpi": 144,
                "xxxhdpi": 192,
            }
            res = ROOT / "android/app/src/main/res"
            for name, px in densities.items():
                render_svg(page, ICON_SVG, px, res / f"mipmap-{name}/ic_launcher.png")
                render_svg(page, ICON_SVG, px, res / f"mipmap-{name}/ic_launcher_round.png", round_mask=True)
                render_svg(page, ICON_SVG, int(px * 1.5), res / f"mipmap-{name}/ic_launcher_foreground.png")

            splash_bytes = (splash_dir / "splash-2732x2732.png").read_bytes()
            for sp in res.glob("drawable*/splash.png"):
                sp.write_bytes(splash_bytes)
            print("Generated bespoke clipPath Flatloop icons successfully.")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
