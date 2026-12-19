# Flatloop 0.1.1

An independent student housing messenger and engineering pilot. The client runs as a browser application and as an iOS or Android Capacitor app. The default sample household is fictional. Begin with the demo and use synthetic records only. No university, union, provider or Meta partnership is implied.

**Current verification** covers the local service, Chromium and Linux WebKit. The Android debug build is for testing. Read [the native test notes](docs/checks/Android.md) before installing. The Xcode project requires macOS compilation and signing. There is no hosted production service or app store release.

## Try the offline demo

Open Flatloop-Demo.html in a browser that permits scripts and local storage. An attachment preview may block both. All changes to the demo stay on this device. Select **Demo → Reset sample data** to start again.

1. In **Kitchen tap leak → Manage**, choose **Fix reported** and record the claim. Return to **Manage → I checked • fixed** and record the test. Use **Demo → Maya Patel** and open the repair again. Under **Manage → Add my own check** select **still faulty** and record an observation. The repair reopens and a check-in is due in 24 hours.
2. Switch back to Alex. In **Electricity bill → View split**, use **I sent it**. Switch to Maya, open the bill and confirm the receipt. No money moves.
3. As Alex, start a private dispute from the kitchen repair. Compare **Share a minimal timeline** with **Export this record**. The full export contains private text and JPEG copies. Share it only with an intended recipient after review.
4. In **Skills → Turn a note into an action**, enter “Split £89.91 for broadband”. Review the allocation, set one weight to zero and confirm. The offline sample uses local rules. No other app or external account is required.

## Run the connected service

Use Node 24.13 or later in the 24 series and npm. Run from this directory.

```sh
npm ci
npm run build
npm test
LOCAL_OTP=1 npm start
```

On PowerShell, set `$env:LOCAL_OTP = "1"` before `npm start`. This mode binds to loopback and prints synthetic sign-in codes to the terminal. Never expose the test server through a tunnel.

Open [the local service](http://127.0.0.1:4040) in two separate browser profiles. Use fictional example.org addresses. Make a flat as the first user, generate a one-use invite from the flat banner and join as the second. Chat, then create a private repair in the second account. Record a fictional first report under **Manage → I sent the report**. Select **Request a provider update**, create a link and open it in a third private browser. Submit an acknowledgement. Verify the second user sees it, the first user cannot read the private case, and the same link cannot submit a second update.

To use a configured service, see [.env.example](.env.example) and [the operator guide](docs/OPERATIONS.md). Start it with `node --env-file=.env server/start.mjs`. Keep keys off the client and out of version control. Services require separate accounts, agreements and testing.

## Build the native projects

| Target | Build steps | Remaining checks |
|---|---|---|
| Android | Install JDK 21, Android SDK platform 36 and build tools. Set ANDROID_HOME and JAVA_HOME. Run `npm run android`. The APK is under android/app/build/outputs/apk/debug/. | Use a clean test device with an updated WebView and browser. Test first launch, external links, keyboard, camera, sharing, offline retry and alerts. |
| iOS | On macOS with Xcode 26+ and Swift Package Manager, run `npm run ios`. Select App, choose an iOS 16+ simulator and run. | Set your developer team and bundle ID, review privacy declarations, sign the build and test physical devices before TestFlight. |
| Browser | The service serves the built client and a separate restricted reply page. | Use HTTPS behind a reverse proxy for any remote deployment. |

Android developers can install a debug build with `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`. A different debug key cannot update a previously signed app in place. Use a fresh emulator to preserve earlier test records. On Windows, run `npm run sync` and use gradlew.bat in the android directory.

The default native build opens the demo. Choose **Demo → Exit demo → Connect service** and enter a trusted HTTPS origin. To build with a fixed initial service, run `API_ORIGIN=https://your-service.example npm run sync`, then build directly with Gradle or Xcode without a second unconfigured sync. PUBLIC_ORIGIN must match. For public releases restrict the permitted service origin and remove the operator selector and demo.

## Verify a case export

For a connected export, obtain the trusted public key independently from the service operator. The operator can obtain that key locally using the first command below. A key inside a downloaded ZIP cannot establish trust in itself.

```sh
node --input-type=module -e "import {readFileSync} from 'node:fs';import {createPublicKey} from 'node:crypto';process.stdout.write(createPublicKey(readFileSync('data/flatloop.sqlite.ed25519')).export({type:'spki',format:'pem'}))" > trusted.pem
node scripts/verify.mjs case.zip trusted.pem
node scripts/verify.mjs sample.zip
```

The last command checks an unsigned demo copy. The verifier checks the event sequence, each listed JPEG digest and the signed event head when present. The printable record.html is a convenience view. A successful check cannot prove the physical condition, sender identity, money transfer, message delivery or legal liability. Retain the original files.

## Reproduce the interface checks

The browser tests start an isolated loopback service and dispose of their temporary database. The nine scenarios include two accounts, an anonymous reply, private exports and a move-out archive.

```sh
python3 -m pip install playwright
python3 -m playwright install --with-deps chromium webkit
python3 tests/ui.py
python3 tests/native_contract.py
WEBKIT=1 python3 tests/ui.py
```

The separate native_contract.py test supplies simulated Capacitor plug-ins. It checks permission denial and opt-in, private notification content, opening the right repair, cancellation and evidence file handoff. It does not run native plug-in code.

Set CHROMIUM_PATH or WEBKIT_PATH to use a local browser executable. Chromium tests run headless with synthetic data only. Run on an isolated machine.

## Where to work

| Path | What it contains |
|---|---|
| app/ | Mobile views, SVG art, local sample, export and device integrations |
| shared/core.mjs | Shared permissions, event rules, bill maths, repair and dispute stages |
| server/ | HTTP, SQLite, access codes, OIDC, channel adapters, model proposals and monitoring |
| scripts/ | Bundle creation and evidence verification |
| android/ and ios/ | Native projects, assets and platform configuration |
| docs/ | Deployment, evidence boundaries, Flow form, study plan and score sheet |
| tests/ and docs/checks/ | Executable checks and local results |
| .github/workflows/check.yml | Proposed build jobs for Linux and macOS. Hosted CI has not run. |

The [blueprint](Flatloop-Blueprint.pdf) covers the competitive review, limitations, cost assumptions and pilot decisions. THIRD-PARTY-NOTICES.txt and package-lock.json document dependencies. The current client modules and backend were reconstructed after an interrupted workspace session. The 0.1.1 checks refer to this source, including its regenerated native projects, and supersede the earlier service test count.

