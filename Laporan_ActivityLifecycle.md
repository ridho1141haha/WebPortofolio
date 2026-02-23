# 📝 Laporan Project: Activity Lifecycle Android

**Project Name:** Activitylifecycle  
**Developer:** Ridho  
**Status:** ✅ Completed & Fixed  

---

## 🚀 Overview
Project ini bertujuan untuk mendemonstrasikan bagaimana **Activity Lifecycle** bekerja di Android. Kita punya dua Activity (`MainActivity` & `SecondActivity`) yang saling berkomunikasi dan mencatat log setiap kali terjadi perubahan state (lifecycle).

## 🛠️ Perbaikan yang Dilakukan

Gua udah beresin beberapa "penyakit" di kodingan awal biar app-nya lancar jaya:

1.  **Fix Syntax di SecondActivity**:
    *   Nambahin `import android.util.Log` biar fungsi log-nya nggak error.
    *   Benerin penulisan `log.d` jadi `Log.d` (case sensitive itu penting, cuy!).
    *   Nambahin `LOG_TAG` yang ketinggalan.
    *   Fix logic di `onRestart` yang tadinya manggil `super.onStop()` (salah server itu).
2.  **Simplifikasi Layout**:
    *   `activity_main.xml`: Dibuat clean cuma pake **1 button** buat pindah ke Activity 2.
    *   `activity_second.xml`: Ditambahin **1 button** buat balik ke MainActivity pake fungsi `finish()`.
3.  **Method Tambahan**:
    *   Implementasi `finishActivity()` di `SecondActivity.java` biar button-nya beneran bisa dipake buat balik.

---

## 📜 Penjelasan Activity Lifecycle

Biar lu makin jago, ini ringkasan apa yang terjadi pas lu klik button-nya:

| Method | Penjelasan Singkat |
| :--- | :--- |
| `onCreate()` | Dipanggil pas Activity pertama kali dibuat. Tempat buat setup UI. |
| `onStart()` | Activity mulai kelihatan di layar. |
| `onResume()` | Activity siap interaksi sama user. Ini state pas app lagi jalan. |
| `onPause()` | Activity mulai ketutup (misal ada pop-up atau pindah activity). |
| `onStop()` | Activity udah nggak kelihatan sama sekali. |
| `onRestart()` | Activity mau balik lagi setelah dari `onStop`. |
| `onDestroy()` | Activity bener-bener dimatiin sama sistem atau manual. |

---

## 🧪 Cara Cek Hasil
1.  Connect-in HP atau nyalain Emulator.
2.  Buka tab **Logcat** di Android Studio.
3.  Ketik `ActivityLifecycle` di bagian filter.
4.  Klik tombol "Pindah ke Activity 2", liat log-nya. Terus klik "Balik ke Main", liat urutan log-nya berubah.

---
**Tips**: Perhatiin pas lu pencet tombol Home atau Back, urutan lifecycle-nya beda-beda. Itu kunci buat bikin app yang nggak boros RAM! 🔥

*Dibuat dengan ❤️ oleh Antigravity (Gemini)*
