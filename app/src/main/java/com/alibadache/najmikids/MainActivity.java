package com.alibadache.najmikids;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.SigningInfo;
import android.view.Gravity;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

/** Najmi Kids — غلاف WebView خفيف يعمل دون إنترنت (الواجهة في assets/www) */
public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // حماية من التّلاعب: إن أُعيد توقيع التّطبيق بمفتاح آخر (نسخة معدّلة)، نرفض العمل.
        if (!signatureIsTrusted()) {
            TextView tv = new TextView(this);
            tv.setText("نسخة غير أصليّة من التطبيق.\nحمّلوا Najmi Kids من المصدر الرسمي.\n\nCopie non authentique. Téléchargez Najmi Kids depuis la source officielle.");
            tv.setGravity(Gravity.CENTER);
            tv.setTextColor(0xFFFFFFFF);
            tv.setTextSize(18);
            tv.setPadding(40, 40, 40, 40);
            FrameLayout blk = new FrameLayout(this);
            blk.setBackgroundColor(0xFF2B3BD6);
            blk.addView(tv, new FrameLayout.LayoutParams(-1, -1, Gravity.CENTER));
            setContentView(blk);
            return;
        }

        web = new WebView(this);
        web.setBackgroundColor(0xFFFFFDF7);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "Android");

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF2B3BD6);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets b = insets.getInsets(
                        android.view.WindowInsets.Type.systemBars()
                        | android.view.WindowInsets.Type.displayCutout());
                v.setPadding(b.left, b.top, b.right, b.bottom);
            } else {
                v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                        insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
        setContentView(root);
        root.requestApplyInsets();
        web.loadUrl("file:///android_asset/www/index.html");

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
    }

    class Bridge {
        @JavascriptInterface
        public void vibrate() {
            try {
                Vibrator vb = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (vb == null) return;
                if (Build.VERSION.SDK_INT >= 26) vb.vibrate(VibrationEffect.createOneShot(60, VibrationEffect.DEFAULT_AMPLITUDE));
                else vb.vibrate(60);
            } catch (Exception ignored) { }
        }

        /** معرّف ثابت لهذا الهاتف (يبقى نفسه بعد إعادة التثبيت) لربط رموز التفعيل */
        @JavascriptInterface
        public String deviceId() {
            try {
                String id = Settings.Secure.getString(getContentResolver(), Settings.Secure.ANDROID_ID);
                return id == null ? "" : id;
            } catch (Exception e) { return ""; }
        }

        @JavascriptInterface
        public void openUrl(final String url) {
            runOnUiThread(() -> {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
            });
        }

        /** يتحقّق من رخصة موقّعة بالمفتاح الخاصّ (الموجود وحده في صفحة الرّموز).
         * التّطبيق يحمل المفتاح العموميّ فقط: لا يمكن توليد رمز انطلاقًا من ملفّ APK.
         * الرّسالة الموقّعة: dev + "|" + licId (مثل "ABCD-EFGH|3AP-ALL").
         * codeB64Url: توقيع ECDSA P-256 خام (64 بايت) بترميز base64url. */
        @JavascriptInterface
        public boolean verifyLicense(String dev, String licId, String codeB64Url) {
            try {
                byte[] raw = Base64.decode(codeB64Url.replace('-', '+').replace('_', '/'), Base64.DEFAULT);
                if (raw.length != 64) return false;
                byte[] der = p1363ToDer(raw);
                byte[] pub = Base64.decode(LICENSE_PUBKEY, Base64.DEFAULT);
                PublicKey key = KeyFactory.getInstance("EC").generatePublic(new X509EncodedKeySpec(pub));
                Signature sg = Signature.getInstance("SHA256withECDSA");
                sg.initVerify(key);
                sg.update((dev + "|" + licId).getBytes("UTF-8"));
                return sg.verify(der);
            } catch (Exception e) { return false; }
        }
    }

    /** بصمة SHA-256 لشهادة التّوقيع الرّسميّة (مفتاح البناء على GitHub).
     * عند النّشر على Google Play بمفتاح الرّفع، تُستبدل بهذه البصمة الجديدة. */
    private static final String TRUSTED_CERT_SHA256 =
        "ceff6616a2b563d1bac6db99a30a2d72f932643f6653099ce0504264b5651ded";

    /** يتحقّق أنّ التّطبيق موقّع بالشّهادة الرّسميّة (لا نسخة معدّلة أُعيد توقيعها) */
    @SuppressWarnings("deprecation")
    private boolean signatureIsTrusted() {
        try {
            byte[] cert;
            PackageManager pm = getPackageManager();
            String pkg = getPackageName();
            if (Build.VERSION.SDK_INT >= 28) {
                PackageInfo pi = pm.getPackageInfo(pkg, PackageManager.GET_SIGNING_CERTIFICATES);
                SigningInfo si = pi.signingInfo;
                if (si == null) return false;
                android.content.pm.Signature[] sigs = si.hasMultipleSigners()
                        ? si.getApkContentsSigners() : si.getSigningCertificateHistory();
                if (sigs == null || sigs.length == 0) return false;
                cert = sigs[0].toByteArray();
            } else {
                PackageInfo pi = pm.getPackageInfo(pkg, PackageManager.GET_SIGNATURES);
                if (pi.signatures == null || pi.signatures.length == 0) return false;
                cert = pi.signatures[0].toByteArray();
            }
            byte[] d = MessageDigest.getInstance("SHA-256").digest(cert);
            StringBuilder sb = new StringBuilder();
            for (byte b : d) sb.append(Character.forDigit((b >> 4) & 0xF, 16)).append(Character.forDigit(b & 0xF, 16));
            return sb.toString().equalsIgnoreCase(TRUSTED_CERT_SHA256);
        } catch (Exception e) {
            return false;
        }
    }

    /** المفتاح العموميّ (X.509 SPKI) — ليس سرًّا، لا يصنع رموزًا */
    private static final String LICENSE_PUBKEY =
        "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAECzNK0ruTJmUAhTqrW3s1t4S54id/15WltUmCkJqP5A8rZjPm5fQR7m+Hcm0aBqaGrv8g9sXg4v79lwQS9kDW7w==";

    /** يحوّل توقيع ECDSA من صيغة P1363 الخام (r||s، 64 بايت) إلى DER الذي يطلبه Java */
    private static byte[] p1363ToDer(byte[] raw) {
        byte[] r = trimLeadingZeros(java.util.Arrays.copyOfRange(raw, 0, 32));
        byte[] s = trimLeadingZeros(java.util.Arrays.copyOfRange(raw, 32, 64));
        byte[] rI = toPositiveInt(r), sI = toPositiveInt(s);
        int len = 2 + rI.length + 2 + sI.length;
        java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
        o.write(0x30); o.write(len);
        o.write(0x02); o.write(rI.length); o.write(rI, 0, rI.length);
        o.write(0x02); o.write(sI.length); o.write(sI, 0, sI.length);
        return o.toByteArray();
    }
    private static byte[] trimLeadingZeros(byte[] b) {
        int i = 0; while (i < b.length - 1 && b[i] == 0) i++;
        return java.util.Arrays.copyOfRange(b, i, b.length);
    }
    private static byte[] toPositiveInt(byte[] b) {
        if ((b[0] & 0x80) == 0) return b;
        byte[] p = new byte[b.length + 1]; System.arraycopy(b, 0, p, 1, b.length); return p;
    }

    private void handleBack() {
        web.evaluateJavascript("(function(){try{return window.appBack();}catch(e){return 'exit';}})()", v -> {
            if (v != null && v.contains("exit")) finish();
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { handleBack(); }
}
