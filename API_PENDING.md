# LocaFair — Pending items (API / paid / keys chahiye)

Status legend: 🔴 = paid ya key zaroori, 🟡 = free hai par setup/verification baaki, 🟢 = free mein ho sakta hai (abhi bana rahe hain)

## Priority 1 — Real data aur core backend (free)
| # | Item | Free option | Status |
|---|---|---|---|
| 1 | Real mandi (wholesale) prices | data.gov.in API (Agmarknet source), free key. Resource ID aur limits verify karne hain | 🟡 |
| 2 | Retail prices | Community contributions + verified sellers (koi free bulk API nahi mila) | 🟢 (community) |
| 3 | Database, auth, storage, realtime | Supabase free tier (signup + key chahiye) | 🟡 |
| 4 | Push notifications | Firebase Cloud Messaging (free) | 🟡 |
| 5 | Maps / neighbourhood / reverse geocoding | OpenStreetMap Nominatim (free, rate-limited) ya OSM tiles | 🟡 |
| 6 | Device GPS | Browser Geolocation API (free, permission chahiye) | 🟢 |

## Priority 2 — Translation (free alternatives)
| # | Item | Free option | Status |
|---|---|---|---|
| 7 | 38+ languages ke translations | Google Translate free tier limited hai. Free option: LibreTranslate (self-host ya public instance, limits hain), ya community translation (contributors) | 🔴/🟡 |
| 8 | Human review of translations | Community volunteers | 🟢 (process) |

## Priority 3 — Payment aur seller billing (paid hi hai)
| # | Item | Option | Status |
|---|---|---|---|
| 9 | Seller subscription aur promotion payment | Razorpay (transaction fee, no monthly fee, KYC + keys). Koi free alternative nahi jo payment accept kare | 🔴 |
| 10 | Refunds, invoices | Razorpay ke saath | 🔴 |

## Priority 4 — Store aur deployment
| # | Item | Option | Status |
|---|---|---|---|
| 11 | Android APK / Play Store | Capacitor (free, aapke PC par build). Play Store developer account: one-time $25 fee | 🔴 (Play Store) / 🟢 (APK) |
| 12 | Hosting | Netlify / Vercel / GitHub Pages (free tier) | 🟢 |

## Abhi bana rahe hain (free, no API)
- Seller ke tags, products, shops, coupon codes, discounts, reviews, report aur 5-strike block (local logic, backend ke baad persist hoga)
- Contribution validation (duplicate, outlier, spam)
- Mini tour aur seller/user flows
- Demo data ("Demo Data" label ke saath)

## Keys jo aapse chahiye (jab ready hon)
1. data.gov.in API key
2. Supabase project URL aur anon key
3. Firebase config (FCM ke liye)
4. Razorpay key id aur secret (last mein)
5. Translation API ki key (agar paid option lena ho)
