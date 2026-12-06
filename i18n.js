// Translations: 75+ Indian & global languages listed with search.
// Core languages translated; baaki mein English fallback + "translation pending" note dikhta hai.
var LANG = (function () {
  try { return localStorage.getItem('lf_lang') || 'en'; } catch (e) { return 'en'; }
})();

const LANGS = [
  {code:'en',name:'English'},{code:'hi',name:'हिन्दी (Hindi)'},{code:'bn',name:'বাংলা (Bengali)'},{code:'ta',name:'தமிழ் (Tamil)'},
  {code:'te',name:'తెలుగు (Telugu)'},{code:'mr',name:'मराठी (Marathi)'},{code:'gu',name:'ગુજરાતી (Gujarati)'},{code:'kn',name:'ಕನ್ನಡ (Kannada)'},
  {code:'ml',name:'മലയാളം (Malayalam)'},{code:'pa',name:'ਪੰਜਾਬੀ (Punjabi)'},{code:'or',name:'ଓଡ଼ିଆ (Odia)'},{code:'as',name:'অসমীয়া (Assamese)'},
  {code:'ur',name:'اردو (Urdu)'},{code:'ne',name:'नेपाली (Nepali)'},{code:'sa',name:'संस्कृतम् (Sanskrit)'},{code:'kok',name:'कोंकणी (Konkani)'},
  {code:'mai',name:'मैथिली (Maithili)'},{code:'sd',name:'سنڌي (Sindhi)'},{code:'ks',name:'कॉशुर (Kashmiri)'},{code:'doi',name:'डोगरी (Dogri)'},
  {code:'mni',name:'মৈতৈলোন্ (Manipuri)'},{code:'brx',name:'बड़ो (Bodo)'},{code:'sat',name:'ᱥᱟᱱᱛᱟᱲᱤ (Santali)'},
  {code:'bho',name:'भोजपुरी (Bhojpuri)'},{code:'raj',name:'राजस्थानी (Rajasthani)'},{code:'har',name:'हरियाणवी (Haryanvi)'},
  {code:'tcy',name:'ತುಳು (Tulu)'},{code:'kha',name:'Khasi'},{code:'lus',name:'Mizo'},{code:'si',name:'සිංහල (Sinhala)'},
  {code:'es',name:'Español (Spanish)'},{code:'fr',name:'Français (French)'},{code:'de',name:'Deutsch (German)'},
  {code:'ar',name:'العربية (Arabic)'},{code:'zh',name:'中文 (Chinese)'},{code:'yue',name:'廣東話 (Cantonese)'},
  {code:'ja',name:'日本語 (Japanese)'},{code:'ko',name:'한국어 (Korean)'},{code:'ru',name:'Русский (Russian)'},
  {code:'pt',name:'Português (Portuguese)'},{code:'it',name:'Italiano (Italian)'},{code:'tr',name:'Türkçe (Turkish)'},
  {code:'nl',name:'Nederlands (Dutch)'},{code:'pl',name:'Polski (Polish)'},{code:'uk',name:'Українська (Ukrainian)'},
  {code:'sv',name:'Svenska (Swedish)'},{code:'no',name:'Norsk (Norwegian)'},{code:'da',name:'Dansk (Danish)'},
  {code:'fi',name:'Suomi (Finnish)'},{code:'el',name:'Ελληνικά (Greek)'},{code:'cs',name:'Čeština (Czech)'},
  {code:'ro',name:'Română (Romanian)'},{code:'hu',name:'Magyar (Hungarian)'},{code:'he',name:'עברית (Hebrew)'},
  {code:'fa',name:'فارسی (Persian)'},{code:'ps',name:'پښتو (Pashto)'},{code:'my',name:'မြန်မာ (Burmese)'},
  {code:'th',name:'ไทย (Thai)'},{code:'vi',name:'Tiếng Việt (Vietnamese)'},{code:'km',name:'ភាសាខ្មែរ (Khmer)'},
  {code:'lo',name:'ລາວ (Lao)'},{code:'id',name:'Bahasa Indonesia'},{code:'ms',name:'Bahasa Melayu (Malay)'},
  {code:'tl',name:'Tagalog / Filipino'},{code:'sw',name:'Kiswahili (Swahili)'},{code:'am',name:'አማርኛ (Amharic)'},
  {code:'yo',name:'Yorùbá'},{code:'ha',name:'Hausa'},{code:'zu',name:'isiZulu'},
  {code:'af',name:'Afrikaans'},{code:'mn',name:'Монгол (Mongolian)'},{code:'kk',name:'Қазақша (Kazakh)'},
  {code:'uz',name:'Oʻzbekcha (Uzbek)'},{code:'ka',name:'ქართული (Georgian)'},{code:'hy',name:'Հայերեն (Armenian)'}
];

const TRANSLATED_LANGS = new Set(['en','hi','bn','ta','te','mr','gu','kn','ml','pa','ur','es','fr','de','ar','pt']);

