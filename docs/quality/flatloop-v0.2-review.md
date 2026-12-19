# Flatloop 0.2 Quality Gate Review

- **Delivery / build:** Local development, Docker Compose (`flatloop-server`), Capacitor iOS physical device (**iPhone 12 Pro Max**) & Simulator (`uk.flatloop.mobile`), Android debug APK (`app-debug.apk`), and offline standalone demo (`public/app.js` 913 KB including tree-shaken Three.js WebGL spatial engine, `public/app.css` 109 KB, `Flatloop-Demo.html` 1.0 MB)
- **Environment & URL:** Docker Compose backend (`http://127.0.0.1:4040`), LAN HTTPS Wi-Fi calling server (`https://<lan-ip>:4443`), local loopback (`http://127.0.0.1:<port>`), physical iPhone 12 Pro Max & iPhone 17 Simulator, and `file:///.../Flatloop-Demo.html` (no public deployment performed)
- **Scope & classification:** Private authenticated student housing web/Capacitor app & local offline demo (not a public indexable marketing site)
- **Viewports & browser:** Google Chrome (Playwright) at 320px, 390px, 393px, 760px, 768px, 900px, 1440px (Light mode, Dark mode, Arc Cobalt & Ultraviolet custom accents) + native iOS Simulator (iPhone 17, iOS 26.5)
- **Commands & evidence paths:**
  - `npm run sync` — exited 0 (built `public/`, `Flatloop-Demo.html`, and synced `ios/` & `android/`)
  - `npm test` — 37/37 passed (including WebRTC Wi-Fi call signaling & `/call/:token` guest walkthrough)
  - `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" python3 tests/ui.py` — 9/9 scenarios passed, 0 uncaught page errors
  - `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" python3 tests/native_contract.py` — Android & iOS bridge contracts passed
  - `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" python3 tests/hub_ui.py` — passed, 0 page/console errors, zero prohibited phrases
  - `docker compose up -d --build` — `flatloop-server` healthy on `http://127.0.0.1:4040` (`GET /health`, `GET /`, `GET /documents` -> HTTP 200; `GET /unknown-route` -> HTTP 404)
  - `xcodebuild` + `xcrun simctl` — built, installed, launched, and visually verified on iPhone 17 Simulator (iOS 26.5)
  - `JAVA_HOME=...temurin-21.jdk ./android/gradlew -p android assembleDebug` — `BUILD SUCCESSFUL` (`android/app/build/outputs/apk/debug/app-debug.apk`, 4.48 MB); live Android Emulator boot **BLOCKED** because `/Users/favl/Library/Android/sdk/system-images/android-36/google_apis/arm64-v8a/` is missing `system.img`
  - Screenshots saved in `docs/quality/screenshots/`

