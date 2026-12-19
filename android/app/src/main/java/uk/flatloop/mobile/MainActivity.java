package uk.flatloop.mobile;

import android.app.AlertDialog;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (bridge == null) return;
        bridge.addWebViewListener(new WebViewListener() {
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                if (view.getParent() instanceof ViewGroup parent) parent.removeView(view);
                view.destroy();
                if (!isFinishing() && !isDestroyed()) {
                    new AlertDialog.Builder(MainActivity.this)
                        .setTitle("Flatloop stopped displaying this screen")
                        .setMessage("Reopen and check the timeline before repeating an action. If this continues, update Android System WebView and try again. Unsaved drafts may be lost.")
                        .setCancelable(false)
                        .setPositiveButton("Reopen", (dialog, which) -> recreate())
                        .setNegativeButton("Close", (dialog, which) -> finish())
                        .show();
                }
                return true;
            }
        });
    }
}
