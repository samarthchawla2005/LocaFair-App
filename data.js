// ============================================================
// LocaFair demo data and constants
// ============================================================
// NOTE: The following constants are ALSO defined in app.js:
// - PRICE_MIN_ENTRIES, REPORT_BLOCK_LIMIT
// - CATEGORIES, EXPENSE_CATS, TAG_LIST, UNITS_TRANSPORT, SERVICE_UNITS, CURRENCIES
// Data.js constants take effect if loaded after app.js, otherwise app.js constants prevail.
// This file focuses on data entries and configurations.

// ============================================================
// INDIA CITIES (for location picker and mandi prices)
// ============================================================
const INDIA_CITIES = [
  {city:'New Delhi',state:'Delhi',nb:'Connaught Place'},
  {city:'Mumbai',state:'Maharashtra',nb:'Andheri West'},
  {city:'Bengaluru',state:'Karnataka',nb:'Indiranagar'},
  {city:'Jaipur',state:'Rajasthan',nb:'MI Road'},
  {city:'Varanasi',state:'Uttar Pradesh',nb:'Lanka'},
  {city:'Hyderabad',state:'Telangana',nb:'Banjara Hills'},
  {city:'Chennai',state:'Tamil Nadu',nb:'T. Nagar'},
  {city:'Kolkata',state:'West Bengal',nb:'Salt Lake'},
  {city:'Pune',state:'Maharashtra',nb:'Kothrud'},
  {city:'Ahmedabad',state:'Gujarat',nb:'Navrangpura'},
  {city:'Lucknow',state:'Uttar Pradesh',nb:'Hazratganj'}
];

// ============================================================
// REPORT REASONS
// ============================================================
const REPORT_REASONS = [
  'Fake / Wrong Price',
  'Vulgarity / Abusive Language',
  '18+ / Objectional Content',
  'Duplicate / Spam / Manipulated Report',
  'Shop Closed / Wrong Location'
];

// ============================================================
// BAD WORDS LIST (for content moderation)
// ============================================================
const BAD_WORDS = ['fuck','shit','bitch','asshole','porn','xxx','nude','sex18','madarchod','bhenchod','chutiya','gaandu','harami'];

// ============================================================
// SUBSCRIPTION PLANS (for seller promotions)
// ============================================================
const SUBSCRIPTION_PLANS = [
  {id:'starter',name:'Starter Boost',price:199,days:30,desc:'Nearby City visibility + up to 3 active promos'},
  {id:'pro',name:'Pro Seller',price:499,days:30,desc:'State-wide reach + unlimited promos & coupons'}
];

// ============================================================
// SELLERS (demo data)
// ============================================================
const SELLERS = [
  {id:'demo-s1',biz:'Demo Kirana Store',type:'Grocery',address:'12 Main Bazaar',city:'Demo City A',state:'Demo State',nb:'Demo Nagar',tags:['Grocery','Food'],isBlocked:false,reportCount:0,demo:true},
  {id:'demo-s2',biz:'Demo Auto Stand',type:'Transportation',address:'Station Gate 2',city:'Demo City A',state:'Demo State',nb:'Demo Station Road',tags:['Transportation'],isBlocked:false,reportCount:0,demo:true},
  {id:'demo-s3',biz:'Demo Salon',type:'Services',address:'Market Lane 4',city:'Demo City B',state:'Demo State',nb:'Demo Market',tags:['Services'],isBlocked:false,reportCount:0,demo:true}
];

// ============================================================
// DEMO COUPONS
// ============================================================
const DEMO_COUPONS = [
  {id:'demo-c1',shopId:'demo-s1',code:'FAIR10',type:'pct',value:10,minSpend:100,validUntil:'2027-12-31',desc:'10% off on pulses & grains (Demo)',active:true,demo:true},
  {id:'demo-c2',shopId:'demo-s3',code:'CUT20',type:'flat',value:20,minSpend:100,validUntil:'2027-12-31',desc:'₹20 off on weekday haircut (Demo)',active:true,demo:true}
];

// ============================================================
// DEMO REVIEWS
// ============================================================
const DEMO_REVIEWS = [
  {id:'demo-r1',shopId:'demo-s1',userName:'Aarav (Demo)',rating:5,comment:'Saaf samaan aur sahi rate.',date:'2026-11-10',demo:true},
  {id:'demo-r2',shopId:'demo-s2',userName:'Meera (Demo)',rating:4,comment:'Meter aur fair price se chalte hain.',date:'2026-11-12',demo:true}
];

