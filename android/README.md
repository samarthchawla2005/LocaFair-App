# LocaFair Android build

1. Pehle web files copy karein: `node scripts/build-www.js` (ye `www/` banata hai).
2. `www/` ka poora content `android/app/src/main/assets/www/` mein copy karein.
3. Android Studio mein `android/` folder kholein (Open → select folder).
4. Gradle sync hone dein. Pehli baar internet chahiye.
5. Build → Build APK(s). APK `android/app/build/outputs/apk/debug/` mein milegi.

Notes:
- Supabase library CDN se load hogi, isliye phone par internet chahiye.
- App icon abhi default hai. Logo baad mein lagayenge.
- Play Store ke liye release signing aur $25 developer account chahiye (API_PENDING.md).
