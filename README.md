# Flatloop

**The unified UK student housing and tenancy operating system — built for studio residents, shared flats, and private student houses across Web, iOS, Android, and Docker.**

Flatloop brings everyday residence communication, legally grounded UK tenancy automation, emergency dispatch, plain-English contract intelligence, automated bill scanning, and an active conversational human-voice assistant into a single, tamper-evident workspace.

---

## About Flatloop

UK university students face fragmented workflows spread across property portals, group chats, council tax forms, deposit protection schemes, and multi-page Assured Shorthold Tenancy (AST) contracts. Missed council tax exemption renewals, undocumented maintenance requests, split-bill disputes, and avoidable lockout charges cost students hundreds of pounds each academic year.

**Flatloop** solves this with a local-first, privacy-respecting residence command centre:

- **One workspace per building, cluster, or shared flat** — scoped permissions separate shared flat coordination from private repair cases and formal disputes.
- **Cryptographic evidence integrity** — repair timelines, inspection photos, live video captures, meter readings, and `/documents` submissions are SHA-256 hashed and Ed25519-signed for verifiable move-out and deposit ADR records.
- **Hands-free conversational voice & universal accessibility** — powered by open-source **Kokoro-82M** neural speech synthesis (with self-hosted TTS and instant device fallback), voice dictation inside quick actions, scalable typography (**Compact / Default / Large / Extra Large**), and high-legibility **Bold Text** controls.
- **Serious, calm industrial design** — engineered across Light, Dark, and System modes with a custom accent Colour Studio, zero decorative clutter, and Lucide vector iconography throughout.

---

## Core Capabilities

| Module | Capabilities |
|---|---|
| **Active Voice HUD** | Conversational command assistant with open-source **Kokoro-82M** neural human-voice responses (`kokoro-js`), optional self-hosted `TTS_URL` endpoint, hands-free mode, live briefings, and voice control over tasks, bills, repairs, contract read-aloud, and accessibility settings. |
| **Emergency & Lockout Desk** | One-click emergency call dispatch (`999`, National Gas Emergency `0800 111 999`, on-site management & security), provider lockout desk with explicit fee & obligation breakdowns, and two-tier one-click maintenance triage (**Priority 1 Urgent**: Fire/Smoke, No Hot Water, No Heating, Water Leak; **Priority 2 Standard**: Lights, Meter, Cooker, Internet, Fridge, Microwave/Oven, TV, Window). |
| **Plain-English Contract Analysis** | Import and parse UK Assured Shorthold Tenancy (AST) agreements (supporting all-inclusive PBSA studios and private shared houses with separate utility/water bills). Automatically extracts key terms, Do's & Don'ts, tenant vs. landlord accountability, and **Tenant Fees Act 2019** red flags — with live read-aloud voice highlighting. |
| **Wi-Fi Calls, Floating PiP & Phone Contacts** | Encrypted peer-to-peer **WebRTC** voice, video, and live property walkthrough calls directly from any chat header or linked phone contact — works over Wi-Fi/mobile data **with or without a phone number** (via Flatloop handle or shareable `/call/:token` guest browser link). Supports **Floating Picture-in-Picture (PiP)** while navigating the app, OS-level PiP, simultaneous **Dual-Camera PiP** (rear property + front selfie where hardware supports it, with 1-tap camera flip fallback), 1-tap SHA-256 live evidence snapshots, and Device Contact Picker / `.vcf` vCard contact linking. |
| **Live Camera Invoice & Document Scanner (OCR)** | Live rear-camera viewfinder with precision document framing brackets, contrast enhancement, and private on-device **Tesseract.js OCR** to read paper invoices (supplier, `£` total, due date, account ref), attach original proof, compute combined household bill totals, auto-split with flatmates, and archive SHA-256 verified files under `/documents`. |
| **Council Tax Class N Automation** | Tracks registered UK local council, Student Exemption Reference numbers, required university enrolment certificates, annual renewal reminders, and lifecycle alerts for course completion, moving residence, or changing university. |
| **Deposit Protection Shield** | Monitors statutory 30-day deposit protection compliance (MyDeposits, DPS, TDS), logs end-of-tenancy deduction challenges, and generates formal evidence-backed refund & ADR dispute letters. |
| **Rent & Payment Schedules** | Tracks weekly, monthly, or termly instalment schedules, rolling payment dates, and automated due-date check-ins. |
| **Housemate Chores & Flat Chat** | Daily, weekly, and monthly chore rotations scoped by building, flat, or cluster with one-click fair auto-balance, swap support, and group-chat announcements. |
| **Residence & University Calendar** | Tracks inspections, contractor repair windows, rent/council tax deadlines, and university timetables with two-way `.ics` import/export for Outlook, Apple Calendar, and Google Calendar. |
| **Photo & Live Video Evidence** | Capture timestamped photos and live video scenes for private studios or shared kitchens/bathrooms, with SHA-256 digest generation and one-click sharing to flat chats or formal landlord reports. |
| **Full CRUD To-Do & Quick Note Voice** | Create, edit, toggle, and delete personal tasks by text or voice, plus **Dictate by Voice** and **Read Prompt Aloud** directly inside *Quick Action from Note*. |
| **Digital Access Pass & Find-My-Key** | Biometric-gated QR + PIN digital residence pass paired with a 3–5m Bluetooth Low Energy (BLE) key-fob proximity monitor. *(Hardware note: iOS and Android restrict third-party apps from cloning encrypted MIFARE/DESFire RFID keycards; Flatloop pairs digital access passes with proximity alerts to prevent costly lockouts.)* |
| **Theme & Accessibility Studio** | Light, Dark, and System color schemes (`light-dark()`), curated and custom hex accent color picker with automatic WCAG contrast calculation, Font Size selector (`Compact` / `Default` / `Large` / `Extra Large`), and `Bold Text` toggle. |

