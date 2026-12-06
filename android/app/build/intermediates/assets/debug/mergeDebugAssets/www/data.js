// ============================================================
// DEMO DATA ONLY. Layout aur flow test karne ke liye sample entries.
// Yeh genuine market prices NAHI hain. Har entry source:"demo" hai
// aur UI mein "Demo Data" badge dikhta hai.
// ============================================================
const PRICE_MIN_ENTRIES = 5;
const REPORT_BLOCK_LIMIT = 5;

const CATEGORIES = [
  {id:'grocery',en:'Grocery',hi:'राशन'},
  {id:'food',en:'Food',hi:'खाना'},
  {id:'transport',en:'Transport',hi:'परिवहन'},
  {id:'services',en:'Services',hi:'सेवाएँ'},
  {id:'clothing',en:'Clothing',hi:'कपड़े'},
  {id:'furniture',en:'Furniture',hi:'फ़र्नीचर'}
];
const EXPENSE_CATS = [
  {id:'food',en:'Food',hi:'खाना'},{id:'travel',en:'Travel',hi:'यात्रा'},
  {id:'shopping',en:'Shopping',hi:'खरीदारी'},{id:'services',en:'Services',hi:'सेवाएँ'},{id:'other',en:'Other',hi:'अन्य'}
];
const TAG_LIST = ['Transportation','Furniture','Clothing','Grocery','Food','Services','Electronics','Medical','Education','Other'];
const UNITS_TRANSPORT = ['Auto Rickshaw','E-Rickshaw','City Bus','Metro','Cab / Taxi','Bike Taxi','Shared Van'];
const REPORT_REASONS = ['Fake / Wrong Price','Duplicate / Spam','Shop Closed / Wrong Location','Misleading / Abusive'];

const SELLERS = [
  {id:'demo-s1',biz:'Demo Kirana Store',type:'Grocery',address:'12 Main Bazaar',city:'Demo City A',state:'Demo State',nb:'Demo Nagar',tags:['Grocery','Food'],isBlocked:false,reportCount:0,demo:true},
  {id:'demo-s2',biz:'Demo Auto Stand',type:'Transportation',address:'Station Gate 2',city:'Demo City A',state:'Demo State',nb:'Demo Station Road',tags:['Transportation'],isBlocked:false,reportCount:0,demo:true},
  {id:'demo-s3',biz:'Demo Salon',type:'Services',address:'Market Lane 4',city:'Demo City B',state:'Demo State',nb:'Demo Market',tags:['Services'],isBlocked:false,reportCount:0,demo:true}
];

const DEMO_COUPONS = [
  {id:'demo-c1',shopId:'demo-s1',code:'FAIR10',type:'pct',value:10,minSpend:200,desc:'10% off on pulses & grains (Demo)',active:true,demo:true},
  {id:'demo-c2',shopId:'demo-s3',code:'CUT20',type:'flat',value:20,minSpend:100,desc:'₹20 off on weekday haircut (Demo)',active:true,demo:true}
];

const DEMO_REVIEWS = [
  {id:'demo-r1',shopId:'demo-s1',userName:'Aarav (Demo)',rating:5,comment:'Saaf samaan aur sahi rate.',date:'2026-11-10',demo:true},
  {id:'demo-r2',shopId:'demo-s2',userName:'Meera (Demo)',rating:4,comment:'Meter aur fair price se chalte hain.',date:'2026-11-12',demo:true}
];

const DEMO_PROMOS = [
  {id:'demo-pr1',shopId:'demo-s1',productName:'Toor Dal (1 kg)',budgetPerDay:100,days:7,startDate:'2026-12-01',scope:'city',status:'demo_active',demo:true}
];

const PRODUCTS = [
  {id:'p1',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand A',qty:1,unit:'kg',price:150,currency:'INR',shop:'Demo Kirana Store',shopId:'demo-s1',city:'Demo City A',state:'Demo State',nb:'Demo Nagar',date:'2026-11-01',status:'unverified',source:'demo'},
  {id:'p2',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand B',qty:1,unit:'kg',price:162,currency:'INR',shop:'Demo Super Mart',shopId:null,city:'Demo City A',state:'Demo State',nb:'Demo Market',date:'2026-11-03',status:'unverified',source:'demo'},
  {id:'p3',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand A',qty:1,unit:'kg',price:145,currency:'INR',shop:'Demo Local Shop',shopId:null,city:'Demo City A',state:'Demo State',nb:'Demo Nagar',date:'2026-10-20',status:'unverified',source:'demo'},
  {id:'p4',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand C',qty:1,unit:'kg',price:158,currency:'INR',shop:'Demo Mall Store',shopId:null,city:'Demo City B',state:'Demo State',nb:'Demo Market',date:'2026-11-10',status:'unverified',source:'demo'},
  {id:'p5',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand A',qty:1,unit:'kg',price:152,currency:'INR',shop:'Demo Corner Shop',shopId:null,city:'Demo City B',state:'Demo State',nb:'Demo Lane',date:'2026-11-12',status:'unverified',source:'demo'},
  {id:'p6',kind:'product',name:'Toor Dal',cat:'grocery',brand:'Demo Brand B',qty:1,unit:'kg',price:170,currency:'INR',shop:'Demo Express Mart',shopId:null,city:'Demo City A',state:'Demo State',nb:'Demo Station Road',date:'2026-11-15',status:'unverified',source:'demo'},
  {id:'p7',kind:'product',name:'Mineral Water',cat:'grocery',brand:'Demo Brand C',qty:1,unit:'L',price:20,currency:'INR',shop:'Demo Paan Shop',shopId:null,city:'Demo City A',state:'Demo State',nb:'Demo Nagar',date:'2026-10-28',status:'unverified',source:'demo'},
  {id:'p8',kind:'transport',name:'Auto Rickshaw Ride',cat:'transport',brand:'',qty:5,unit:'km',price:35,currency:'INR',shop:'Demo Auto Stand',shopId:'demo-s2',city:'Demo City A',state:'Demo State',nb:'Demo Station Road',date:'2026-11-05',status:'unverified',source:'demo',transport:{vehicle:'Auto Rickshaw',start:'Demo Station',dest:'Demo Market',distance:5,base:25,extra:10,total:35}},
  {id:'p9',kind:'product',name:'Cutting Chai',cat:'food',brand:'',qty:1,unit:'cup',price:10,currency:'INR',shop:'Demo Tapri',shopId:null,city:'Demo City B',state:'Demo State',nb:'Demo Lane',date:'2026-11-07',status:'unverified',source:'demo'},
  {id:'p10',kind:'service',name:'Men Haircut',cat:'services',brand:'',qty:1,unit:'per visit',price:120,currency:'INR',shop:'Demo Salon',shopId:'demo-s3',city:'Demo City B',state:'Demo State',nb:'Demo Market',date:'2026-10-30',status:'unverified',source:'demo'}
];
