package io.github.cf028.islandfocus;

import android.app.Activity;
import android.app.ActivityManager;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/**
 * A timer that pins itself to the screen, using Android's own app pinning.
 * It has no internet access, no accounts and no tracking.
 */
public class MainActivity extends Activity {
    private static final String PLANNER = "https://cf028.github.io/planner/";
    private static final long WAIT = 60_000, DIM_AFTER = 20_000;
    private final Handler clock = new Handler(Looper.getMainLooper());
    private final Runnable tick = this::tick;
    private SharedPreferences saved;
    private TextView big, small, note;
    private Button first, second, third;
    private String task = "";
    private int minutes = 25;
    private long asked = 0, touched = 0;
    private boolean finished = false;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        saved = getSharedPreferences("focus", MODE_PRIVATE);
        build();
        read(getIntent());
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); read(i); draw(); }
    @Override protected void onResume() { super.onResume(); touched = now(); clock.removeCallbacks(tick); tick(); }
    @Override protected void onPause() { super.onPause(); clock.removeCallbacks(tick); }
    @Override public boolean dispatchTouchEvent(MotionEvent e) { touched = now(); light(); return super.dispatchTouchEvent(e); }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { if (!running()) super.onBackPressed(); }

    private static long now() { return System.currentTimeMillis(); }
    private long end() { return saved.getLong("end", 0); }
    private boolean running() { return end() > 0; }

    /** A link from the planner only fills in the length and the task. Starting is always a tap in this app. */
    private void read(Intent i) {
        task = saved.getString("task", "");
        Uri u = i == null ? null : i.getData();
        if (u == null || running() || !"islandfocus".equals(u.getScheme()) || !u.isHierarchical()) return;
        try { minutes = Math.max(1, Math.min(240, Integer.parseInt(String.valueOf(u.getQueryParameter("m"))))); } catch (NumberFormatException e) { minutes = 25; }
        String t = u.getQueryParameter("t");
        task = t == null ? "" : t.trim().substring(0, Math.min(80, t.trim().length()));
        finished = false;
    }

    private void start(int m) {
        saved.edit().putLong("end", now() + m * 60_000L).putString("task", task).apply();
        finished = false; asked = 0; touched = now();
        pin(); clock.removeCallbacks(tick); tick();
    }

    private void pin() { try { startLockTask(); } catch (RuntimeException e) { note.setText("This phone did not allow pinning. The timer still works."); } }
    private boolean pinned() { return getSystemService(ActivityManager.class).getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE; }

    private void stop(boolean complete) {
        saved.edit().remove("end").remove("task").apply();
        asked = 0; finished = complete; touched = now();
        try { if (pinned()) stopLockTask(); } catch (RuntimeException ignored) { }
        if (complete) {
            Vibrator v = getSystemService(Vibrator.class);
            if (v != null) v.vibrate(VibrationEffect.createWaveform(new long[]{0, 300, 200, 300, 200, 500}, -1));
            try { RingtoneManager.getRingtone(this, RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)).play(); } catch (RuntimeException ignored) { }
        }
    }

    private void tick() {
        if (running() && now() >= end()) stop(true);
        draw();
        if (running()) clock.postDelayed(tick, 500);
    }

    /** The screen stays on so the end is not missed, and dims itself to save the battery. */
    private void light() {
        WindowManager.LayoutParams p = getWindow().getAttributes();
        float b = running() && now() - touched > DIM_AFTER ? 0.02f : WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE;
        if (p.screenBrightness != b) { p.screenBrightness = b; getWindow().setAttributes(p); }
        if (running()) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private void draw() {
        light();
        if (running()) {
            long s = Math.max(0, (end() - now() + 999) / 1000), w = asked > 0 ? Math.max(0, (WAIT - (now() - asked) + 999) / 1000) : 0;
            big.setText(String.format(java.util.Locale.US, "%d:%02d", s / 60, s % 60));
            small.setText(task.isEmpty() ? "Focus" : task);
            note.setText(asked > 0 && w > 0 ? "You can stop in " + w + (w == 1 ? " second" : " seconds") + ", if you still want to." : pinned() ? "Your phone is pinned to this timer." : "Your phone is not pinned, so other apps are open.");
            show(first, asked > 0 ? "Keep going" : pinned() ? null : "Pin it", v -> { if (asked > 0) asked = 0; else pin(); draw(); });
            show(second, asked == 0 ? "End early" : w > 0 ? null : "End it now", v -> { if (asked == 0) asked = now(); else stop(false); draw(); });
            show(third, null, null);
        } else if (finished) {
            big.setText("Done"); small.setText(task.isEmpty() ? "That was the hard part." : task); note.setText("Your phone is yours again.");
            show(first, "Back to the planner", v -> planner()); show(second, "Another one", v -> { finished = false; draw(); }); show(third, null, null);
        } else {
            big.setText(String.valueOf(minutes)); small.setText(task.isEmpty() ? "minutes of focus" : "minutes on " + task);
            note.setText("Android will ask before it pins this app. Pinning hides your other apps until you finish.");
            show(first, "Start", v -> start(minutes)); show(second, "Change the length", v -> { minutes = minutes < 25 ? 25 : minutes < 50 ? 50 : minutes < 90 ? 90 : 15; draw(); }); show(third, "Open the planner", v -> planner());
        }
    }

    private void planner() { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(PLANNER))); } catch (ActivityNotFoundException e) { note.setText("There is no browser on this phone."); } }

    // ---------- the screen
    private int dp(float n) { return Math.round(n * getResources().getDisplayMetrics().density); }

    private void show(Button b, String t, View.OnClickListener c) { b.setVisibility(t == null ? View.GONE : View.VISIBLE); if (t != null && !t.contentEquals(b.getText())) b.setText(t); b.setOnClickListener(c); }

    private TextView text(int font, int size) {
        TextView t = new TextView(this); t.setTypeface(getResources().getFont(font), Typeface.NORMAL); t.setTextSize(size); t.setTextColor(Color.WHITE); t.setGravity(Gravity.CENTER); return t;
    }

    private Button button(int fill, int ink) {
        Button b = new Button(this); GradientDrawable g = new GradientDrawable(); g.setColor(fill); g.setCornerRadius(dp(14)); b.setBackground(g);
        b.setTypeface(getResources().getFont(R.font.nunito)); b.setAllCaps(false); b.setTextSize(18); b.setTextColor(ink); b.setMinHeight(dp(56)); b.setStateListAnimator(null); return b;
    }

    private void build() {
        LinearLayout box = new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); box.setGravity(Gravity.CENTER); box.setPadding(dp(24), dp(24), dp(24), dp(24));
        big = text(R.font.baloo, 84); big.setIncludeFontPadding(false); small = text(R.font.baloo, 24); note = text(R.font.nunito, 17);
        ImageView house = new ImageView(this); house.setImageResource(R.drawable.house); house.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        first = button(Color.parseColor("#FFD04A"), Color.parseColor("#3B2A00")); second = button(Color.WHITE, Color.parseColor("#17324A")); third = button(Color.TRANSPARENT, Color.WHITE);
        box.addView(big); box.addView(small); box.addView(house, new LinearLayout.LayoutParams(dp(230), dp(230))); box.addView(note);
        for (Button b : new Button[]{first, second, third}) { LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(dp(280), LinearLayout.LayoutParams.WRAP_CONTENT); p.topMargin = dp(12); box.addView(b, p); }
        ScrollView s = new ScrollView(this); s.setFillViewport(true); s.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{Color.parseColor("#123150"), Color.parseColor("#1D5877"), Color.parseColor("#1F6A86")})); s.addView(box);
        setContentView(s);
    }
}