---

## Visual Preview

| Desktop — Light Mode | Desktop — Dark Theme & Accessibility Studio |
|---|---|
| ![Flatloop Desktop Light](docs/quality/screenshots/desktop-1440-light.png) | ![Flatloop Theme Studio Dark](docs/quality/screenshots/desktop-1440-theme-studio-dark.png) |

| Active Voice HUD | Emergency & Lockout Triage |
|---|---|
| ![Flatloop Voice HUD](docs/quality/screenshots/desktop-1440-voice-hud.png) | ![Flatloop Emergency Triage](docs/quality/screenshots/desktop-1440-emergency-triage.png) |

| Contract Analysis & Red Flags | Bill Scanner & `/documents` Vault |
|---|---|
| ![Flatloop Contract Analysis](docs/quality/screenshots/desktop-1440-contract-analysis.png) | ![Flatloop Documents Vault](docs/quality/screenshots/desktop-1440-documents-vault.png) |

| Native iOS Simulator (iPhone 17) | Mobile Dark (390px) |
|---|---|
| ![Flatloop iPhone 17 Simulator](docs/quality/screenshots/ios-simulator-iphone17-v2.png) | ![Flatloop Mobile Dark](docs/quality/screenshots/mobile-390-dark-violet.png) |

---

## Quick Start

### Option 1: Docker Compose (Recommended)

Run the full connected backend and web client locally with persistent SQLite storage:

```bash
docker compose up -d --build
```

Verify the service is healthy:

```bash
curl http://127.0.0.1:4040/health
# {"ok":true}
```

Open **http://127.0.0.1:4040** (or **http://127.0.0.1:4040/documents** for the document submission vault). The container binds strictly to host loopback (`127.0.0.1:4040`) and persists data in the `flatloop_data` volume.

### Option 2: Local Node.js Service

Requires **Node.js 24.13+** and **npm**:

```bash
npm ci
npm run build
npm test
LOCAL_OTP=1 npm start
```

> **Windows PowerShell:** `$env:LOCAL_OTP = "1"; npm start`
>
> `LOCAL_OTP=1` binds strictly to `127.0.0.1` and prints local sign-in codes to stdout for development. For production deployments over HTTPS with real authentication, configure `.env` from [`.env.example`](.env.example) and run:
>
> ```bash
> node --env-file=.env server/start.mjs
> ```

### Option 3: Standalone Offline Browser Bundle

Open [`Flatloop-Demo.html`](Flatloop-Demo.html) directly in any modern browser with JavaScript and `localStorage` enabled. All state remains strictly on-device with no external server required. Use **Profile → Switch resident view** to test multi-resident permissions or reset sample records.

---

## Native Mobile Builds (iOS & Android)

Flatloop ships with **Capacitor 8** projects under `ios/` and `android/`.

### Build & Sync Web Assets

```bash
npm run sync
```

To target a fixed HTTPS backend in native builds:

```bash
API_ORIGIN=https://your-service.example npm run sync
```

### iOS (macOS + Xcode 26+)

```bash
npm run ios
```

Or build and run from the command line for an iOS Simulator:

```bash
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug \
  -destination 'platform=iOS Simulator,name=iPhone 17' build
```

### Android (JDK 21 + Android SDK 36)

```bash
export JAVA_HOME="/Library/Java/JavaVirtualMachines/temurin-21.jdk/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
npm run android
```