// ============================================================
// DEMO PROMOS
// ============================================================
const DEMO_PROMOS = [
  {id:'demo-pr1',shopId:'demo-s1',productName:'Toor Dal (1 kg)',budgetPerDay:100,days:7,startDate:'2026-12-01',city:'Demo City A',state:'Demo State',nb:'Demo Nagar',scope:'city',status:'demo_active',demo:true}
];

// ============================================================
// MANDI MOCK DATA (fallback when API fails)
// ============================================================
const MANDI_MOCK_ENTRIES = [
  {id:'m1',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Local Brand',qty:1,unit:'kg',price:150,currency:'INR',shop:'Local Shop',city:'City A',state:'State',nb:'Nagar',tags:['Grocery'],date:'2026-11-01',status:'unverified',source:'demo',transport:null},
  {id:'m2',kind:'product',name:'Wheat',cat:'grocery',brand:'Fair Price Shop',qty:1,unit:'quintal (100 kg)',price:2100,currency:'INR',city:'City A',state:'State',nb:'Nagar',tags:['Grocery'],date:'2026-10-15',status:'unverified',source:'demo',transport:null},
  {id:'m3',kind:'product',name:'Rice',cat:'grocery',brand:'Local Brand',qty:1,unit:'quintal (100 kg)',price:3200,currency:'INR',city:'City B',state:'State',nb:'Market',tags:['Grocery'],date:'2026-11-05',status:'unverified',source:'demo',transport:null}
];

// ============================================================
// INITIAL CONTRIBUTIONS (empty by default, populated from DB or usage)
// ============================================================
const CONTRIBUTIONS = [];

// ============================================================
// INITIAL EXPENSES (empty by default)
// ============================================================
const EXPENSES = [];

// ============================================================
// APP CONSTANTS (also in app.js — this file's versions are overridden by app.js if loaded after)
// These are kept for compatibility or offline fallback
// ============================================================
const PRICE_MIN_ENTRIES = 5;
const REPORT_BLOCK_LIMIT = 5;

// ============================================================
// CATEGORIES (also in app.js)
// ============================================================
const CATEGORIES = [
  {id:'grocery',en:'Grocery',hi:'राशन'},
  {id:'food',en:'Food',hi:'खाना'},
  {id:'transport',en:'Transport',hi:'परिवहन'},
  {id:'services',en:'Services',hi:'सेवाएँ'},
  {id:'clothing',en:'Clothing',hi:'कपड़े'},
  {id:'furniture',en:'Furniture',hi:'फ़र्नीचर'}
];

// ============================================================
// EXPENSE CATEGORIES (also in app.js)
// ============================================================
const EXPENSE_CATS = [
  {id:'food',en:'Food',hi:'खाना'},{id:'travel',en:'Travel',hi:'यात्रा'},
  {id:'shopping',en:'Shopping',hi:'खरीदारी'},{id:'services',en:'Services',hi:'सेवाएँ'},{id:'other',en:'Other',hi:'अन्य'}
];

// ============================================================
// TAG LIST (also in app.js)
// ============================================================
const TAG_LIST = ['Transportation','Furniture','Clothing','Grocery','Food','Services','Electronics','Medical','Education','Other'];

// ============================================================
// UNITS TRANSPORT (also in app.js)
// ============================================================
const UNITS_TRANSPORT = ['Auto Rickshaw','E-Rickshaw','City Bus','Metro','Cab / Taxi','Bike Taxi','Shared Van'];

// ============================================================
// SERVICE UNITS (also in app.js)
// ============================================================
const SERVICE_UNITS = ['per visit','per hour','per item','per km','per day','per session'];

// ============================================================
// CURRENCIES (also in app.js)
// ============================================================
const CURRENCIES = [
  {code:'INR',sym:'₹',name:'INR (₹)'},{code:'USD',sym:'$',name:'USD ($)'},
  {code:'EUR',sym:'€',name:'EUR (€)'},{code:'GBP',sym:'£',name:'GBP (£)'},
  {code:'AED',sym:'د.إ',name:'AED'},{code:'JPY',sym:'¥',name:'JPY (¥)'}
];

// ============================================================
// End of data.js
// ============================================================