const T = {
  tagline:{
    en:'Know the Local Price. Pay the Fair Price.',
    hi:'स्थानीय कीमत जानिए। उचित कीमत दीजिए।',
    bn:'স্থানীয় দাম জানুন। ন্যায্য দাম দিন।',
    ta:'உள்ளூர் விலையை அறிந்து நியாயமான விலை செலுத்துங்கள்.',
    te:'స్థానిక ధర తెలుసుకోండి. న్యాయమైన ధర చెల్లించండి.',
    mr:'स्थानिक किंमत जाणून घ्या. योग्य किंमत द्या.',
    gu:'સ્થાનિક ભાવ જાણો. યોગ્ય કિંમત ચૂકવો.',
    kn:'ಸ್ಥಳೀಯ ಬೆಲೆ ತಿಳಿಯಿರಿ. ನ್ಯಾಯಯುತ ಬೆಲೆ ಪಾವತಿಸಿ.',
    ml:'പ്രാദേശിക വില അറിയൂ. ന്യായമായ വില നൽകൂ.',
    pa:'ਸਥਾਨਕ ਕੀਮਤ ਜਾਣੋ। ਵਾਜਬ ਕੀਮਤ ਦਿਓ।',
    ur:'مقامی قیمت جانیں۔ مناسب قیمت ادا کریں۔',
    es:'Conoce el precio local. Paga el precio justo.',
    fr:'Connaissez le prix local. Payez le juste prix.',
    de:'Kenne den lokalen Preis. Zahle den fairen Preis.',
    ar:'اعرف السعر المحلي. ادفع السعر العادل.',
    pt:'Conheça o preço local. Pague o preço justo.'
  },
  start:{en:'Start',hi:'शुरू करें',bn:'শুরু করুন',ta:'தொடங்கு',te:'ప్రారంభించు',mr:'सुरू करा',gu:'શરૂ કરો',kn:'ಪ್ರಾರಂಭಿಸಿ',ml:'ആരംഭിക്കുക',pa:'ਸ਼ੁਰੂ ਕਰੋ',ur:'شروع کریں',es:'Comenzar',fr:'Commencer',de:'Starten',ar:'ابدأ',pt:'Começar'},
  chooseLang:{en:'Choose your language',hi:'अपनी भाषा चुनें',bn:'আপনার ভাষা বেছে নিন',ta:'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',te:'మీ భాషను ఎంచుకోండి',mr:'तुमची भाषा निवडा',gu:'તમારી ભાષા પસંદ કરો',kn:'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',ml:'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക',pa:'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ',ur:'اپنی زبان منتخب کریں',es:'Elige tu idioma',fr:'Choisissez votre langue',de:'Sprache wählen',ar:'اختر لغتك',pt:'Escolha seu idioma'},
  chooseRole:{en:'Who are you?',hi:'आप कौन हैं?',bn:'আপনি কে?',ta:'நீங்கள் யார்?',te:'మీరు ఎవరు?',mr:'तुम्ही कोण आहात?',gu:'તમે કોણ છો?',kn:'ನೀವು ಯಾರು?',ml:'നിങ്ങൾ ആരാണ്?',pa:'ਤੁਸੀਂ ਕੌਣ ਹੋ?',ur:'آپ کون ہیں؟',es:'¿Quién eres?',fr:'Qui êtes-vous ?',de:'Wer bist du?',ar:'من أنت؟',pt:'Quem é você?'},
  user:{en:'Buyer / Traveller',hi:'ग्राहक / यात्री',bn:'ক্রেতা / ভ্রমণকারী',ta:'வாங்குபவர் / பயணி',te:'కొనుగోలుదారు / ప్రయాణికుడు',mr:'खरेदीदार / प्रवासी',gu:'ખરીદનાર / મુસાફર',kn:'ಖರೀದಿದಾರ / ಪ್ರಯಾಣಿಕ',ml:'വാങ്ങുന്നയാൾ / യാത്രക്കാരൻ',pa:'ਖਰੀਦਦਾਰ / ਯਾਤਰੀ',ur:'خریدار / مسافر',es:'Comprador / Viajero',fr:'Acheteur / Voyageur',de:'Käufer / Reisender',ar:'مشتري / مسافر',pt:'Comprador / Viajante'},
  seller:{en:'Seller / Shop owner',hi:'विक्रेता / दुकानदार',bn:'বিক্রেতা / দোকানদার',ta:'விற்பனையாளர் / கடைக்காரர்',te:'విక్రేత / దుకాణదారుడు',mr:'विक्रेता / दुकानदार',gu:'વિક્રેતા / દુકાનદાર',kn:'ಮಾರಾಟಗಾರ / ಅಂಗಡಿಯವರು',ml:'വിൽപ്പനക്കാരൻ / കടയുടമ',pa:'ਵਿਕਰੇਤਾ / ਦੁਕਾਨਦਾਰ',ur:'فروخت کنندہ / دکاندار',es:'Vendedor / Tienda',fr:'Vendeur / Commerçant',de:'Verkäufer / Laden',ar:'بائع / صاحب متجر',pt:'Vendedor / Lojista'},
  roleUserDesc:{en:'Check local prices, compare, track expenses',hi:'कीमतें देखें, तुलना करें, खर्च संभालें',bn:'দাম দেখুন, তুলনা করুন, খরচ ট্র্যাক করুন',ta:'விலைகளைப் பார்த்து, ஒப்பிட்டு, செலவைக் கண்காணிக்கவும்',te:'ధరలు చూడండి, పోల్చండి, ఖర్చులు ట్రాక్ చేయండి',mr:'किमती पहा, तुलना करा, खर्च नोंदवा',gu:'ભાવ જુઓ, સરખામણી કરો, ખર્ચ ટ્રેક કરો',kn:'ಬೆಲೆ ನೋಡಿ, ಹೋಲಿಸಿ, ವೆಚ್ಚ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',ml:'വിലകൾ കാണുക, താരതമ്യം ചെയ്യുക, ചെലവ് ട്രാക്ക് ചെയ്യുക',pa:'ਕੀਮਤਾਂ ਵੇਖੋ, ਤੁਲਨਾ ਕਰੋ, ਖਰਚੇ ਸੰਭਾਲੋ',ur:'قیمتیں دیکھیں، موازنہ کریں، اخراجات ٹریک کریں',es:'Consulta precios, compara y controla gastos',fr:'Comparez les prix et suivez vos dépenses',de:'Preise vergleichen und Ausgaben verfolgen',ar:'تحقق من الأسعار وقارن وتتبع مصاريفك',pt:'Veja preços, compare e controle gastos'},
  roleSellerDesc:{en:'Same app + promote shop, tags, coupons & offers',hi:'समान ऐप + दुकान, टैग, कूपन और प्रमोशन संभालें',bn:'একই অ্যাপ + দোকান, ট্যাগ, কুপন ও প্রচার পরিচালনা করুন',ta:'அதே ஆப் + கடை, டேக், கூப்பன் & விளம்பரம்',te:'అదే యాప్ + దుకాణం, ట్యాగ్‌లు, కూపన్లు & ప్రమోషన్లు',mr:'समान ॲप + दुकान, टॅग, कूपन व प्रमोशन',gu:'સમાન ઍપ + દુકાન, ટૅગ, કૂપન અને પ્રમોશન',kn:'ಅದೇ ಆ್ಯಪ್ + ಅಂಗಡಿ, ಟ್ಯಾಗ್, ಕೂಪನ್ ಮತ್ತು ಪ್ರಚಾರ',ml:'ഒരേ ആപ്പ് + കട, ടാഗ്, കൂപ്പൺ, പ്രൊമോഷൻ',pa:'ਉਹੀ ਐਪ + ਦੁਕਾਨ, ਟੈਗ, ਕੂਪਨ ਤੇ ਪ੍ਰਮੋਸ਼ਨ',ur:'وہی ایپ + دکان، ٹیگز، کوپن اور پروموشنز',es:'Misma app + promociona tienda y cupones',fr:'Même app + gérez boutique, tags et coupons',de:'Gleiche App + Shop, Tags, Coupons & Promos',ar:'نفس التطبيق + أدر متجرك وعروضك',pt:'Mesmo app + gerencie loja, tags e cupons'},
  continue:{en:'Continue',hi:'आगे बढ़ें',bn:'এগিয়ে যান',ta:'தொடரவும்',te:'కొనసాగించు',mr:'पुढे जा',gu:'આગળ વધો',kn:'ಮುಂದುವರಿಸಿ',ml:'തുടരുക',pa:'ਅੱਗੇ ਵਧੋ',ur:'جاری رکھیں',es:'Continuar',fr:'Continuer',de:'Weiter',ar:'متابعة',pt:'Continuar'},
  signup:{en:'Sign up',hi:'साइन अप',bn:'সাইন আপ',ta:'பதிவு செய்',te:'సైన్ అప్',mr:'साइन अप',gu:'સાઇન અપ',kn:'ಸೈನ್ ਅੱਪ',ml:'സൈൻ അപ്പ്',pa:'ਸਾਈਨ ਅੱਪ',ur:'سائن اپ',es:'Registrarse',fr:"S'inscrire",de:'Registrieren',ar:'إنشاء حساب',pt:'Cadastrar'},
  name:{en:'Full name',hi:'पूरा नाम',bn:'পুরো নাম',ta:'முழு பெயர்',te:'పూర్తి పేరు',mr:'पूर्ण नाव',gu:'પૂરું નામ',kn:'ಪೂರ್ಣ ಹೆಸರು',ml:'പൂർണ്ണ പേര്',pa:'ਪੂਰਾ ਨਾਮ',ur:'پورا نام',es:'Nombre completo',fr:'Nom complet',de:'Vollständiger Name',ar:'الاسم الكامل',pt:'Nome completo'},
  email:{en:'Email',hi:'ईमेल',bn:'ইমেইল',ta:'மின்னஞ்சல்',te:'ఇమెయిల్',mr:'ईमेल',gu:'ઇમેઇલ',kn:'ಇಮೇಲ್',ml:'ഇമെയിൽ',pa:'ਈਮੇਲ',ur:'ای میل',es:'Correo',fr:'E-mail',de:'E-Mail',ar:'البريد الإلكتروني',pt:'E-mail'},
  password:{en:'Password (min 6)',hi:'पासवर्ड (कम से कम 6)',bn:'পাসওয়ার্ড (কমপক্ষে ৬)',ta:'கடவுச்சொல் (குறைந்தது 6)',te:'పాస్‌వర్డ్ (కనీసం 6)',mr:'पासवर्ड (किमान 6)',gu:'પાસવર્ડ (ઓછામાં ઓછા 6)',kn:'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6)',ml:'പാസ്‌വേഡ് (കുറഞ്ഞത് 6)',pa:'ਪਾਸਵਰਡ (ਘੱਟੋ-ਘੱਟ 6)',ur:'پاس ورڈ (کم از کم 6)',es:'Contraseña (mín. 6)',fr:'Mot de passe (min 6)',de:'Passwort (min. 6)',ar:'كلمة المرور (6 أحرف على الأقل)',pt:'Senha (mín. 6)'},
  bizName:{en:'Business name',hi:'व्यवसाय का नाम',bn:'ব্যবসার নাম',ta:'வணிகப் பெயர்',te:'వ్యాపార పేరు',mr:'व्यवसायाचे नाव',gu:'વ્યવસાયનું નામ',kn:'ವ್ಯಾಪಾರದ ಹೆಸರು',ml:'ബിസിനസ്സ് പേര്',pa:'ਕਾਰੋਬਾਰ ਦਾ ਨਾਮ',ur:'کاروبار کا نام',es:'Nombre del negocio',fr:"Nom de l'entreprise",de:'Geschäftsname',ar:'اسم النشاط التجاري',pt:'Nome do negócio'},
  bizType:{en:'Business type',hi:'व्यवसाय का प्रकार',bn:'ব্যবসার ধরন',ta:'வணிக வகை',te:'వ్యాపార రకం',mr:'व्यवसायाचा प्रकार',gu:'વ્યવસાયનો પ્રકાર',kn:'ವ್ಯಾಪಾರದ ಪ್ರಕಾರ',ml:'ബിസിനസ്സ് തരം',pa:'ਕਾਰੋਬਾਰ ਦੀ ਕਿਸਮ',ur:'کاروبار کی قسم',es:'Tipo de negocio',fr:"Type d'entreprise",de:'Branche',ar:'نوع النشاط',pt:'Tipo de negócio'},
  bizAddr:{en:'Shop address',hi:'दुकान का पता',bn:'দোকানের ঠিকানা',ta:'கடை முகவரி',te:'దుకాణం చిరునామా',mr:'दुकानाचा पत्ता',gu:'દુકાનનું સરનામું',kn:'ಅಂಗಡಿ ವಿಳಾಸ',ml:'കടയുടെ വിലാസം',pa:'ਦੁਕਾਨ ਦਾ ਪਤਾ',ur:'دکان کا پتہ',es:'Dirección de la tienda',fr:'Adresse du magasin',de:'Geschäftsadresse',ar:'عنوان المتجر',pt:'Endereço da loja'},
  home:{en:'Home',hi:'होम',bn:'হোম',ta:'முகப்பு',te:'హోమ్',mr:'होम',gu:'હોम',kn:'ಮುಖಪುಟ',ml:'ഹോം',pa:'ਹੋਮ',ur:'ہوم',es:'Inicio',fr:'Accueil',de:'Start',ar:'الرئيسية',pt:'Início'},
  search:{en:'Search',hi:'खोजें',bn:'খুঁজুন',ta:'தேடு',te:'వెతుకు',mr:'शोधा',gu:'શોધો',kn:'ಹುಡುಕಿ',ml:'തിരയുക',pa:'ਖੋਜੋ',ur:'تلاش کریں',es:'Buscar',fr:'Rechercher',de:'Suchen',ar:'بحث',pt:'Buscar'},
  add:{en:'Contribute',hi:'योगदान',bn:'যোগ দিন',ta:'பங்களி',te:'సహకరించు',mr:'योगदान',gu:'યોગદાન',kn:'ಕೊಡುಗೆ',ml:'പങ്കിടുക',pa:'ਯੋਗਦਾਨ',ur:'شامل کریں',es:'Contribuir',fr:'Contribuer',de:'Beitragen',ar:'ساهم',pt:'Contribuir'},
  money:{en:'Money',hi:'पैसा',bn:'খরচ',ta:'பணம்',te:'డబ్బు',mr:'खर्च',gu:'પૈસા',kn:'ಹಣ',ml:'പണം',pa:'ਪੈਸਾ',ur:'اخراجات',es:'Gastos',fr:'Dépenses',de:'Ausgaben',ar:'المصاريف',pt:'Gastos'},
  me:{en:'Me',hi:'मैं',bn:'আমি',ta:'நான்',te:'నేను',mr:'मी',gu:'હું',kn:'ನಾನು',ml:'ഞാൻ',pa:'ਮੈਂ',ur:'میں',es:'Yo',fr:'Moi',de:'Ich',ar:'أنا',pt:'Eu'},
  promoted:{en:'Promoted',hi:'प्रमोटेड',bn:'প্রমোটেড',ta:'விளம்பரம்',te:'ప్రమోటెడ్',mr:'प्रमोटेड',gu:'પ્રમોટેડ',kn:'ಪ್ರಚಾರ',ml:'പ്രൊമോട്ട്',pa:'ਪ੍ਰਮੋਟਡ',ur:'پروموٹڈ',es:'Promocionado',fr:'Sponsorisé',de:'Beworben',ar:'مروّج',pt:'Promovido'},
  demo:{en:'Demo Data',hi:'डेमो डेटा',bn:'ডেমো ডেটা',ta:'டெமோ தரவு',te:'డెమో డేటా',mr:'डेमो डेटा',gu:'ડેમો ડેટા',kn:'ಡೆಮೊ ಡೇಟಾ',ml:'ഡെമോ ഡാറ്റ',pa:'ਡੈਮੋ ਡੇਟਾ',ur:'ڈیمو ڈیٹا',es:'Datos Demo',fr:'Données Démo',de:'Demodaten',ar:'بيانات تجريبية',pt:'Dados Demo'},
  unverified:{en:'Unverified Community Report',hi:'अप्रमाणित सामुदायिक रिपोर्ट',bn:'অযাচাইকৃত কমিউনিটি রিপোর্ট',ta:'சரிபார்க்கப்படாத சமூகப் பதிவு',te:'ధృవీకరించని కమ్యూనిటీ నివేదిక',mr:'अप्रमाणित समुदाय अहवाल',gu:'અપ્રમાણિત સમુદાય અહેवाल',kn:'ಪರಿಶೀಲಿಸದ ಸಮುದಾಯ ವರದಿ',ml:'പരിശോധിക്കാത്ത കമ്മ്യൂണിറ്റി റിപ്പോർട്ട്',pa:'ਅਣ-ਤਸਦੀਕ ਕਮਿਊਨਿਟੀ ਰਿਪੋਰਟ',ur:'غیر تصدیق شدہ کمیونٹی رپورٹ',es:'Reporte no verificado',fr:'Rapport non vérifié',de:'Ungeprüfter Bericht',ar:'تقرير مجتمعي غير موثق',pt:'Relato não verificado'},
  range:{en:'Typical range',hi:'सामान्य रेंज',bn:'সাধারণ পরিসর',ta:'சராசரி வரம்பு',te:'సాధారణ పరిధి',mr:'सामान्य श्रेणी',gu:'સામાન્ય શ્રેણી',kn:'ಸಾಮಾನ್ಯ ಶ್ರೇಣಿ',ml:'സാധാരണ പരിധി',pa:'ਆਮ ਰੇਂਜ',ur:'عام رینج',es:'Rango típico',fr:'Fourchette typique',de:'Typischer Bereich',ar:'النطاق المعتاد',pt:'Faixa típica'},
  notEnough:{en:'Need 5+ entries for range',hi:'रेंज के लिए अभी पर्याप्त डेटा नहीं है',bn:'পরিসরের জন্য ৫+ এন্ট্রি দরকার',ta:'வரம்பிற்கு 5+ பதிவுகள் தேவை',te:'పరిధికి 5+ ఎంట్రీలు అవసరం',mr:'श्रेणीसाठी ५+ नोंदी हव्यात',gu:'શ્રેણી માટે ૫+ એન્ટ્રી જરૂરી',kn:'ಶ್ರೇಣಿಗಾಗಿ 5+ ನಮೂದುಗಳು ಬೇಕು',ml:'പരിധിക്കായി 5+ എൻട്രികൾ വേണം',pa:'ਰੇਂਜ ਲਈ 5+ ਐਂਟਰੀਆਂ ਚਾਹੀਦੀਆਂ',ur:'رینج کے لیے 5+ اندراجات درکار ہیں',es:'Faltan datos (mín. 5)',fr:'5+ entrées requises',de:'5+ Einträge nötig',ar:'مطلوب 5+ إدخالات للنطاق',pt:'Mín. 5 registros para faixa'},
  compare:{en:'Compare prices',hi:'कीमतों की तुलना',bn:'দাম তুলনা করুন',ta:'விலைகளை ஒப்பிடு',te:'ధరలను పోల్చండి',mr:'किमतींची तुलना करा',gu:'ભાવની સરખામણી કરો',kn:'ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿ',ml:'വിലകൾ താരതമ്യം ചെയ്യുക',pa:'ਕੀਮਤਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ',ur:'قیمتوں کا موازنہ کریں',es:'Comparar precios',fr:'Comparer les prix',de:'Preise vergleichen',ar:'قارن الأسعار',pt:'Comparar preços'},
  expenses:{en:'Expenses',hi:'खर्च',bn:'খরচ',ta:'செலவுகள்',te:'ఖర్చులు',mr:'खर्च',gu:'ખર્ચ',kn:'ವೆಚ್ಚಗಳು',ml:'ചെലവുകൾ',pa:'ਖਰਚੇ',ur:'اخراجات',es:'Gastos',fr:'Dépenses',de:'Ausgaben',ar:'المصاريف',pt:'Gastos'},
  addExp:{en:'Add expense',hi:'खर्च जोड़ें',bn:'খরচ যোগ করুন',ta:'செலவைச் சேர்',te:'ఖర్చు జోడించు',mr:'खर्च जोडा',gu:'ખર્ચ ઉમેરો',kn:'ವೆಚ್ಚ ಸೇರಿಸಿ',ml:'ചെലവ് ചേർക്കുക',pa:'ਖਰਚਾ ਜੋੜੋ',ur:'خرچ شامل کریں',es:'Añadir gasto',fr:'Ajouter une dépense',de:'Ausgabe hinzufügen',ar:'أضف مصروف',pt:'Adicionar gasto'},
  total:{en:'Total spent',hi:'कुल खर्च',bn:'মোট খরচ',ta:'மொத்த செலவு',te:'మొత్తం ఖర్చు',mr:'एकूण खर्च',gu:'કુલ ખર્ચ',kn:'ಒಟ್ಟು ವೆಚ್ಚ',ml:'ആകെ ചെലവ്',pa:'ਕੁੱਲ ਖਰਚ',ur:'کل خرچ',es:'Total gastado',fr:'Total dépensé',de:'Gesamtausgaben',ar:'إجمالي الإنفاق',pt:'Total gasto'},
  amount:{en:'Amount',hi:'राशि',bn:'পরিমাণ',ta:'தொகை',te:'మొత్తం',mr:'रक्कम',gu:'રકમ',kn:'ಮೊತ್ತ',ml:'തുക',pa:'ਰਕਮ',ur:'رقم',es:'Monto',fr:'Montant',de:'Betrag',ar:'المبلغ',pt:'Valor'},
  noData:{en:'No data yet',hi:'अभी कोई डेटा नहीं',bn:'এখনো কোনো ডেটা নেই',ta:'தரவு இன்னும் இல்லை',te:'ఇంకా డేటా లేదు',mr:'अजून डेटा नाही',gu:'હજી કોઈ ડેટા નથી',kn:'ಇನ್ನೂ ಡೇಟಾ ಇಲ್ಲ',ml:'ഡാറ്റ ഇതുവരെ ഇല്ല',pa:'ਹਜੇ ਕੋਈ ਡੇਟਾ ਨਹੀਂ',ur:'ابھی کوئی ڈیٹا نہیں',es:'Sin datos aún',fr:'Aucune donnée',de:'Noch keine Daten',ar:'لا توجد بيانات بعد',pt:'Sem dados ainda'},
  submit:{en:'Submit',hi:'जमा करें',bn:'জমা দিন',ta:'சமர்ப்பி',te:'సమర్పించు',mr:'सबमिट करा',gu:'સબમિટ કરો',kn:'ಸಲ್ಲಿಸಿ',ml:'സമർപ്പിക്കുക',pa:'ਜਮ੍ਹਾਂ ਕਰੋ',ur:'جمع کریں',es:'Enviar',fr:'Envoyer',de:'Absenden',ar:'إرسال',pt:'Enviar'},
  notes:{en:'Additional notes (optional)',hi:'अतिरिक्त नोट्स (वैकल्पिक)',bn:'অতিরিক্ত নোট (ঐচ্ছিক)',ta:'கூடுதல் குறிப்புகள்',te:'అదనపు గమనికలు',mr:'अतिरिक्त टिपा',gu:'વધારાની નોંધ',kn:'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ',ml:'കൂടുതൽ കുറിപ്പുകൾ',pa:'ਹੋਰ ਨੋਟ',ur:'اضافی نوٹس',es:'Notas adicionales',fr:'Notes supplémentaires',de:'Zusätzliche Notizen',ar:'ملاحظات إضافية',pt:'Notas adicionais'},
  product:{en:'Product',hi:'उत्पाद',bn:'পণ্য',ta:'பொருள்',te:'ఉత్పత్తి',mr:'उत्पादन',gu:'ઉત્પાદન',kn:'ಉತ್ಪನ್ನ',ml:'ഉൽപ്പന്നം',pa:'ਉਤਪਾਦ',ur:'مصنوعات',es:'Producto',fr:'Produit',de:'Produkt',ar:'منتج',pt:'Produto'},
  service:{en:'Service',hi:'सेवा',bn:'সেবা',ta:'சேவை',te:'సేవ',mr:'सेवा',gu:'સેવા',kn:'ಸೇವೆ',ml:'സേവനം',pa:'ਸੇਵਾ',ur:'سروس',es:'Servicio',fr:'Service',de:'Dienstleistung',ar:'خدمة',pt:'Serviço'},
  transport:{en:'Transportation',hi:'परिवहन',bn:'পরিবহন',ta:'போக்குவரத்து',te:'రవాణా',mr:'वाहतूक',gu:'પરિવहन',kn:'ಸಾರಿಗೆ',ml:'ഗതാഗതം',pa:'ਆਵਾਜਾਈ',ur:'نقل و حمل',es:'Transporte',fr:'Transport',de:'Transport',ar:'نقل',pt:'Transporte'},
  price:{en:'Price paid / observed',hi:'चुकाई / देखी गई कीमत',bn:'দেওয়া / দেখা দাম',ta:'செலுத்திய / பார்த்த விலை',te:'చెల్లించిన / చూసిన ధర',mr:'दिलेली / पाहिलेली किंमत',gu:'ચૂકવેલ / જોયેલ કિંમત',kn:'ಪಾವತಿಸಿದ / ನೋಡಿದ ಬೆಲೆ',ml:'നൽകിയ / കണ്ട വില',pa:'ਦਿੱਤੀ / ਵੇਖੀ ਕੀਮਤ',ur:'ادا کی گئی / دیکھی گئی قیمت',es:'Precio pagado',fr:'Prix payé',de:'Gezahlter Preis',ar:'السعر المدفوع',pt:'Preço pago'},
  shop:{en:'Shop / service-provider name',hi:'दुकान / सेवा प्रदाता का नाम',bn:'দোকান / সেবাদাতার নাম',ta:'கடை / வழங்குநர் பெயர்',te:'దుకాణం / ప్రొవైడర్ పేరు',mr:'दुकान / प्रदाता नाव',gu:'દુકાન / પ્રદાતાનું નામ',kn:'ಅಂಗಡಿ / ಸೇವಾ ಹೆಸರು',ml:'കട / ദാതാവിന്റെ പേര്',pa:'ਦੁਕਾਨ / ਪ੍ਰਦਾਤਾ ਦਾ ਨਾਮ',ur:'دکان / فراہم کنندہ کا نام',es:'Tienda / proveedor',fr:'Boutique / prestataire',de:'Geschäft / Anbieter',ar:'اسم المتجر / المزود',pt:'Nome da loja'},
  state:{en:'State',hi:'राज्य',bn:'রাজ্য',ta:'மாநிலம்',te:'రాష్ట్రం',mr:'राज्य',gu:'રાજ્ય',kn:'ರಾಜ್ಯ',ml:'സംസ്ഥാനം',pa:'ਰਾਜ',ur:'ریاست',es:'Estado',fr:'État',de:'Bundesland',ar:'الولاية',pt:'Estado'},
  city:{en:'City',hi:'शहर',bn:'শহর',ta:'நகரம்',te:'నగరం',mr:'शहर',gu:'શહેર',kn:'ನಗರ',ml:'നഗരം',pa:'ਸ਼ਹਿਰ',ur:'شہر',es:'Ciudad',fr:'Ville',de:'Stadt',ar:'المدينة',pt:'Cidade'},
  date:{en:'Date of purchase / observation',hi:'खरीद / देखने की तारीख',bn:'কেনা / দেখার তারিখ',ta:'வாங்கிய / பார்த்த தேதி',te:'కొనుగోలు / చూసిన తేదీ',mr:'खरेदीची तारीख',gu:'ખરીદીની તારીખ',kn:'ಖರೀದಿ ದಿನಾಂಕ',ml:'വാങ്ങിയ തീയതി',pa:'ਖਰੀਦ ਦੀ ਮਿਤੀ',ur:'خریداری کی تاریخ',es:'Fecha',fr:'Date',de:'Datum',ar:'التاريخ',pt:'Data'},
  saved:{en:'Saved. Shown with "Unverified Community Report" badge.',hi:'सेव हो गया। यह "अप्रमाणित सामुदायिक रिपोर्ट" लेबल के साथ दिखेगा।',bn:'সংরক্ষিত। "অযাচাইকৃত" ব্যাজ সহ দেখাবে।',ta:'சேமிக்கப்பட்டது. சரிபார்க்கப்படாதது எனக் காட்டும்.',te:'సేవ్ అయింది. ధృవీకరించని బ్యాడ్జ్‌తో చూపుతుంది.',mr:'जतन झाले. "अप्रमाणित" लेबलसह दिसेल.',gu:'સેવ થયું. "અપ્રમાણિત" બેજ સાથે દેખાશે.',kn:'ಉಳಿಸಲಾಗಿದೆ. ಪರಿಶೀಲಿಸದ ಬ್ಯಾಡ್ಜ್‌ನೊಂದಿಗೆ ಕಾಣಿಸುತ್ತದೆ.',ml:'സേവ് ചെയ്തു. സ്ഥിരീകരിക്കാത്തത് എന്ന ലേബലിൽ കാണാം.',pa:'ਸੰਭਾਲਿਆ ਗਿਆ।',ur:'محفوظ ہو گیا۔',es:'Guardado como No verificado.',fr:'Enregistré (Non vérifié).',de:'Gespeichert (Ungeprüft).',ar:'تم الحفظ (غير موثق).',pt:'Salvo (Não verificado).'},
  settings:{en:'Settings',hi:'सेटिंग्स',bn:'সেটিংস',ta:'அமைப்புகள்',te:'సెట్టింగులు',mr:'सेटिंग्ज',gu:'સેટિંગ્સ',kn:'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',ml:'ക്രമീകരണങ്ങൾ',pa:'ਸੈਟਿੰਗਾਂ',ur:'ترتیبات',es:'Ajustes',fr:'Paramètres',de:'Einstellungen',ar:'الإعدادات',pt:'Configurações'},
  language:{en:'Language',hi:'भाषा',bn:'ভাষা',ta:'மொழி',te:'భాష',mr:'भाषा',gu:'ભાષા',kn:'ಭಾಷೆ',ml:'ഭാഷ',pa:'ਭਾਸ਼ਾ',ur:'زبان',es:'Idioma',fr:'Langue',de:'Sprache',ar:'اللغة',pt:'Idioma'},
  switchRole:{en:'Switch role / Logout',hi:'भूमिका बदलें / लॉगआउट',bn:'ভূমিকা পরিবর্তন / লগআউট',ta:'பங்கை மாற்று / வெளியேறு',te:'పాత్ర మార్చు / లాగౌట్',mr:'भूमिका बदला / लॉगआउट',gu:'ભૂમિકા બદલો / લોગઆઉટ',kn:'ಪಾತ್ರ ಬದಲಿಸಿ / ಲಾಗ್ಔಟ್',ml:'റോൾ മാറ്റുക / ലോഗൗട്ട്',pa:'ਭੂਮਿਕਾ ਬਦਲੋ / ਲੌਗਆਉਟ',ur:'کردار بدلیں / لاگ آؤٹ',es:'Cambiar rol / Salir',fr:'Changer de rôle / Déconnexion',de:'Rolle wechseln / Abmelden',ar:'تبديل الدور / خروج',pt:'Trocar papel / Sair'},
  tourNext:{en:'Next',hi:'आगे',bn:'পরবর্তী',ta:'அடுத்து',te:'తరువాత',mr:'पुढे',gu:'આગળ',kn:'ಮುಂದೆ',ml:'അടുത്തത്',pa:'ਅੱਗੇ',ur:'اگلا',es:'Siguiente',fr:'Suivant',de:'Weiter',ar:'التالي',pt:'Próximo'},
  tourSkip:{en:'Skip',hi:'छोड़ें',bn:'এড়িয়ে যান',ta:'தவிர்',te:'దాటవేయి',mr:'वगळा',gu:'છોડો',kn:'ಬಿಟ್ಟುಬಿಡಿ',ml:'ഒഴിവാക്കുക',pa:'ਛੱਡੋ',ur:'چھوڑیں',es:'Saltar',fr:'Passer',de:'Überspringen',ar:'تخطي',pt:'Pular'},
  tourDone:{en:"Let's go!",hi:'चलिए!',bn:'চলুন!',ta:'போகலாம்!',te:'వెళ్దాం!',mr:'चला!',gu:'ચાલો!',kn:'ಹೋಗೋಣ!',ml:'പോകാം!',pa:'ਚੱਲੀਏ!',ur:'چلیں!',es:'¡Vamos!',fr:'C’est parti !',de:'Los geht’s!',ar:'لنبدأ!',pt:'Vamos lá!'},
  skipPending:{en:'translation pending',hi:'अनुवाद बाकी है'},
  scopeNb:{en:'Neighbourhood',hi:'इलाका',bn:'পাড়া',ta:'பகுதி',te:'ప్రాంతం',mr:'परिसर',gu:'વિસ્તાર',kn:'ಪ್ರದೇಶ',ml:'പ്രദേശം',pa:'ਇਲਾਕਾ',ur:'علاقہ',es:'Barrio',fr:'Quartier',de:'Viertel',ar:'الحي',pt:'Bairro'},
  scopeCity:{en:'City',hi:'शहर',bn:'শহর',ta:'நகரம்',te:'నగరం',mr:'शहर',gu:'શહેર',kn:'ನಗರ',ml:'നഗരം',pa:'ਸ਼ਹਿਰ',ur:'شہر',es:'Ciudad',fr:'Ville',de:'Stadt',ar:'المدينة',pt:'Cidade'},
  scopeState:{en:'State',hi:'राज्य',bn:'রাজ্য',ta:'மாநிலம்',te:'రాష్ట్రం',mr:'राज्य',gu:'રાજ્ય',kn:'ರಾಜ್ಯ',ml:'സംസ്ഥാനം',pa:'ਰਾਜ',ur:'ریاست',es:'Estado',fr:'État',de:'Land',ar:'الولاية',pt:'Estado'},
  scopeAll:{en:'All India',hi:'पूरा भारत',bn:'সারা ভারত',ta:'அனைத்தும்',te:'అన్నీ',mr:'संपूर्ण भारत',gu:'સમગ્ર ભારત',kn:'ಎಲ್ಲಾ',ml:'എല്ലാം',pa:'ਸਾਰਾ ਭਾਰਤ',ur:'پورا بھارت',es:'Todo',fr:'Tout',de:'Alle',ar:'الكل',pt:'Tudo'},
  profile:{en:'Profile',hi:'प्रोफ़ाइल',bn:'প্রোফাইল',ta:'சுயவிவரம்',te:'ప్రొఫైల్',mr:'प्रोफाइल',gu:'પ્રોફાઇલ',kn:'ಪ್ರೊಫೈಲ್',ml:'പ്രൊഫൈൽ',pa:'ਪ੍ਰੋਫਾਈਲ',ur:'پروفائل',es:'Perfil',fr:'Profil',de:'Profil',ar:'الملف الشخصي',pt:'Perfil'},
  reviews:{en:'Reviews',hi:'समीक्षाएँ',bn:'রিভিউ',ta:'மதிப்புரைகள்',te:'సమీక్షలు',mr:'पुनरावलोकने',gu:'સમીક્ષાઓ',kn:'ವಿಮರ್ಶೆಗಳು',ml:'അവലോകനങ്ങൾ',pa:'ਸਮੀਖਿਆਵਾਂ',ur:'تبصرے',es:'Reseñas',fr:'Avis',de:'Bewertungen',ar:'التقييمات',pt:'Avaliações'},
  chat:{en:'Chat',hi:'चैट',bn:'চ্যাট',ta:'அரட்டை',te:'చాట్',mr:'चॅट',gu:'ચેટ',kn:'ಚಾಟ್',ml:'ചാറ്റ്',pa:'ਚੈਟ',ur:'چیٹ',es:'Chat',fr:'Discussion',de:'Chat',ar:'محادثة',pt:'Chat'},
  coupons:{en:'Coupons & Discounts',hi:'कूपन और छूट',bn:'কুপন ও ছাড়',ta:'கூப்பன்கள் & தள்ளுபடி',te:'కూపన్లు & తగ్గింపు',mr:'कूपन आणि सवलत',gu:'કૂપન અને ડિસ્કાઉન્ટ',kn:'ಕೂಪನ್ ಮತ್ತು ರಿಯಾಯಿತಿ',ml:'കൂപ്പണുകളും കിഴിവും',pa:'ਕੂਪਨ ਤੇ ਛੋਟ',ur:'کوپن اور ڈسکاؤنٹ',es:'Cupones',fr:'Coupons',de:'Coupons',ar:'الكوبونات',pt:'Cupons'},
  report:{en:'Report',hi:'रिपोर्ट करें',bn:'রিপোর্ট করুন',ta:'புகார் செய்',te:'నివేదించు',mr:'तक्रार करा',gu:'રિપોર્ટ કરો',kn:'ವರದಿ ಮಾಡಿ',ml:'റിപ്പോർട്ട് ചെയ്യുക',pa:'ਰਿਪੋਰਟ ਕਰੋ',ur:'رپورٹ کریں',es:'Reportar',fr:'Signaler',de:'Melden',ar:'إبلاغ',pt:'Denunciar'},
  currency:{en:'Currency',hi:'मुद्रा',bn:'মুদ্রা',ta:'நாணயம்',te:'కరెన్సీ',mr:'चलन',gu:'ચલણ',kn:'ಕರೆನ್ಸಿ',ml:'കറൻസി',pa:'ਮੁਦਰਾ',ur:'کرنسی',es:'Moneda',fr:'Devise',de:'Währung',ar:'العملة',pt:'Moeda'},
  shopLoc:{en:'Shop location / landmark',hi:'दुकान की जगह / पता',bn:'দোকানের অবস্থান',ta:'கடை இடம்',te:'దుకాణం స్థలం',mr:'दुकानाचे ठिकाण',gu:'દુકાનનું સ્થળ',kn:'ಅಂಗಡಿ ಸ್ಥಳ',ml:'കടയുടെ സ്ഥലം',pa:'ਦੁਕਾਨ ਦੀ ਥਾਂ',ur:'دکان کا مقام',es:'Ubicación de la tienda',fr:'Lieu de la boutique',de:'Ladenstandort',ar:'موقع المتجر',pt:'Local da loja'}
};

function t(k) {
  const e = T[k];
  if (!e) return k;
  return e[LANG] || e.en;
}
function isTranslated(code) { return TRANSLATED_LANGS.has(code); }
