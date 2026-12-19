"""Exercise client-to-plugin calls with simulated Capacitor bridges.
No device is used and no contact or file is sent. This is not a native launch test.
"""

import base64
import io
import json
import os
from pathlib import Path
import zipfile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
MOCK = """
window.calls = [];
window.callbacks = {};
window.pending = [];
window.permission = 'denied';
const fakeApi = {
  App: ['addListener','minimizeApp'],
  Browser: ['open'],
  LocalNotifications: ['getPending','cancel','requestPermissions','checkPermissions','schedule','addListener'],
  Filesystem: ['writeFile'],
  Share: ['share']
};
window.Capacitor={
 PluginHeaders: Object.entries(fakeApi).map(([name,methods])=>({
  name, methods: methods.map(method=>({name:method,rtype:method==='addListener'?'callback':'promise'}))
 })),
 nativeCallback(plugin,method,opts,cb){
  window.callbacks[opts.eventName]=cb;
  return 'listener';
 },
 async nativePromise(plugin,method,opts){
  calls.push({plugin,method,opts});
  if(method==='getPending')return {notifications:pending};
  if(method==='cancel')window.pending=[];
  if(method.endsWith('Permissions'))return {display:window.permission};
  if(method==='schedule')window.pending=opts.notifications;
  if(method==='writeFile')return {uri:'file:///synthetic/'+opts.path};
  return {};
 }
}
"""


def exercise(browser, platform):
    page = browser.new_page(
        viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True
    )
    page.set_default_timeout(14000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    stub = (
        "window.androidBridge={};"
        if platform == "android"
        else "window.webkit={messageHandlers:{bridge:{}}};"
    )
    page.add_init_script(stub + MOCK)
    page.goto((ROOT / "public/index.html").as_uri())
    page.get_by_text("Kitchen tap leak").first.wait_for()

    def act(key, val=None):
        scope = page.locator("dialog") if page.locator("dialog").is_visible() else page
        selector = '[data-do="' + key + '"]'
        if val:
            selector += '[data-val="' + val + '"]'
        scope.locator(selector + ":visible").first.click()
        page.locator("body:not(.working)").wait_for()

    act("tab", "Profile")
    act("notifications")
    page.locator("[name=local]").check()

    def submit():
        page.locator("#alertsForm button[type=submit]").click()
        page.locator("body:not(.working)").wait_for()

    submit()
    assert page.evaluate("pending.length") == 0
    page.get_by_text("Allow notifications in device settings.").first.wait_for()
    page.evaluate("window.permission='granted'")
    submit()
    pending = page.evaluate("pending")
    assert 1 <= len(pending) <= 48
    assert all(
        n["title"] == "Flatloop"
        and n["body"] == "A follow-up is due. Open the app to review."
        for n in pending
    )
    page.evaluate("""() => {
      const id=fullSample.threads.find(t=>t.title==='Kitchen tap leak').id;
      callbacks.localNotificationActionPerformed({notification:pending.find(n=>n.extra.thread===id)});
    }""")
    page.locator(".casebar").wait_for()
    act("manage")
    act("export")
    act("download")
    call = page.evaluate(
        "calls.find(c=>c.plugin==='Filesystem'&&c.method==='writeFile')"
    )
    share = page.evaluate("calls.find(c=>c.plugin==='Share'&&c.method==='share')")
    assert share["opts"]["files"] == ["file:///synthetic/" + call["opts"]["path"]]
    with zipfile.ZipFile(io.BytesIO(base64.b64decode(call["opts"]["data"]))) as pack:
        assert (
            json.loads(pack.read("manifest.json"))["events"][0]["initial"]["title"]
            == "Kitchen tap leak"
        )
    page.evaluate("callbacks.backButton()")
    if page.locator(".casebar:visible").count():
        page.evaluate("callbacks.backButton()")
    act("tab", "Profile")
    act("notifications")
    page.locator("[name=local]").uncheck()
    submit()
    assert page.evaluate("pending.length") == 0
    assert page.evaluate("calls.some(c=>c.method==='cancel')")
    assert not errors, errors
    print(
        "PASS | Simulated "
        + platform
        + " | deny, allow, private reminder, tap through, ZIP handoff, cancel"
    )
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None)
    try:
        for platform in ["android", "ios"]:
            exercise(browser, platform)
    finally:
        browser.close()
