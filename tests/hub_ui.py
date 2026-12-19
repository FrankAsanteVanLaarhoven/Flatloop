"""Playwright E2E verification and visual screenshot capture for Flatloop 0.2 UI & Hub flows."""

from pathlib import Path
from playwright.sync_api import sync_playwright
import os

ROOT = Path(__file__).resolve().parents[1]
SHOTS = ROOT / "docs/quality/screenshots"
SHOTS.mkdir(parents=True, exist_ok=True)


def shown(p, text):
    p.get_by_text(text, exact=False).filter(visible=True).first.wait_for()


def run():
    errors = []
    console_errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH") or None,
            args=["--no-sandbox"],
        )
        try:
            # 1. Desktop 1440px Light & Dark + Custom Accent + All Hub Workflows
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            page.set_default_timeout(9000)
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on(
                "console",
                lambda msg: console_errors.append(msg.text)
                if msg.type == "error"
                else None,
            )

            page.goto((ROOT / "Flatloop-Demo.html").as_uri())
            shown(page, "Willow House")
            assert page.evaluate("document.body.scrollWidth <= innerWidth + 1")

            # Verify no leftover green primary color in computed styles
            accent = page.evaluate(
                "getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()"
            )
            assert "#006955" not in accent.lower()
            page.screenshot(path=str(SHOTS / "desktop-1440-light.png"))

            # Theme Studio: switch to Dark Mode + Arc Cobalt accent + Large Font + Bold Text
            page.locator('[data-do="theme"]:visible').first.click()
            page.locator('dialog[open]').wait_for()
            page.locator('[data-do="setMode"][data-val="dark"]').click()
            page.locator('[data-do="setAccent"][data-val="#2563eb"]').click()
            page.locator('[data-do="setFontSize"][data-val="lg"]').click()
            page.locator('[data-do="toggleBoldText"]').click()
            assert page.evaluate("document.documentElement.dataset.theme") == "dark"
            assert page.evaluate("document.documentElement.dataset.bold") == "1"
            page.locator('[data-do="setFontSize"][data-val="md"]').click()
            page.locator('[data-do="toggleBoldText"]').click()
            page.screenshot(path=str(SHOTS / "desktop-1440-theme-studio-dark.png"))
            page.locator('dialog [data-do="close"]').click()
            page.screenshot(path=str(SHOTS / "desktop-1440-dark.png"))

            # Bill Scanner & /documents Vault
            page.locator('[data-do="billScanner"]:visible').first.click()
            page.get_by_text("Scan Original Invoice & Auto-Split").first.wait_for()
            page.locator('#billScanForm [name="title"]').fill("Northumbrian Water Bill")
            page.locator('#billScanForm [name="amount"]').fill("80.00")
            page.locator('#billScanForm button[type="submit"]').click()
            shown(page, "Northumbrian Water Bill")
            page.locator('[data-do="billScanner"]:visible').first.click()
            page.locator('[data-do="billScanner"][data-val="docs"]').click()
            page.get_by_text("Northumbrian Water Bill (Original Invoice)").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-documents-vault.png"))
            page.locator('dialog [data-do="close"]').click()

            # Full CRUD To-Do List + Voice Dictation in Quick Action from Note
            page.locator('[data-do="tab"][data-val="To do"]').click()
            page.locator('#todoCreateForm [name="title"]').fill("Submit StudentFM exemption letter")
            page.locator('#todoCreateForm button[type="submit"]').click()
            shown(page, "Submit StudentFM exemption letter")
            page.locator('[data-do="todoEdit"]').first.click()
            page.locator('#todoEditForm [name="title"]').fill("Submit StudentFM Class N letter")
            page.locator('#todoEditForm button[type="submit"]').click()
            shown(page, "Submit StudentFM Class N letter")
            page.locator('[data-do="todoToggle"]').first.click()
            page.locator('[data-do="todoDelete"]').first.click()
            page.locator('[data-do="tab"][data-val="Chats"]').click()

            # Verify Dictate by Voice button inside Quick Action from Note
            page.locator('[data-do="route"]:visible').first.click()
            page.get_by_text("Dictate by Voice").first.wait_for()
            page.locator('dialog [data-do="close"]').click()

            # Active Voice HUD: run conversational commands (housing briefing, chores, contract 8yo)
            page.locator('[data-do="voice"]:visible').first.click()
            page.locator('dialog[open]').wait_for()
            page.locator('[data-do="voiceMute"]').click()  # keep silent in headless test
            page.locator('[data-do="voiceQuick"]').first.click()
            page.get_by_text("Housing briefing for Willow House").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-voice-hud.png"))
            page.locator('dialog [data-do="close"]').click()

            # Contract Analysis: inspect Red Flag, Do's/Don'ts, Accountability & Auto-Setup
            page.locator('[data-do="contracts"]:visible').first.click()
            page.get_by_text("Key Do’s & Don’ts").first.wait_for()
            page.get_by_text("Accountability & Responsibility").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-contract-analysis.png"))
            page.locator('[data-do="contractAutoApply"]').click()
            page.locator('dialog [data-do="close"]').click()

            # Emergency, Lockout & 1-Click Triage
            page.locator('[data-do="emergency"]:visible').first.click()
            page.get_by_text("Locked Out or Lost Keys").first.wait_for()
            page.get_by_text("No Hot Water").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-emergency-triage.png"))
            page.locator('dialog [data-do="close"]').click()

            # Calendar & Digital Access Pass
            page.locator('[data-do="calendar"]:visible').first.click()
            page.get_by_text("Import Uni / Outlook (.ics)").first.wait_for()
            page.locator('dialog [data-do="close"]').click()

            page.locator('[data-do="accessPass"]:visible').first.click()
            page.locator('[data-do="unlockAccessPass"]').click()
            page.get_by_text("Unlocked").first.wait_for()
            page.locator('dialog [data-do="close"]').click()

            # Council Tax Auto-Filing: toggle missing doc & verify progress
            page.locator('[data-do="councilTax"]:visible').first.click()
            page.get_by_text("Newcastle City Council").first.wait_for()
            page.locator('[data-do="councilToggleDoc"][data-val="prev_council_close"]').click()
            page.get_by_text("All mandatory move-in").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-council-tax.png"))
            page.locator('dialog [data-do="close"]').click()

            # Chores Rota (Daily / Weekly / Monthly): filter, add, complete & rotate
            page.locator('[data-do="chores"]:visible').first.click()
            page.get_by_text("Wipe kitchen counters").first.wait_for()
            page.locator('#choreForm [name="title"]').fill("Clean bathroom mirror")
            page.locator('#choreForm [name="frequency"]').select_option("weekly")
            page.locator('#choreForm button[type="submit"]').click()
            page.get_by_text("Clean bathroom mirror").first.wait_for()
            page.locator('[data-do="choreComplete"]').first.click()
            page.screenshot(path=str(SHOTS / "desktop-1440-chores.png"))
            page.locator('dialog [data-do="close"]').click()

            # Deposit Shield & Rent Reminders
            page.locator('[data-do="deposit"]:visible').first.click()
            page.get_by_text("MYDEP-2026-BH124").first.wait_for()
            page.locator('dialog [data-do="close"]').click()

            page.locator('[data-do="rent"]:visible').first.click()
            page.locator('[data-do="rentMarkPaid"]').click()
            page.get_by_text("Logged rent payments").first.wait_for()
            page.locator('dialog [data-do="close"]').click()

            # Wi-Fi Calls, Phone Contacts (no phone number needed), Floating PiP & Live Snapshot
            page.locator('[data-do="openCallsHub"]:visible').first.click()
            page.get_by_text("Direct In-App Audio, Video & Live Property Walkthrough").first.wait_for()
            page.locator('[data-do="openCallsHub"][data-val="contacts"]').click()
            page.locator('#ctName').fill("Jordan WiFi Contact")
            page.locator('#ctRole').fill("Study Partner")
            page.locator('#ctEmail').fill("jordan@newcastle.ac.uk")
            page.locator('#addContactForm button[type="submit"]').click()
            page.get_by_text("Jordan WiFi Contact").first.wait_for()
            page.get_by_text("Wi-Fi only (no phone number)").first.wait_for()
            page.locator('dialog [data-do="openCallsHub"][data-val="call"]').click()
            page.locator('[data-do="startWifiCall"]').first.click()
            page.get_by_text("Dual-Cam PiP").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-wifi-call-walkthrough.png"))
            page.locator('[data-do="callCaptureSnap"]').click()
            page.get_by_text("Evidence snapshot vaulted").first.wait_for()
            page.locator('[data-do="callMinimize"]').click()
            page.locator('#callPipDock.active').wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-floating-pip.png"))
            page.locator('#callPipDock [data-do="callEnd"]').click()

            # Live Camera Document / Invoice Scanner (OCR Viewfinder)
            page.locator('[data-do="billScanner"]:visible').first.click()
            page.locator('[data-do="openDocScanner"][data-val="bill"]').click()
            page.get_by_text("Capture & Read On-Device").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-live-doc-scanner.png"))
            page.locator('dialog [data-do="close"]').click()

            # 3D Globe Maps, Satellite, Street View, Transport & Live Meetup Finder
            page.locator('[data-do="tab"][data-val="Skills"]').click()
            page.locator('[data-do="openMapsHub"]:visible').first.click()
            page.get_by_text("3D Globe Satellite").first.wait_for()
            page.get_by_text("Live Location Beacon & People Finder").first.wait_for()
            page.wait_for_timeout(600)
            page.screenshot(path=str(SHOTS / "desktop-1440-maps-3d-globe.png"))
            page.locator('dialog [data-do="close"]').click()

            # Notifications, Scheduled Task Prompts & Additional Emails
            page.locator('[data-do="tab"][data-val="Profile"]').click()
            page.locator('[data-do="notifications"]:visible').first.click()
            page.get_by_text("Additional Notification Emails").first.wait_for()
            page.locator('#addAlertEmailForm input[name="email"]').fill("student.alerts@example.ac.uk")
            page.locator('#addAlertEmailForm input[name="label"]').fill("University Inbox")
            page.locator('#addAlertEmailForm button[type="submit"]').click()
            page.get_by_text("student.alerts@example.ac.uk").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-notifications-emails.png"))
            page.locator('dialog [data-do="close"]').click()

            # Floating Instant Click-to-Talk 3D Neon Orb, MasterBot 6-Bot Sweep & Hands-Off Autopilot
            page.locator("#instantTalkFab:visible").click()
            page.get_by_text("MasterBot • Fleet Supervisor & QA Gate").first.wait_for()
            page.get_by_text("Live Specialist Task Bots").first.wait_for()
            page.get_by_text("Wake Phone & Instant Hands-Free").first.wait_for()
            # Run Full 6-Bot Master Sweep and verify all 6 bots pass MasterBot's verification gate
            page.locator('[data-do="runMasterSweep"]').click()
            page.get_by_text("MasterBot supervised and verified all 6 bots (6/6 passed)").first.wait_for()
            page.get_by_text("VERIFIED ✓").first.wait_for()
            page.screenshot(path=str(SHOTS / "desktop-1440-masterbot-verified.png"))
            # Run multi-step hands-off command supervised & verified by MasterBot
            page.locator('#voicePromptForm input[name="utterance"]').fill(
                "Add task to check boiler pressure tomorrow and open 3D maps to find nearby shops"
            )
            page.locator('#voicePromptForm button[type="submit"]').click()
            page.get_by_text("3D Globe Satellite").first.wait_for()
            page.locator("#copilotHudBar:visible").wait_for()
            page.wait_for_timeout(500)
            page.screenshot(path=str(SHOTS / "desktop-1440-copilot-autopilot.png"))
            page.locator('#copilotHudBar [data-do="copilotDismiss"]').click()
            page.locator('dialog [data-do="close"]').click()
            # Confirm OpsBot actually persisted the task into To do (MasterBot verified!)
            page.locator('[data-do="tab"][data-val="To do"]').click()
            shown(page, "check boiler pressure tomorrow")
            page.close()

            # 2. Tablet 768px Dark Mode
            tab = browser.new_page(viewport={"width": 768, "height": 1024})
            tab.on("pageerror", lambda err: errors.append(str(err)))
            tab.goto((ROOT / "Flatloop-Demo.html").as_uri())
            shown(tab, "Willow House")
            assert tab.evaluate("document.body.scrollWidth <= innerWidth + 1")
            tab.screenshot(path=str(SHOTS / "tablet-768-light.png"))
            tab.close()

            # 3. Mobile 390px Light & Dark Mode
            mob = browser.new_page(
                viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True
            )
            mob.on("pageerror", lambda err: errors.append(str(err)))
            mob.goto((ROOT / "Flatloop-Demo.html").as_uri())
            shown(mob, "Willow House")
            assert mob.evaluate("document.body.scrollWidth <= innerWidth + 1")
            mob.screenshot(path=str(SHOTS / "mobile-390-light.png"))
            mob.locator('[data-do="theme"]:visible').first.click()
            mob.locator('[data-do="setMode"][data-val="dark"]').click()
            mob.locator('[data-do="setAccent"][data-val="#7c3aed"]').click()
            mob.locator('dialog [data-do="close"]').click()
            mob.wait_for_timeout(250)
            mob.screenshot(path=str(SHOTS / "mobile-390-dark-violet.png"))
            mob.locator('[data-do="tab"][data-val="Skills"]').click()
            mob.get_by_text("Emergency, lockout & 1-click triage").first.wait_for()
            mob.wait_for_timeout(320)
            mob.screenshot(path=str(SHOTS / "mobile-390-hub-dark.png"))
            mob.locator('[data-do="tab"][data-val="Profile"]').click()
            mob.locator('[data-do="about"]').click()
            shown(mob, "UK Student Housing & Tenancy Operating System")
            shown(mob, "Version 0.2.0")
            mob.locator('dialog [data-do="close"]').click()
            # Verify zero unprofessional phrases or AI labels in visible DOM
            body_text = mob.locator("body").inner_text()
            assert "Age 8" not in body_text
            assert "8YO" not in body_text.upper()
            assert "AIR-GAP" not in body_text.upper()
            assert "Sample account" not in body_text
            mob.close()

            assert not errors, f"Page errors: {errors}"
            assert not console_errors, f"Console errors: {console_errors}"
            print("PASS | Flatloop 0.2 Hub, Theme Studio, Voice HUD, Council Tax, Contract Analysis, Chores, Deposit, Rent, About & Responsive Layouts")
        finally:
            browser.close()


if __name__ == "__main__":
    run()
