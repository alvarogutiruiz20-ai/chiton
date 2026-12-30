package com.alvaro.chiton;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.provider.Settings;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.Collections;

/** La pantalla de la app: el juego web, servido por el propio móvil. */
public class Principal extends Activity {
    private static Servidor servidor;
    private static int puerto;
    private WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        try { arranca(getApplicationContext()); } catch (IOException e) {
            Toast.makeText(this, "No se ha podido abrir el juego. Reinicia el móvil y prueba otra vez.", Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        web = new WebView(this);
        web.setBackgroundColor(0xff0d0b0a);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            // Dentro solo vive el juego. Cualquier otro enlace se queda fuera.
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith(casa()); }
        });
        web.addJavascriptInterface(new Puente(), "ChitonApp");
        setContentView(web);
        web.loadUrl(casa());
    }

    private static String casa() { return "http://127.0.0.1:" + puerto + "/"; }

    private static synchronized void arranca(final Context c) throws IOException {
        if (servidor != null) return;
        Servidor s = new Servidor(new Servidor.Archivos() {
            public byte[] lee(String nombre) throws IOException {
                InputStream in = c.getAssets().open(nombre);
                try {
                    ByteArrayOutputStream o = new ByteArrayOutputStream();
                    byte[] t = new byte[16384];
                    int n;
                    while ((n = in.read(t)) > 0) o.write(t, 0, n);
                    return o.toByteArray();
                } finally { in.close(); }
            }
        }, new Servidor.Base64() {
            public String pasa(byte[] b) { return android.util.Base64.encodeToString(b, android.util.Base64.NO_WRAP); }
        });
        puerto = s.empieza(8765);
        servidor = s;
    }

    /** Atrás vuelve una pantalla dentro del juego. Solo desde el inicio sale de la app. */
    @Override public void onBackPressed() {
        web.evaluateJavascript("!!(window.atras&&atras())", new ValueCallback<String>() {
            @Override public void onReceiveValue(String haVuelto) { if (!"true".equals(haVuelto)) moveTaskToBack(true); }
        });
    }

    @Override protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** Dirección de este móvil en la wifi. Si da zona wifi, manda esa. */
    static String direccion() {
        String mejor = "";
        int nota = 0;
        try {
            for (NetworkInterface r : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!r.isUp() || r.isLoopback()) continue;
                String n = r.getName();
                int p = n.matches("(ap|swlan|softap|wifi_ap).*") ? 4 : n.matches("wlan[1-9].*") ? 3 : n.startsWith("wlan") ? 2 : n.startsWith("eth") ? 1 : 0;
                if (p <= nota) continue;
                for (InetAddress a : Collections.list(r.getInetAddresses()))
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) { mejor = a.getHostAddress(); nota = p; }
            }
        } catch (Exception e) { /* sin red */ }
        return mejor;
    }

    /** Lo que el juego puede pedirle a la app. */
    class Puente {
        @JavascriptInterface public String ip() { String d = direccion(); return d.isEmpty() ? "" : d + ":" + puerto; }
        @JavascriptInterface public void wifi(boolean si) { servidor.wifi(si); }
        @JavascriptInterface public void ajustes() { abre(new Intent(Settings.ACTION_WIRELESS_SETTINGS)); }
        @JavascriptInterface public void comparte(String texto) {
            abre(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, texto), "Mandar el enlace"));
        }
        // Lo guardado vive aquí además de en el navegador, que lo olvidaría si cambia el puerto.
        @JavascriptInterface public void guarda(String clave, String valor) { cajon().edit().putString(clave, valor).apply(); }
        @JavascriptInterface public String lee(String clave) { return cajon().getString(clave, ""); }
        private android.content.SharedPreferences cajon() { return getSharedPreferences("chiton", Context.MODE_PRIVATE); }
        private void abre(final Intent i) {
            runOnUiThread(new Runnable() { public void run() { try { startActivity(i); } catch (RuntimeException e) { /* no hay quien lo abra */ } } });
        }
    }
}
