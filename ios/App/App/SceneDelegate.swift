import UIKit
import Capacitor
import ContactsUI
import LocalAuthentication
import AVFoundation
import UserNotifications
import AppIntents
import Speech

extension Notification.Name {
    static let flatloopOpenRoute = Notification.Name("uk.flatloop.openRoute")
}

final class FlatloopPendingLaunch {
    static let shared = FlatloopPendingLaunch()
    var route: String?
}

@available(iOS 16.0, *)
struct TalkToFlatloopIntent: AppIntent {
    static var title: LocalizedStringResource = "Talk to Flatloop"
    static var description = IntentDescription("Wakes Flatloop and starts instant hands-free voice listening.")
    static var openAppWhenRun: Bool = true

    @MainActor
    func perform() async throws -> some IntentResult {
        FlatloopPendingLaunch.shared.route = "flatloop://voice?autolisten=1"
        NotificationCenter.default.post(name: .flatloopOpenRoute, object: "flatloop://voice?autolisten=1")
        return .result()
    }
}

@available(iOS 16.0, *)
struct OpenFlatloopMapsIntent: AppIntent {
    static var title: LocalizedStringResource = "Open Flatloop 3D Maps"
    static var description = IntentDescription("Opens Flatloop 3D Satellite Globe, Street View, navigation, and meetup finder.")
    static var openAppWhenRun: Bool = true

    @MainActor
    func perform() async throws -> some IntentResult {
        FlatloopPendingLaunch.shared.route = "flatloop://maps"
        NotificationCenter.default.post(name: .flatloopOpenRoute, object: "flatloop://maps")
        return .result()
    }
}

@available(iOS 16.0, *)
struct CheckFlatloopTasksIntent: AppIntent {
    static var title: LocalizedStringResource = "Check Flatloop Tasks"
    static var description = IntentDescription("Opens your upcoming Flatloop reminders, rent dates, and tasks.")
    static var openAppWhenRun: Bool = true

    @MainActor
    func perform() async throws -> some IntentResult {
        FlatloopPendingLaunch.shared.route = "flatloop://todo"
        NotificationCenter.default.post(name: .flatloopOpenRoute, object: "flatloop://todo")
        return .result()
    }
}

@available(iOS 16.0, *)
struct FlatloopAppShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: TalkToFlatloopIntent(),
            phrases: [
                "Talk to \(.applicationName)",
                "Ask \(.applicationName)",
                "Listen in \(.applicationName)",
                "Wake \(.applicationName)",
                "Hey \(.applicationName)"
            ],
            shortTitle: "Talk to Flatloop",
            systemImageName: "waveform.circle.fill"
        )
        AppShortcut(
            intent: OpenFlatloopMapsIntent(),
            phrases: [
                "Open \(.applicationName) maps",
                "Show \(.applicationName) globe",
                "Find meetup in \(.applicationName)"
            ],
            shortTitle: "Flatloop 3D Maps",
            systemImageName: "globe.europe.africa.fill"
        )
        AppShortcut(
            intent: CheckFlatloopTasksIntent(),
            phrases: [
                "Check \(.applicationName) tasks",
                "Show \(.applicationName) reminders"
            ],
            shortTitle: "Flatloop Tasks",
            systemImageName: "checklist"
        )
    }
}

class FlatloopViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(FlatloopNativePlugin())
    }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    private func registerNotificationCategories() {
        let doneAction = UNNotificationAction(
            identifier: "MARK_DONE",
            title: "Mark Completed",
            options: [.foreground]
        )
        let snoozeAction = UNNotificationAction(
            identifier: "SNOOZE_1H",
            title: "Snooze 1 hour",
            options: []
        )
        let taskCategory = UNNotificationCategory(
            identifier: "FLATLOOP_TASK",
            actions: [doneAction, snoozeAction],
            intentIdentifiers: [],
            options: [.customDismissAction]
        )
        UNUserNotificationCenter.current().setNotificationCategories([taskCategory])
    }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        registerNotificationCategories()
        if #available(iOS 16.0, *) {
            FlatloopAppShortcuts.updateAppShortcutParameters()
        }
        if let url = connectionOptions.urlContexts.first?.url {
            FlatloopPendingLaunch.shared.route = url.absoluteString
        }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = FlatloopViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        if let url = URLContexts.first?.url {
            FlatloopPendingLaunch.shared.route = url.absoluteString
            NotificationCenter.default.post(name: .flatloopOpenRoute, object: url.absoluteString)
        }
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

