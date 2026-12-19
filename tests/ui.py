"""Synthetic local tests. No email, SMS, model or business account is used."""

from pathlib import Path
from playwright.sync_api import sync_playwright
import os, subprocess, tempfile, re, socket, queue, threading, zipfile, json

root = Path(__file__).resolve().parents[1]
os.chdir(root)
errors = []


def page(browser, width=393):
    p = browser.new_page(
        viewport={"width": width, "height": 852},
        is_mobile=width < 760,
        has_touch=width < 760,
        accept_downloads=True,
    )
    p.set_default_timeout(7000)
    p.on("pageerror", lambda err: errors.append(str(err)))
    return p


def shown(p, text):
    p.get_by_text(text, exact=False).filter(visible=True).first.wait_for()


def click(p, k, v=None):
    sel = '[data-do="' + k + '"]' + ("" if v is None else '[data-val="' + v + '"]')
    scope = p.locator("dialog") if p.locator("dialog").is_visible() else p
    scope.locator(sel + ":visible").first.click()
    p.locator("body:not(.working)").wait_for()


def fill(p, name, text):
    p.locator('[name="' + name + '"]:visible').first.fill(text)


def send(p, form):
    p.locator("#" + form + " button[type=submit]").click()
    p.locator("body:not(.working)").wait_for()


def item(p, text):
    p.locator("#list .chatrow").filter(has_text=text).first.click()


def layout(p):
    assert p.locator("body").evaluate("el=>el.scrollWidth<=innerWidth+1")
    assert p.locator(".sidebody:visible,#feed:visible,dialog[open]").evaluate_all(
        "es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)"
    )


def export(p, td, name, pem=None):
    click(p, "manage")
    click(p, "export")
    with p.expect_download() as dl:
        click(p, "download")
    f = td / (name + ".zip")
    dl.value.save_as(str(f))
    args = ["node", str(root / "scripts/verify.mjs"), str(f)]
    if pem:
        args.append(str(pem))
    subprocess.run(args, check=True, capture_output=True)
    with zipfile.ZipFile(f) as z:
        return json.loads(z.read("manifest.json"))


def practice(b, td):
    for w in [320, 393, 760, 900, 1440]:
        p = page(b, w)
        p.goto((root / "Flatloop-Demo.html").as_uri())
        shown(p, "Kitchen tap leak")
        layout(p)
        if w <= 760:
            item(p, "Willow House")
        layout(p)
        p.locator(".linked").first.click()
        p.locator(".casebar").first.wait_for()
        layout(p)
        p.close()
    print("PASS 01 | Five widths, flat conversation, linked case")
    p = page(b)
    p.goto((root / "Flatloop-Demo.html").as_uri())
    item(p, "Willow House")
    p.locator("#message").fill("<strong>test</strong>")
    send(p, "compose")
    shown(p, "<strong>test</strong>")
    p.locator(".bubble").last.click()
    click(p, "reply")
    p.locator("#message").fill("Quoted")
    send(p, "compose")
    assert p.locator(".quote").last.inner_text().endswith("<strong>test</strong>")
    p.locator(".bubble").last.click()
    click(p, "react")
    click(p, "searchChat")
    p.locator("#inChat").fill("Quoted")
    assert p.locator(".line").count() == 1
    click(p, "endSearch")
    click(p, "back")
    print("PASS 02 | Escaped chat text, reply, reaction and search")
    item(p, "Kitchen tap")
    for stage in ["claimed", "confirmed"]:
        click(p, "manage")
        click(p, "stage", stage)
        fill(p, "text", "Checked tap today.")
        send(p, "advance")
    click(p, "back")
    click(p, "demo")
    click(p, "switch", "b")
    item(p, "Kitchen tap")
    click(p, "manage")
    click(p, "observe")
    p.locator("[name=verdict]").select_option("still faulty")
    fill(p, "text", "Still dripping.")
    send(p, "observation")
    shown(p, "Reopened")
    click(p, "back")
    assert p.locator("#list").get_by_text("Deposit deduction").count() == 0
    print(
        "PASS 03 | Separate observer reopens claimed and checked fix, private dispute excluded"
    )
    click(p, "demo")
    click(p, "switch", "a")
    item(p, "Electricity bill")
    click(p, "manage")
    click(p, "pay", "a|sent")
    send(p, "payForm")
    shown(p, "sent")
    click(p, "close")
    click(p, "back")
    click(p, "demo")
    click(p, "switch", "b")
    item(p, "Electricity bill")
    click(p, "manage")
    click(p, "pay", "a|received")
    send(p, "payForm")
    shown(p, "received")
    click(p, "close")
    click(p, "back")
    print("PASS 04 | Payer declaration, separate collector receipt")
    click(p, "tab", "Skills")
    click(p, "route")
    fill(p, "note", "Split £89.91 for broadband")
    send(p, "routeForm")
    click(p, "proposed", "bill")
    assert p.locator("[name=amount]").input_value() == "89.91"
    fill(p, "w2", "0")
    assert p.locator("#part2").inner_text() == "£0.00"
    send(p, "caseForm")
    shown(p, "£89.91")
    click(p, "close")
    click(p, "back")
    print("PASS 05 | Local skill, review, weighted bill")
    click(p, "new")
    click(p, "create", "repair")
    fill(p, "title", "Damp wall")
    fill(p, "room", "Bedroom")
    fill(p, "text", "Mark on wall")
    with p.expect_file_chooser() as chooser:
        click(p, "casePhoto")
    chooser.value.set_files(
        str(root / "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")
    )
    p.locator(".preview").wait_for()
    send(p, "caseForm")
    data = export(p, td, "sample")
    assert data["events"][0]["photo"].startswith("data:image/jpeg")
    if p.locator("dialog").is_visible():
        click(p, "close")
    click(p, "manage")
    click(p, "escalate")
    fill(p, "remedy", "Inspect wall")
    send(p, "caseForm")
    click(p, "manage")
    click(p, "brief")
    summary = p.locator("[name=brief]").input_value()
    assert "Mark on wall" not in summary
    p.reload()
    shown(p, "Damp wall")
    p.close()
    print("PASS 06 | JPEG, unsigned ZIP, dispute, minimal timeline and persistence")


