package com.farloko.nazlha;

import android.content.Context;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.InputStream;

public class Offline {
    public static boolean show(WebView w) {
        try {
            InputStream in = w.getContext().getAssets().open("offline.html");
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16384];
            int n;
            while ((n = in.read(b)) > 0) o.write(b, 0, n);
            in.close();
            String html = new String(o.toByteArray(), "UTF-8");
            w.loadDataWithBaseURL("https://nazlha.wazayef-callcenter.workers.dev/", html, "text/html", "UTF-8", null);
            return true;
        } catch (Throwable t) {
            return false;
        }
    }

    public static void wipe(Context c) {
        try {
            del(new File(c.getNoBackupFilesDir(), "vault"));
        } catch (Throwable t) {
        }
    }

    private static void del(File f) {
        if (f == null || !f.exists()) return;
        File[] k = f.listFiles();
        if (k != null) for (File x : k) del(x);
        f.delete();
    }
}