// MARK: - Flatloop Native iOS Plugin (Contacts, Face ID, Dual-Camera PiP)

@objc(FlatloopNativePlugin)
public class FlatloopNativePlugin: CAPPlugin, CAPBridgedPlugin, CNContactPickerDelegate, AVSpeechSynthesizerDelegate {
    public let identifier = "FlatloopNativePlugin"
    public let jsName = "FlatloopNative"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "capabilities", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pickContacts", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "authenticateFaceID", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openDualCamWalkthrough", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "consumePendingRoute", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startNativeSpeech", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopNativeSpeech", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "speakNativeVoice", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopNativeVoice", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startNativeWakeWord", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopNativeWakeWord", returnType: CAPPluginReturnPromise),
    ]

    private var pendingContactCall: CAPPluginCall?
    private var routeObserver: NSObjectProtocol?
    private let speechSynthesizer = AVSpeechSynthesizer()
    private var pendingSpeakCall: CAPPluginCall?
    private var audioEngine: AVAudioEngine?
    private var recognitionRequest: SFSpeechAudioBufferRecognitionRequest?
    private var recognitionTask: SFSpeechRecognitionTask?
    private var pendingSpeechCall: CAPPluginCall?
    private var latestTranscript: String = ""
    private var silenceTimer: Timer?
    private var wakeModeActive: Bool = false

    public override func load() {
        speechSynthesizer.delegate = self
        routeObserver = NotificationCenter.default.addObserver(
            forName: .flatloopOpenRoute,
            object: nil,
            queue: .main
        ) { [weak self] note in
            if let route = note.object as? String {
                self?.notifyListeners("deepLink", data: ["url": route], retainUntilConsumed: true)
            }
        }
    }

    deinit {
        if let obs = routeObserver {
            NotificationCenter.default.removeObserver(obs)
        }
        teardownRecognition()
    }

    @objc func consumePendingRoute(_ call: CAPPluginCall) {
        let r = FlatloopPendingLaunch.shared.route ?? ""
        FlatloopPendingLaunch.shared.route = nil
        call.resolve(["url": r])
    }

    @objc func capabilities(_ call: CAPPluginCall) {
        let ctx = LAContext()
        var err: NSError?
        let bio = ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err)
        let bioType: String
        switch ctx.biometryType {
        case .faceID: bioType = "faceID"
        case .touchID: bioType = "touchID"
        default: bioType = bio ? "passcode" : "none"
        }
        call.resolve([
            "ios": true,
            "contactsPicker": true,
            "biometrics": bio,
            "biometryType": bioType,
            "multiCam": AVCaptureMultiCamSession.isMultiCamSupported,
            "siriAppIntents": true,
            "nativeSpeech": true,
        ])
    }

    @objc func pickContacts(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let vc = self.bridge?.viewController else {
                call.reject("No active view controller.")
                return
            }
            self.pendingContactCall = call
            let picker = CNContactPickerViewController()
            picker.delegate = self
            vc.present(picker, animated: true)
        }
    }

    public func contactPicker(_ picker: CNContactPickerViewController, didSelect contacts: [CNContact]) {
        let mapped: [[String: Any]] = contacts.compactMap { c in
            let full = [c.givenName, c.familyName].filter { !$0.isEmpty }.joined(separator: " ")
            let name = full.isEmpty ? c.organizationName : full
            guard !name.isEmpty else { return nil }
            let phone = c.phoneNumbers.first?.value.stringValue ?? ""
            let email = (c.emailAddresses.first?.value as String?) ?? ""
            let org = c.organizationName.isEmpty ? "iPhone Contact" : c.organizationName
            return [
                "name": name,
                "phone": phone,
                "email": email,
                "role": org,
            ]
        }
        pendingContactCall?.resolve(["contacts": mapped])
        pendingContactCall = nil
    }

    public func contactPickerDidCancel(_ picker: CNContactPickerViewController) {
        pendingContactCall?.resolve(["contacts": [], "cancelled": true])
        pendingContactCall = nil
    }

    @objc func authenticateFaceID(_ call: CAPPluginCall) {
        let reason = call.getString("reason") ?? "Unlock your Flatloop residence pass and verified documents."
        let ctx = LAContext()
        var err: NSError?
        guard ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err) else {
            call.reject(err?.localizedDescription ?? "Biometric authentication unavailable on this device.")
            return
        }
        let method = ctx.biometryType == .faceID ? "faceID" : (ctx.biometryType == .touchID ? "touchID" : "passcode")
        ctx.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { ok, authErr in
            DispatchQueue.main.async {
                if ok {
                    call.resolve(["ok": true, "method": method])
                } else {
                    call.reject(authErr?.localizedDescription ?? "Authentication cancelled.")
                }
            }
        }
    }

    @objc func openDualCamWalkthrough(_ call: CAPPluginCall) {
        guard AVCaptureMultiCamSession.isMultiCamSupported else {
            call.resolve(["supported": false])
            return
        }
        AVCaptureDevice.requestAccess(for: .video) { granted in
            DispatchQueue.main.async {
                guard granted, let presenter = self.bridge?.viewController else {
                    call.reject("Allow Camera access in Settings to start Dual-Cam PiP walkthrough.")
                    return
                }
                let dualVC = DualCamWalkthroughViewController()
                dualVC.modalPresentationStyle = .fullScreen
                dualVC.onFinish = { snapshotDataUrl in
                    if let dataUrl = snapshotDataUrl {
                        call.resolve(["supported": true, "captured": true, "dataUrl": dataUrl])
                    } else {
                        call.resolve(["supported": true, "captured": false])
                    }
                }
                presenter.present(dualVC, animated: true)
            }
        }
    }

    // MARK: - Native iOS Speech Recognition (SFSpeechRecognizer) & Human Voice TTS (AVSpeechSynthesizer)

    private func teardownRecognition() {
        silenceTimer?.invalidate()
        silenceTimer = nil
        recognitionTask?.cancel()
        recognitionTask = nil
        recognitionRequest?.endAudio()
        recognitionRequest = nil
        if let eng = audioEngine {
            eng.stop()
            eng.inputNode.removeTap(onBus: 0)
        }
        audioEngine = nil
    }

    private func finishPendingSpeech() {
        let heard = latestTranscript.trimmingCharacters(in: .whitespacesAndNewlines)
        let call = pendingSpeechCall
        pendingSpeechCall = nil
        latestTranscript = ""
        teardownRecognition()
        call?.resolve(["transcript": heard])
    }

    private func requestSpeechPermissions(_ completion: @escaping (Bool, String?) -> Void) {
        SFSpeechRecognizer.requestAuthorization { auth in
            guard auth == .authorized else {
                DispatchQueue.main.async {
                    completion(false, "Allow Speech Recognition for Flatloop in iPhone Settings.")
                }
                return
            }
            AVAudioSession.sharedInstance().requestRecordPermission { micOk in
                DispatchQueue.main.async {
                    if micOk {
                        completion(true, nil)
                    } else {
                        completion(false, "Allow Microphone access for Flatloop in iPhone Settings.")
                    }
                }
            }
        }
    }

    @objc func startNativeSpeech(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.wakeModeActive = false
            self.speechSynthesizer.stopSpeaking(at: .immediate)
            self.teardownRecognition()
            self.pendingSpeechCall?.resolve(["transcript": ""])
            self.pendingSpeechCall = nil
            self.latestTranscript = ""

            self.requestSpeechPermissions { ok, errMsg in
                guard ok else {
                    call.reject(errMsg ?? "Speech permission denied.")
                    return
                }
                guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-GB")) ?? SFSpeechRecognizer(), recognizer.isAvailable else {
                    call.reject("Speech recognizer is currently unavailable on this iPhone.")
                    return
                }
                do {
                    let session = AVAudioSession.sharedInstance()
                    try session.setCategory(.playAndRecord, mode: .measurement, options: [.defaultToSpeaker, .duckOthers, .allowBluetooth])
                    try session.setActive(true, options: .notifyOthersOnDeactivation)

                    let engine = AVAudioEngine()
                    let req = SFSpeechAudioBufferRecognitionRequest()
                    req.shouldReportPartialResults = true
                    if recognizer.supportsOnDeviceRecognition {
                        req.requiresOnDeviceRecognition = true
                    }

                    let input = engine.inputNode
                    let fmt = input.outputFormat(forBus: 0)
                    input.removeTap(onBus: 0)
                    input.installTap(onBus: 0, bufferSize: 1024, format: fmt) { buffer, _ in
                        req.append(buffer)
                    }

                    engine.prepare()
                    try engine.start()

                    self.audioEngine = engine
                    self.recognitionRequest = req
                    self.pendingSpeechCall = call

                    self.silenceTimer = Timer.scheduledTimer(withTimeInterval: 9.0, repeats: false) { [weak self] _ in
                        self?.finishPendingSpeech()
                    }

                    self.recognitionTask = recognizer.recognitionTask(with: req) { [weak self] result, err in
                        guard let self = self else { return }
                        DispatchQueue.main.async {
                            if let res = result {
                                let text = res.bestTranscription.formattedString
                                self.latestTranscript = text
                                self.notifyListeners("speechPartial", data: ["text": text])
                                self.silenceTimer?.invalidate()
                                self.silenceTimer = Timer.scheduledTimer(withTimeInterval: 1.65, repeats: false) { [weak self] _ in
                                    self?.finishPendingSpeech()
                                }
                                if res.isFinal {
                                    self.finishPendingSpeech()
                                    return
                                }
                            }
                            if err != nil {
                                self.finishPendingSpeech()
                            }
                        }
                    }
                } catch {
                    self.teardownRecognition()
                    call.reject("Could not start iPhone microphone: \(error.localizedDescription)")
                }
            }
        }
    }

    @objc func stopNativeSpeech(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.finishPendingSpeech()
            call.resolve(["ok": true])
        }
    }

    @objc func startNativeWakeWord(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.teardownRecognition()
            self.wakeModeActive = true
            self.requestSpeechPermissions { ok, errMsg in
                guard ok else {
                    self.wakeModeActive = false
                    call.reject(errMsg ?? "Speech permission denied.")
                    return
                }
                self.launchWakeRecognizer()
                call.resolve(["ok": true])
            }
        }
    }

    private func launchWakeRecognizer() {
        guard wakeModeActive, pendingSpeechCall == nil else { return }
        teardownRecognition()
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-GB")) ?? SFSpeechRecognizer(), recognizer.isAvailable else { return }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playAndRecord, mode: .measurement, options: [.defaultToSpeaker, .mixWithOthers, .allowBluetooth])
            try session.setActive(true)
            let engine = AVAudioEngine()
            let req = SFSpeechAudioBufferRecognitionRequest()
            req.shouldReportPartialResults = true
            if recognizer.supportsOnDeviceRecognition {
                req.requiresOnDeviceRecognition = true
            }
            let input = engine.inputNode
            let fmt = input.outputFormat(forBus: 0)
            input.removeTap(onBus: 0)
            input.installTap(onBus: 0, bufferSize: 1024, format: fmt) { buffer, _ in
                req.append(buffer)
            }
            engine.prepare()
            try engine.start()
            self.audioEngine = engine
            self.recognitionRequest = req

            self.recognitionTask = recognizer.recognitionTask(with: req) { [weak self] result, err in
                guard let self = self else { return }
                DispatchQueue.main.async {
                    if let text = result?.bestTranscription.formattedString {
                        let low = text.lowercased()
                        if let range = low.range(of: "flatloop") ?? low.range(of: "flat loop") {
                            let trailing = String(text[range.upperBound...]).trimmingCharacters(in: CharacterSet.whitespacesAndNewlines.union(.punctuationCharacters))
                            self.teardownRecognition()
                            self.notifyListeners("wakeWordDetected", data: ["inlineCommand": trailing])
                            return
                        }
                    }
                    if err != nil || (result?.isFinal ?? false) {
                        self.teardownRecognition()
                        if self.wakeModeActive && self.pendingSpeechCall == nil {
                            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                                self.launchWakeRecognizer()
                            }
                        }
                    }
                }
            }
        } catch {
            teardownRecognition()
        }
    }

    @objc func stopNativeWakeWord(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.wakeModeActive = false
            if self.pendingSpeechCall == nil {
                self.teardownRecognition()
            }
            call.resolve(["ok": true])
        }
    }

    @objc func speakNativeVoice(_ call: CAPPluginCall) {
        let text = call.getString("text") ?? ""
        DispatchQueue.main.async {
            guard !text.isEmpty else {
                call.resolve(["ok": true])
                return
            }
            self.speechSynthesizer.stopSpeaking(at: .immediate)
            self.pendingSpeakCall?.resolve(["ok": true])
            self.pendingSpeakCall = call
            do {
                let session = AVAudioSession.sharedInstance()
                try session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
                try session.setActive(true)
            } catch {}
            let utt = AVSpeechUtterance(string: text)
            let voices = AVSpeechSynthesisVoice.speechVoices().filter { $0.language.lowercased().hasPrefix("en-gb") }
            let preferred = voices.first(where: { $0.quality == .enhanced || $0.quality == .premium }) ?? voices.first ?? AVSpeechSynthesisVoice(language: "en-GB")
            utt.voice = preferred
            utt.rate = AVSpeechUtteranceDefaultSpeechRate * 1.02
            self.speechSynthesizer.speak(utt)
        }
    }

    @objc func stopNativeVoice(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.speechSynthesizer.stopSpeaking(at: .immediate)
            self.pendingSpeakCall?.resolve(["ok": true])
            self.pendingSpeakCall = nil
            call.resolve(["ok": true])
        }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async {
            self.pendingSpeakCall?.resolve(["ok": true])
            self.pendingSpeakCall = nil
        }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async {
            self.pendingSpeakCall?.resolve(["ok": true])
            self.pendingSpeakCall = nil
        }
    }
}