def connected(b, td):
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    url = "http://127.0.0.1:" + str(port)
    env = {
        "PATH": os.environ["PATH"],
        "LOCAL_OTP": "1",
        "PORT": str(port),
        "PUBLIC_ORIGIN": url,
    }
    proc = subprocess.Popen(
        ["node", str(root / "server/start.mjs")],
        cwd=td,
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    q = queue.Queue()

    def logs():
        for line in proc.stdout:
            q.put(line)

    threading.Thread(target=logs, daemon=True).start()

    def read(pattern):
        while True:
            line = q.get(timeout=10)
            m = re.search(pattern, line)
            if m:
                return m.group(1)

    def login(name):
        p = page(b)
        p.goto(url)
        fill(p, "name", name)
        fill(p, "addr", name + "@example.org")
        send(p, "login")
        code = read(r"(\d{6})\s*$")
        fill(p, "code", code)
        send(p, "verifyForm")
        shown(p, "Create flat")
        return p

    try:
        read("(listening on)")
        a = login("Sam")
        fill(a, "name", "Sample home")
        send(a, "home")
        click(a, "flat")
        click(a, "invite")
        key = a.locator("[name=inviteCode]").input_value()
        click(a, "close")
        m = login("Maya")
        fill(m, "invite", key)
        send(m, "join")
        shown(m, "Sample home")
        shown(a, "2 members")
        item(a, "Sample home")
        a.locator("#message").fill("Test flat message")
        send(a, "compose")
        shown(m, "Test flat message")
        click(m, "new")
        click(m, "create", "repair")
        fill(m, "title", "Private tap")
        fill(m, "room", "Kitchen")
        fill(m, "text", "Secret detail")
        send(m, "caseForm")
        click(m, "manage")
        click(m, "stage", "reported")
        fill(m, "text", "Wrote to the agent.")
        send(m, "advance")
        pem = td / "key.pem"
        pem.write_bytes(
            subprocess.check_output(
                [
                    "node",
                    "--input-type=module",
                    "-e",
                    "import {readFileSync} from 'node:fs';import {createPublicKey} from 'node:crypto';process.stdout.write(createPublicKey(readFileSync('data/flatloop.sqlite.ed25519')).export({type:'spki',format:'pem'}))",
                ],
                cwd=td,
            )
        )
        pack = export(m, td, "connected", pem)
        assert pack["seal"]
        assert "Secret detail" not in a.locator("body").inner_text()
        print(
            "PASS 07 | Two local OTP sessions, invitation, chat, private case and verified signature"
        )
        if m.locator("dialog").is_visible():
            click(m, "close")
        click(m, "manage")
        click(m, "replyLink")
        click(m, "issueLink")
        link = re.search(
            r"http://[^\s]+", m.locator("[name=external]").input_value()
        ).group()
        click(m, "close")
        external = page(b)
        external.goto(link)
        shown(external, "Record update")
        assert "Secret detail" not in external.locator("body").inner_text()
        external.locator("#next").select_option("acknowledged")
        external.locator("#text").fill("Booked under A1")
        external.locator("button[type=submit]").click()
        shown(external, "Update recorded")
        another = page(b)
        another.goto(link)
        shown(another, "expired or been used")
        shown(m, "Booked under A1")
        print(
            "PASS 08 | Limited anonymous update, no history, no replay, resident sees reply"
        )
        click(m, "back")
        click(m, "flat")
        click(m, "remove")
        click(m, "confirmMember")
        click(m, "archive")
        with m.expect_download() as download:
            click(m, "archiveZip")
        file = td / "archive.zip"
        download.value.save_as(str(file))
        subprocess.run(
            ["node", str(root / "scripts/verify.mjs"), str(file), str(pem)],
            check=True,
            capture_output=True,
        )
        print("PASS 09 | Departure and verified frozen personal record")
    finally:
        proc.terminate()
        proc.wait(timeout=10)


with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
    b = (
        pw.webkit.launch(executable_path=os.getenv("WEBKIT_PATH") or None)
        if os.getenv("WEBKIT") == "1"
        else pw.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH") or None, args=["--no-sandbox"]
        )
    )
    try:
        practice(b, Path(folder))
        connected(b, Path(folder))
        assert not errors, errors
        print("PASS | No uncaught page errors")
    finally:
        b.close()
