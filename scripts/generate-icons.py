#!/usr/bin/env python3
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CHROME = os.environ.get(
    "CHROMIUM_PATH", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
)

ICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1124"/>
      <stop offset="48%" stop-color="#1e2458"/>
      <stop offset="100%" stop-color="#4338ca"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.46"/>
      <stop offset="65%" stop-color="#312e81" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#090d1a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <!-- Precision geometric HUD rings -->
  <circle cx="512" cy="512" r="392" fill="none" stroke="#a5b4fc" stroke-opacity="0.14" stroke-width="5"/>
  <circle cx="512" cy="512" r="340" fill="none" stroke="#c7d2fe" stroke-opacity="0.10" stroke-width="3" stroke-dasharray="18 22"/>
  <!-- Architectural inner chamfer frame -->
  <rect x="132" y="132" width="760" height="760" rx="184" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="8"/>
  <!-- Flatloop architectural residence crest (zero green, zero smiley) -->
  <path d="M294 694 V434 L512 276 L730 434 V694"
        fill="none" stroke="url(#strokeGrad)" stroke-width="64"
        stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Precision flat-unit structural cross & baseline -->
  <path d="M398 564 H626 M512 450 V678"
        fill="none" stroke="#ffffff" stroke-width="52" stroke-linecap="round"/>
  <path d="M294 694 H380 M644 694 H730"
        fill="none" stroke="#a5b4fc" stroke-width="40" stroke-linecap="round"/>
</svg>"""

SPLASH_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <radialGradient id="sg" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#1e2458"/>
      <stop offset="100%" stop-color="#090e1c"/>
    </radialGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#sg)"/>
  <g transform="translate(362,362) scale(0.293)">
    <rect width="1024" height="1024" rx="230" fill="#4338ca"/>
    <rect x="132" y="132" width="760" height="760" rx="184" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="10"/>
    <path d="M294 694 V434 L512 276 L730 434 V694"
          fill="none" stroke="#ffffff" stroke-width="68"
          stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M398 564 H626 M512 450 V678"
          fill="none" stroke="#ffffff" stroke-width="54" stroke-linecap="round"/>
  </g>
</svg>"""


def render_svg(page, svg, size, out_path, round_mask=False):
    page.set_viewport_size({"width": size, "height": size})
    radius = "50%" if round_mask else "0"
    page.set_content(
        f"""<!doctype html><html><body style="margin:0;padding:0;overflow:hidden;background:#0b1124">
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
            # 1. iOS 1024x1024 AppIcon (opaque RGB required by App Store / Xcode)
            render_svg(
                page,
                ICON_SVG,
                1024,
                ROOT / "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png",
            )
            # 2. Web / iOS Safari Home Screen icons
            render_svg(page, ICON_SVG, 180, ROOT / "app/apple-touch-icon.png")
            render_svg(page, ICON_SVG, 512, ROOT / "app/icon-512.png")

            # 3. iOS Splash images
            splash_dir = ROOT / "ios/App/App/Assets.xcassets/Splash.imageset"
            render_svg(page, SPLASH_SVG, 1024, splash_dir / "splash-2732x2732.png")
            for extra in ["splash-2732x2732-1.png", "splash-2732x2732-2.png"]:
                (splash_dir / extra).write_bytes((splash_dir / "splash-2732x2732.png").read_bytes())

            # 4. Android mipmap launcher icons (non-green)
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

            # 5. Android splash PNGs
            splash_bytes = (splash_dir / "splash-2732x2732.png").read_bytes()
            for sp in res.glob("drawable*/splash.png"):
                sp.write_bytes(splash_bytes)
            print("Generated custom Flatloop iOS, Android, and Web icons successfully.")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