// MARK: - Native iOS AVCaptureMultiCamSession (Simultaneous Rear + Front PiP)

final class DualCamWalkthroughViewController: UIViewController, AVCaptureVideoDataOutputSampleBufferDelegate {
    var onFinish: ((String?) -> Void)?

    private let session = AVCaptureMultiCamSession()
    private let sessionQueue = DispatchQueue(label: "uk.flatloop.multicam.session")
    private let frameQueue = DispatchQueue(label: "uk.flatloop.multicam.frames")

    private var backLayer: AVCaptureVideoPreviewLayer?
    private var frontLayer: AVCaptureVideoPreviewLayer?
    private var backOutput = AVCaptureVideoDataOutput()
    private var frontOutput = AVCaptureVideoDataOutput()

    private var mainContainer = UIView()
    private var pipContainer = UIView()
    private var statusBadge = UILabel()
    private var swapped = false

    private let ciContext = CIContext()
    private var latestBackImage: CGImage?
    private var latestFrontImage: CGImage?

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.03, green: 0.05, blue: 0.11, alpha: 1.0)
        setupUI()
        configureMultiCam()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        backLayer?.frame = swapped ? pipContainer.bounds : mainContainer.bounds
        frontLayer?.frame = swapped ? mainContainer.bounds : pipContainer.bounds
    }

    private func setupUI() {
        mainContainer.frame = view.bounds
        mainContainer.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        mainContainer.backgroundColor = .black
        view.addSubview(mainContainer)

        pipContainer.frame = CGRect(x: view.bounds.width - 144, y: 64, width: 126, height: 174)
        pipContainer.layer.cornerRadius = 20
        pipContainer.layer.masksToBounds = true
        pipContainer.layer.borderWidth = 2.5
        pipContainer.layer.borderColor = UIColor.white.withAlphaComponent(0.9).cgColor
        pipContainer.backgroundColor = UIColor(red: 0.06, green: 0.09, blue: 0.18, alpha: 1.0)
        view.addSubview(pipContainer)

        let pan = UIPanGestureRecognizer(target: self, action: #selector(dragPip(_:)))
        pipContainer.addGestureRecognizer(pan)

        statusBadge.text = "  DUAL-CAM PiP LIVE • REAR + FRONT  "
        statusBadge.font = UIFont.systemFont(ofSize: 12, weight: .bold)
        statusBadge.textColor = .white
        statusBadge.backgroundColor = UIColor(red: 0.05, green: 0.08, blue: 0.18, alpha: 0.78)
        statusBadge.layer.cornerRadius = 14
        statusBadge.layer.masksToBounds = true
        statusBadge.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(statusBadge)

        let bar = UIStackView()
        bar.axis = .horizontal
        bar.spacing = 12
        bar.distribution = .fillEqually
        bar.translatesAutoresizingMaskIntoConstraints = false

        let swapBtn = makeButton("Swap PiP", bg: UIColor(white: 1.0, alpha: 0.18), action: #selector(toggleSwap))
        let snapBtn = makeButton("Capture Proof", bg: UIColor(red: 0.31, green: 0.27, blue: 0.90, alpha: 1.0), action: #selector(captureComposite))
        let doneBtn = makeButton("Done", bg: UIColor(red: 0.86, green: 0.15, blue: 0.15, alpha: 1.0), action: #selector(closeWalkthrough))

        bar.addArrangedSubview(swapBtn)
        bar.addArrangedSubview(snapBtn)
        bar.addArrangedSubview(doneBtn)
        view.addSubview(bar)

        NSLayoutConstraint.activate([
            statusBadge.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 12),
            statusBadge.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 16),
            statusBadge.heightAnchor.constraint(equalToConstant: 28),

            bar.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 16),
            bar.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -16),
            bar.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -18),
            bar.heightAnchor.constraint(equalToConstant: 50),
        ])
    }

    private func makeButton(_ title: String, bg: UIColor, action: Selector) -> UIButton {
        let btn = UIButton(type: .system)
        btn.setTitle(title, for: .normal)
        btn.setTitleColor(.white, for: .normal)
        btn.titleLabel?.font = UIFont.systemFont(ofSize: 14, weight: .bold)
        btn.backgroundColor = bg
        btn.layer.cornerRadius = 15
        btn.addTarget(self, action: action, for: .touchUpInside)
        return btn
    }

    private func configureMultiCam() {
        sessionQueue.async {
            self.session.beginConfiguration()
            defer {
                self.session.commitConfiguration()
                self.session.startRunning()
            }

            guard let backDevice = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back),
                  let frontDevice = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .front),
                  let backInput = try? AVCaptureDeviceInput(device: backDevice),
                  let frontInput = try? AVCaptureDeviceInput(device: frontDevice),
                  self.session.canAddInput(backInput),
                  self.session.canAddInput(frontInput) else {
                return
            }

            self.session.addInputWithNoConnections(backInput)
            self.session.addInputWithNoConnections(frontInput)

            guard let backPort = backInput.ports(for: .video, sourceDeviceType: backDevice.deviceType, sourceDevicePosition: .back).first,
                  let frontPort = frontInput.ports(for: .video, sourceDeviceType: frontDevice.deviceType, sourceDevicePosition: .front).first else {
                return
            }

            self.backOutput.videoSettings = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
            self.backOutput.setSampleBufferDelegate(self, queue: self.frameQueue)
            self.frontOutput.videoSettings = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
            self.frontOutput.setSampleBufferDelegate(self, queue: self.frameQueue)

            if self.session.canAddOutput(self.backOutput) {
                self.session.addOutputWithNoConnections(self.backOutput)
                let backDataConn = AVCaptureConnection(inputPorts: [backPort], output: self.backOutput)
                if backDataConn.isVideoOrientationSupported { backDataConn.videoOrientation = .portrait }
                if self.session.canAddConnection(backDataConn) { self.session.addConnection(backDataConn) }
            }

            if self.session.canAddOutput(self.frontOutput) {
                self.session.addOutputWithNoConnections(self.frontOutput)
                let frontDataConn = AVCaptureConnection(inputPorts: [frontPort], output: self.frontOutput)
                if frontDataConn.isVideoOrientationSupported { frontDataConn.videoOrientation = .portrait }
                if frontDataConn.isVideoMirroringSupported { frontDataConn.isVideoMirrored = true }
                if self.session.canAddConnection(frontDataConn) { self.session.addConnection(frontDataConn) }
            }

            DispatchQueue.main.async {
                let bLayer = AVCaptureVideoPreviewLayer(sessionWithNoConnection: self.session)
                bLayer.videoGravity = .resizeAspectFill
                bLayer.frame = self.mainContainer.bounds
                self.mainContainer.layer.addSublayer(bLayer)
                self.backLayer = bLayer

                let fLayer = AVCaptureVideoPreviewLayer(sessionWithNoConnection: self.session)
                fLayer.videoGravity = .resizeAspectFill
                fLayer.frame = self.pipContainer.bounds
                self.pipContainer.layer.addSublayer(fLayer)
                self.frontLayer = fLayer

                self.sessionQueue.async {
                    let bPrevConn = AVCaptureConnection(inputPort: backPort, videoPreviewLayer: bLayer)
                    if bPrevConn.isVideoOrientationSupported { bPrevConn.videoOrientation = .portrait }
                    if self.session.canAddConnection(bPrevConn) { self.session.addConnection(bPrevConn) }

                    let fPrevConn = AVCaptureConnection(inputPort: frontPort, videoPreviewLayer: fLayer)
                    if fPrevConn.isVideoOrientationSupported { fPrevConn.videoOrientation = .portrait }
                    if self.session.canAddConnection(fPrevConn) { self.session.addConnection(fPrevConn) }
                }
            }
        }
    }

    func captureOutput(_ output: AVCaptureOutput, didOutput sampleBuffer: CMSampleBuffer, from connection: AVCaptureConnection) {
        guard let pb = CMSampleBufferGetImageBuffer(sampleBuffer) else { return }
        let ci = CIImage(cvPixelBuffer: pb)
        guard let cg = ciContext.createCGImage(ci, from: ci.extent) else { return }
        if output === backOutput {
            latestBackImage = cg
        } else if output === frontOutput {
            latestFrontImage = cg
        }
    }

    @objc private func dragPip(_ gesture: UIPanGestureRecognizer) {
        let delta = gesture.translation(in: view)
        var center = pipContainer.center
        center.x = min(max(76, center.x + delta.x), view.bounds.width - 76)
        center.y = min(max(110, center.y + delta.y), view.bounds.height - 150)
        pipContainer.center = center
        gesture.setTranslation(.zero, in: view)
    }

    @objc private func toggleSwap() {
        swapped.toggle()
        guard let bLayer = backLayer, let fLayer = frontLayer else { return }
        bLayer.removeFromSuperlayer()
        fLayer.removeFromSuperlayer()
        if swapped {
            mainContainer.layer.addSublayer(fLayer)
            pipContainer.layer.addSublayer(bLayer)
            statusBadge.text = "  DUAL-CAM PiP LIVE • FRONT + REAR  "
        } else {
            mainContainer.layer.addSublayer(bLayer)
            pipContainer.layer.addSublayer(fLayer)
            statusBadge.text = "  DUAL-CAM PiP LIVE • REAR + FRONT  "
        }
        view.setNeedsLayout()
    }

    @objc private func captureComposite() {
        var backCG: CGImage?
        var frontCG: CGImage?
        frameQueue.sync {
            backCG = self.latestBackImage
            frontCG = self.latestFrontImage
        }
        let primary = swapped ? (frontCG ?? backCG) : (backCG ?? frontCG)
        let secondary = swapped ? backCG : frontCG
        guard let mainCG = primary else {
            finish(with: nil)
            return
        }
        let size = CGSize(width: 900, height: 1200)
        let renderer = UIGraphicsImageRenderer(size: size)
        let composed = renderer.image { ctx in
            UIImage(cgImage: mainCG).draw(in: CGRect(origin: .zero, size: size))
            if let pipCG = secondary {
                let pipRect = CGRect(x: size.width - 280, y: 36, width: 244, height: 326)
                let path = UIBezierPath(roundedRect: pipRect, cornerRadius: 28)
                ctx.cgContext.saveGState()
                path.addClip()
                UIImage(cgImage: pipCG).draw(in: pipRect)
                ctx.cgContext.restoreGState()
                UIColor.white.withAlphaComponent(0.92).setStroke()
                path.lineWidth = 6
                path.stroke()
            }
            let stamp = "FLATLOOP DUAL-CAM EVIDENCE • " + ISO8601DateFormatter().string(from: Date())
            let attrs: [NSAttributedString.Key: Any] = [
                .font: UIFont.monospacedSystemFont(ofSize: 20, weight: .bold),
                .foregroundColor: UIColor.white,
                .backgroundColor: UIColor.black.withAlphaComponent(0.65),
            ]
            (stamp as NSString).draw(at: CGPoint(x: 28, y: size.height - 46), withAttributes: attrs)
        }
        let dataUrl = composed.jpegData(compressionQuality: 0.84).map {
            "data:image/jpeg;base64," + $0.base64EncodedString()
        }
        finish(with: dataUrl)
    }

    @objc private func closeWalkthrough() {
        finish(with: nil)
    }

    private func finish(with dataUrl: String?) {
        sessionQueue.async {
            if self.session.isRunning { self.session.stopRunning() }
        }
        dismiss(animated: true) {
            self.onFinish?(dataUrl)
        }
    }
}
