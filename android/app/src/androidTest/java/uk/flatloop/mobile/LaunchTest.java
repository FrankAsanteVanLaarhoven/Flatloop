package uk.flatloop.mobile;
import static org.junit.Assert.*;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import org.junit.Test;
import org.junit.runner.RunWith;

@RunWith(AndroidJUnit4.class)
public class LaunchTest {
 @Test public void demoInboxIsVisible() throws Exception {
  assertEquals("uk.flatloop.mobile", InstrumentationRegistry.getInstrumentation().getTargetContext().getPackageName());
  try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
   AtomicBoolean loaded = new AtomicBoolean(false);
   long end = android.os.SystemClock.elapsedRealtime() + 30000;
   while (!loaded.get() && android.os.SystemClock.elapsedRealtime() < end) {
    CountDownLatch done = new CountDownLatch(1);
    scenario.onActivity(activity -> activity.getBridge().getWebView().evaluateJavascript(
     "!!document.body && document.body.innerText.includes('Kitchen tap leak') && !!document.querySelector('#list .chatrow')",
     result -> { loaded.set("true".equals(result)); done.countDown(); }));
    done.await(1, TimeUnit.SECONDS);
    if (!loaded.get()) Thread.sleep(250);
   }
   assertTrue("Sample inbox did not render", loaded.get());
  }
 }
}
