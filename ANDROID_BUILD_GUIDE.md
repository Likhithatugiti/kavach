# How to Build the Kavach Android APK

This repo is pre-configured with **Capacitor** so the exact same Kavach UI (`public/`) compiles into a real installable **Android `.apk`** for any iQOO or Android phone.

> **Important note on the optional AI Rewrite button inside the APK:**  
> Inside the Android APK, all core features work **100% offline** on the phone (Evidence Mode, SHA-256 hash chain, Smart Triage, Case Packet PDF/print, First-Hour Guide in EN/HI/TE + Voice Read-Aloud, Quiet Mode, Pre-bunk, Leak Lock).  
> If you also want the optional **Rewrite Calmer (AI API)** button to work inside the APK, deploy `server.js` (e.g., on Render/Railway with `AI_CREDIT_API_KEY` set) and point the fetch call in `public/app.js` to your HTTPS URL (e.g. `https://your-kavach.onrender.com/api/rewrite-guidance`). **Never put your API key inside the APK or `public/` folder.**

---

## Option A — Build the APK in the Cloud (Easiest, No Android Studio Needed)

This repo includes `.github/workflows/build-apk.yml`, which builds `app-debug.apk` on GitHub's servers for free:

1. Create a **GitHub** repository (keep `.env.local` out of Git — `.gitignore` already protects it).
2. Upload/push all files from this `kavach-round2` folder (including the `.github/` folder) to the `main` branch.
3. Open your repo on GitHub → click the **Actions** tab.
4. Click **Build Kavach Android APK** → wait ~3–4 minutes for the green checkmark.
5. Scroll down to **Artifacts** → download **`kavach-debug-apk`**.
6. Unzip it to get `app-debug.apk`, copy it to your iQOO/Android phone, tap it, allow **Install unknown apps**, and install Kavach!

---

## Option B — Build the APK Locally (Android Studio)

If you have Node.js 18+ and Android Studio installed:

```bash
npm install
npm run android:init
npm run android:open
```

In Android Studio:
1. Wait for Gradle Sync to finish.
2. Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
3. Click **locate** in the notification to grab `android/app/build/outputs/apk/debug/app-debug.apk`.
4. Transfer to your phone (or run directly over USB debugging on your iQOO phone).

---

## Option C — Test Without Building First

```bash
npm install
npm test
npm start
```
Open `http://localhost:3000` (or `http://<YOUR_LAPTOP_IP>:3000` on your phone over the same Wi-Fi).
