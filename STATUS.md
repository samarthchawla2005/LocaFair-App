# LocaFair — Status

## Complete in Codebase (ready for QA)
- Splash, 44 languages (`i18n.js` — 16 major languages translated, baaki English fallback ke saath), Buyer/Seller select, Sign up, Login, Logout, 4-step Mini Tour (custom mascot poses + alag Seller cartoon in `mascots.js`)
- Browsing bina login (home, search, category, Mandi Agmarknet toggle, scope filter, price list, local shops)
- Contribution form (`product` / `service` / `transport` + fare breakdown), login gate, duplicate & outlier checks, range sirf 5+ entries par
- Money tab (expenses with category bars, delete, Supabase sync when logged in + localStorage fallback)
- Seller Shop manager (create/edit shop, multi-select tags, add products, create/pause coupons & discounts)
- Shop Detail page (coupons copy, listed items, star ratings & reviews, buyer-seller chat, report & 5-strike auto-block)
- Seller Promotion form & Timeline preview (demo mode without payment)
- Profile edit & Location picker (manual + Browser/WebView GPS with Nominatim reverse geocoding)
- Supabase schema v3 with RLS (`supabase_schema.sql`)
- Android WebView project (`android/`) with uploaded app logo across all mipmap densities, Geolocation permission handler, and back-button navigation

## Pending — aapki taraf se (external accounts/keys)
1. Supabase SQL Editor mein `supabase_schema.sql` run karna (updated v3 schema)
2. Supabase Email auth settings verify karna
3. Android Studio mein `android/` open karke release signing / real phone QA karna
4. Play Store: developer account ($25) + privacy policy URL + Terms
5. Razorpay key id + secret (jab real seller billing enable karni ho)
6. Security: launch se pehle `dataGovKey` ko Supabase Edge Function proxy mein move karein