| Check | Status | Evidence or concrete reason |
|---|---|---|
| Q01 Production domain | N/A | Local development and private pilot build; no public production domain or deployment requested. |
| Q02 Page titles | PASS | Dynamic per-view `<title>` (`Sign in • Flatloop Student Housing`, `<View> • <Flat> • Flatloop`, `Flatloop • Reply to a resident`, `404 — Page not found • Flatloop`). |
| Q03 Meta descriptions | PASS | Accurate non-sensitive `<meta name="description">` added to `app/index.html` and `app/reply.html`; no private tenant content exposed; `noindex` set on `reply.html` and 404. |
| Q04 Favicon and icons | PASS | Custom culturally & religiously neutral interlocking Flat+Loop 3D emblem across iOS, Android, Web favicon, and in-app brand marks (zero crosses, zero green); Lucide vector icons wrapped in volumetric 3D acrylic jewel tiles across UI. |
| Q05 Open Graph image | N/A | Private authenticated housing app / local demo; no public shareable discovery pages. |
| Q06 Canonical URLs | N/A | Local/private app with no approved public production origin; canonical origin not invented. |
| Q07 Social previews | N/A | Private authenticated housing app; no public social discovery pages. |
| Q08 Custom 404 | PASS | Express catch-all route in `server/api.mjs` returns real HTTP `404` with branded recovery HTML and link back to `/`; verified in `tests/flows.test.mjs` test 34. |
| Q09 Loading states | PASS | `.working` busy state disables duplicate submits during async operations; Kokoro-82M neural engine displays live download/cache progress in Voice HUD with graceful instant fallback. |
| Q10 Error messages | PASS | Validation, auth, network, and server errors surface actionable human-readable messages via `#error` alert/toast without leaking secrets or stack traces. |
| Q11 Heading structure | PASS | Semantic single `<h1>` per active view (`Chats`, `Housing Hub`, `To do`, `Profile`, `Sign in`) with logical `<h2>`/`<h3>` hierarchy and `<dialog aria-labelledby="dialogTitle">`. |
| Q12 Alternative text | PASS | Decorative HUD arc geometry uses `aria-hidden="true"`; all icon-only buttons carry `aria-label` and `title`; photo previews include descriptive `alt` text. |
| Q13 Sitemap and indexing | N/A | Private authenticated app / local build; intentionally unlisted (no public sitemap); `noindex` on auxiliary reply/404 pages. |
| Q14 Console errors | PASS | 0 uncaught page errors and 0 console errors recorded across `tests/ui.py`, `tests/native_contract.py`, and `tests/hub_ui.py`. |
| Q15 Debug output | PASS | `grep -rn 'console\.log' app/ shared/` returned zero matches in shipped client/shared code. |
| Q16 Source maps | PASS | `ls -la public/*.map` confirmed zero source map files published in `public/`. |
| Q17 JavaScript and performance | PASS | Measured bundle transfer: `public/app.js` 913 KB minified (includes tree-shaken `three` WebGL spatial engine with silent WebGL2 availability guard & `document.hidden` pause), `public/app.css` 109 KB (including embedded Manrope WOFF2, 3D glass surfaces, and accent-synced neon glow animations), `Flatloop-Demo.html` 1.0 MB; Kokoro-82M ONNX runtime & Tesseract.js OCR load lazily only on explicit user activation. |
| Q18 Mobile layout | PASS | Verified zero horizontal overflow (`scrollWidth <= innerWidth + 1`) across 320px, 390px, 393px, 760px, 768px, 900px, and 1440px; visually inspected Light, Dark, Arc Cobalt, Ultraviolet, Three.js Voice Reactor HUD, and live physical iPhone 12 Pro Max / iOS Simulator layouts. |
| Q19 Consistent spacing | PASS | Unified Material 3 Expressive + Apple HIG + Three.js 3D spatial glass & interactive neon glow token system (`--surface`, `--glass-card-bg`, `--neon-glow`, `--neon-border`, 16–26px radii, 44–48px touch targets, `prefers-reduced-motion` compliant) plus accessible Font Size (`Compact`/`Default`/`Large`/`Extra Large`) and Bold Text controls; dark-mode `.chipBtn` contrast, `.miniicon.call` 3D jewel gradient, `.brandbar` spacing, and view stagger defects caught during screenshot inspection were fixed and re-verified. |
| Q20 Working controls and links | PASS | Exercised all primary flows: Three.js WebGL 3D backdrop & 3D Voice Reactor Core with transition pulses (`pulseSpatialTransition`), Chat, Repairs, Wi-Fi Voice/Video Calls & Floating PiP Walkthrough, Native iOS `AVCaptureMultiCamSession` Dual-Cam PiP, Native `CNContactPickerViewController` Phone Contacts, Native Face ID (`LAContext`), 1-Tap Printable/MyDeposits ADR PDF Dossier, Live Camera OCR Invoice/Document Scanner, Multi-Bill Totals, `/documents` Submission Vault, Full CRUD To-Do (text + voice), Voice Dictation in Quick Note, Emergency 1-Click Triage & Lockout Desk, Plain-English Contract Analysis + Voice Highlighter, Council Tax Class N Automation, Deposit Shield, Rent Reminders, Chores Rota, Residence & Uni Calendar (`.ics`), Photo/Video Evidence, Digital Access Pass, Theme & Typography Studio, Active Voice HUD, About Flatloop, and Move-Out Archive. |

## Known gaps and next action
- On-device **Kokoro-82M** neural weights (~86 MB `onnx-community/Kokoro-82M-ONNX` via `kokoro-js`) load on explicit opt-in from jsDelivr/Hugging Face when online and cache locally; in strictly offline headless tests without prior cache, Loop Voice gracefully falls back to device human speech / self-hosted `TTS_URL`.
- **Android Emulator runtime (BLOCKED):** `android/app/build/outputs/apk/debug/app-debug.apk` compiles cleanly (`BUILD SUCCESSFUL` with Temurin JDK 21) and simulated Android bridge tests pass, but launching `Pixel_3a_API_36_extension_level_17_arm64-v8a` failed because `/Users/favl/Library/Android/sdk/system-images/android-36/google_apis/arm64-v8a/system.img` is missing on disk. Re-download the Android 36 arm64-v8a system image in Android Studio Device Manager to boot the AVD and run `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.
- **Release-ready claim:** Local web, Docker Compose (`http://127.0.0.1:4040`), and iPhone 17 iOS Simulator builds pass all applicable UI, functional, and quality-gate checks; not claimed as a hosted public production release.
