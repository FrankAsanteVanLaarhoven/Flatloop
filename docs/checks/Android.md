# Native checks • 19 December 2026

Release 0.1.1 uses uk.flatloop.mobile, version code 2. It is an engineering test APK. It has a local debug signature. Its digest and certificate are recorded in apk-signature.log. A previous APK or a local rebuild may be signed with a different key. Use an isolated emulator or a test phone without private data.

## Observed

- JDK 21, SDK platform 36, Android build tools 35.0.0, Gradle 8.14.3. The build completed 201 tasks, including debug packaging, the asset unit test and compilation of the device test APK. The bundled JavaScript, CSS and HTML matched the built public assets and the iOS copy byte for byte.
- The Android 15 x86_64 software emulator used for the earlier 0.1.0 test installed the APK, then experienced a WebView 124 renderer crash. Another attempt failed in the WebView library. A fresh start displayed the activity without a verified inbox. The system WebView test application also stopped responding. These results do not isolate the cause or establish performance on a real phone.
- The 0.1.1 build includes a WebView recovery handler. Recovery must not automatically repeat a possibly committed action. Real-device validation of recovery, launch, photo selection, keyboard, alerts, sharing and app links remains open.
- iOS client files were synchronised using Capacitor. The Xcode project includes the Swift package references. The iOS binary has not been compiled, signed or tested. Browser tests on Linux WebKit cannot replace those checks.

## Reproduce

Use a fresh Android test device with a current WebView, a default browser and no configured service. Run from the project folder.

```sh
npm ci
npm run sync
cd android
./gradlew :app:assembleDebug :app:testDebugUnitTest :app:assembleDebugAndroidTest
./gradlew :app:connectedDebugAndroidTest
```

LaunchTest waits for the visible sample inbox and the kitchen case. AssetTest compares bundled files. They cover different failure modes. For release qualification, record device model, OS, WebView version, cold and warm start times and evidence of actual interaction. Repeat on more than one physical model. Re-run the full repair, receipt, privacy, link revocation and archive checks on each platform.


## Client plug-in tests

A browser harness separately simulated the Capacitor bridge on Android and iOS. Both branches handled a denied permission, user opt-in, a generic notification without tenant details, routing from a tap to the kitchen repair, preparing a shareable evidence ZIP and cancellation on opt-out. These checks validate the calls made by the client. They cannot establish actual OS delivery, background behaviour or successful external file sharing.

## Clean build comparison

A second build started from a fresh extraction of the source archive. It used the locked npm dependencies, the same local Android toolchain, cached dependencies and the same test signing key. All 201 Gradle tasks ran. The debug APK matched all 462 entries and the entire file was byte-for-byte identical to Flatloop-Android-Debug.apk. The digest is e94cf9b96291137cc60f1823a73cc5ce8ec69f432cb83b579320dc76cc82ac66. See rebuild.log. This result does not predict identical bytes on another machine with a different test key. The final archive also includes the results of this run, simulated native interface tests and an iOS 16 deployment target aligned across Xcode and Swift Package Manager. No Android application source or bundled client file changed after the comparison.


## Additional Android 16 launch attempt

An x86_64 Android 16 image was started without hardware acceleration in this Linux environment. In the first 15 minutes the runner received no boot-complete signal and produced no inbox assertion result. This is an inconclusive environment check. It does not demonstrate that this APK launches or that the application caused the delay. Keep the release gate open until the device test passes and the workflows have been exercised on physical hardware.

## Final archive check

A fresh extraction with the iOS settings and simulated bridge tests passed the demo and bundled asset comparisons, 28 service and domain tests, nine Chromium workflows, and the two simulated plug-in scenarios. The separate WebKit results in webkit-tests.log cover the same client files. The document and test log additions following that extraction have no effect on executable code.