Install and launch the debug APK on a booted emulator or connected device:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n uk.flatloop.mobile/.MainActivity
```

---

## Configuration

Copy [`.env.example`](.env.example) to `.env` for connected deployments. Never commit credentials or private keys.

| Variable | Purpose |
|---|---|
| `PORT`, `HOST`, `PUBLIC_ORIGIN` | Server port (default `4040`), bind host, and canonical HTTPS origin. |
| `DATA_DIR` | SQLite database and signing-key storage directory (default `data`). |
| `LOCAL_OTP` | Set to `1` only for local loopback development (`127.0.0.1`). |
| `SMTP_*` / `TWILIO_*` | Email and SMS verification code delivery for production sign-in. |
| `OIDC_*` | University / campus SSO (OpenID Connect with PKCE & nonce verification). |
| `META_*` | Optional WhatsApp Cloud API webhook verification and inbound repair Flow. |
| `TTS_URL`, `TTS_VOICE`, `TTS_KEY` | Optional self-hosted open-source speech synthesis backend (Kokoro-FastAPI / Piper / Chatterbox) served via `/api/voice/speak`. |
| `STUN_URL`, `TURN_URL`, `TURN_USER`, `TURN_CREDENTIAL` | Optional WebRTC STUN/TURN servers for Wi-Fi voice & video calls across restrictive university `eduroam` or cellular NATs. |
| `MODEL_URL`, `MODEL_KEY`, `MODEL_NAME` | Optional structured note-to-action proposal model (all actions remain user-confirmed). |

See [`docs/OPERATIONS.md`](docs/OPERATIONS.md) for deployment hardening, reverse proxy TLS, and key backup procedures.

---

## Security & Cryptographic Verification

- **Tamper-Evident Evidence Chains:** Every repair, dispute, bill, meter reading, and document record is chained with SHA-256 digests and signed with an instance-scoped Ed25519 keypair.
- **Strict HTTP & Origin Hardening:** Helmet CSP headers, rate limiting (`express-rate-limit`), strict CORS origin checks, `Cache-Control: no-store`, and custom HTTP `404` handling.
- **Independent Export Verification:** Verify any downloaded ZIP archive offline against the operator's Ed25519 public key:

```bash
# Export operator public key
node --input-type=module -e "import {readFileSync} from 'node:fs';import {createPublicKey} from 'node:crypto';process.stdout.write(createPublicKey(readFileSync('data/flatloop.sqlite.ed25519')).export({type:'spki',format:'pem'}))" > trusted.pem

# Verify a signed connected export or unsigned offline archive
node scripts/verify.mjs case.zip trusted.pem
node scripts/verify.mjs sample.zip
```

---

## Testing & Quality Assurance

Run the full automated verification suite:

```bash
# 1. Domain, security, API, WebRTC signaling, and housing workflow tests (37 tests)
npm test

# 2. End-to-end Playwright UI suites (Chrome / WebKit)
python3 tests/ui.py
python3 tests/native_contract.py
python3 tests/hub_ui.py
```

If using a local Chrome installation, set `CHROMIUM_PATH` (for example on macOS: `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`).

Full 20-point quality gate verification evidence, bundle budgets, and visual inspection records are maintained in [`docs/quality/flatloop-v0.2-review.md`](docs/quality/flatloop-v0.2-review.md).

---

## Repository Structure

```text
Flatloop/
├── app/                     # Web & Capacitor client (UI, Hub, Voice HUD, Theme Studio, Lucide icons)
├── shared/                  # Shared domain logic (core.mjs, uk_housing.mjs, contracts.mjs, calendar.mjs)
├── server/                  # Express 5 API, SQLite persistence, OIDC, channels, TTS proxy, monitoring
├── scripts/                 # esbuild bundler, offline HTML generator, Ed25519 export verifier
├── public/                  # Compiled web bundle served by Express and synced to native apps
├── ios/ & android/          # Capacitor 8 native mobile projects (Xcode & Gradle)
├── tests/                   # Node unit/API suite (36 tests) + Playwright UI & native bridge suites
├── docs/                    # Operations guide, evidence boundaries, quality gate reports & screenshots
├── Dockerfile               # Multi-stage Node 24 production container
├── docker-compose.yml       # Local loopback Docker Compose stack with persistent volume
└── Flatloop-Demo.html       # Self-contained offline browser bundle
```

---

## Legal & Independence Notice

Flatloop is an independent open student housing software platform. Default sample households and tenant profiles are fictional. No endorsement or partnership with any university, student union, letting agent, deposit scheme, local council, or messaging provider is implied. Contract analyses and statutory reminders provide structured guidance based on England housing law (Housing Act 1988, Landlord & Tenant Act 1985 s.11, Tenant Fees Act 2019, and Local Government Finance Act Class N) and do not constitute formal legal advice; residents should consult Citizens Advice, Shelter, or a qualified housing adviser for legal representation.

See [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt) for dependency licences.
