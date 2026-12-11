const express = require('express');
const router = express.Router();
const { readData } = require('../data/dbHelper');

const STATE_ALIASES = {
  'Karnataka': ['karnataka', 'bengaluru', 'bangalore', 'mysuru', 'mysore', 'kannada', 'yuva nidhi', 'gruha lakshmi', 'bhagyalakshmi', 'vidyasiri', 'yashasvini', 'ಕರ್ನಾಟಕ', 'ಬೆಂಗಳೂರು', 'ಮೈಸೂರು', 'कर्नाटक'],
  'Kerala': ['kerala', 'thiruvananthapuram', 'trivandrum', 'kochi', 'cochin', 'malayalam', 'karunya', 'kudumbashree', 'snehapoorvam', 'vidyakiranam', 'കേരളം', 'കേരള', 'കൊച്ചി', 'केरल'],
  'Tamil Nadu': ['tamil nadu', 'tamilnadu', 'chennai', 'madurai', 'coimbatore', 'tamil', 'pudhumai penn', 'tamil pudhalvan', 'cmchis', 'naan mudhalvan', 'kalaignar', 'தமிழ்நாடு', 'சென்னை', 'तमिलनाडु'],
  'Andhra Pradesh': ['andhra pradesh', 'andhra', 'amaravati', 'visakhapatnam', 'vijayawada', 'tirupati', 'amma vodi', 'thalliki vandanam', 'aarogyasri', 'ntr bharosa', 'deepam', 'ఆంధ్రప్రదేశ్', 'ఆంధ్ర', 'आंध्र प्रदेश'],
  'Telangana': ['telangana', 'hyderabad', 'warangal', 'rythu', 'kalyana lakshmi', 'dalit bandhu', 'aasara', 'indiramma', 'mahalakshmi', 'తెలంగాణ', 'హైదరాబాద్', 'तेलंगाना'],
  'Puducherry': ['puducherry', 'pondicherry', 'karaikal', 'perunthalaivar', 'புதுச்சேரி', 'पुडुचेरी'],
  'Central': ['central', 'india', 'national', 'pm ', 'pm-', 'pradhan mantri', 'modi', 'union government', 'ayushman', 'mudra', 'ujjwala', 'surya ghar', 'vishwakarma', 'sukanya', 'केंद्र', 'ಕೇಂದ್ರ', 'மத்திய', 'కేంద్ర', 'കേന്ദ്ര', 'आयुष्मान', 'मुद्रा', 'उज्ज्वला', 'सुकन्या', 'विश्वकर्मा', 'पीएम किसान']
};

const STOP_WORDS = new Set([
  'what', 'which', 'who', 'whom', 'whose', 'where', 'when', 'why', 'how',
  'is', 'are', 'was', 'were', 'am', 'be', 'been', 'being',
  'do', 'does', 'did', 'can', 'could', 'would', 'should', 'will', 'shall',
  'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from',
  'and', 'or', 'but', 'if', 'about', 'tell', 'me', 'give', 'show', 'find',
  'scheme', 'schemes', 'yojana', 'thittam', 'program', 'programme', 'government', 'govt',
  'available', 'benefits', 'benefit', 'eligibility', 'eligible', 'documents',
  'document', 'apply', 'procedure', 'details', 'info', 'information', 'please',
  'needed', 'required', 'require', 'want', 'know', 'i', 'my', 'we', 'our'
]);

const CATEGORY_KEYWORDS = {
  'Education': ['student', 'college', 'school', 'scholarship', 'degree', 'study', 'education', 'tuition', 'hostel', 'laptop', 'breakfast', 'ವಿದ್ಯಾರ್ಥಿ', 'ಶಿಕ್ಷಣ', 'மாணவர்', 'கல்வி', 'విద్యార్థి', 'విద్య', 'വിദ്യാർത്ഥി', 'छात्र', 'छात्रवृत्ति', 'शिक्षा'],
  'Agriculture': ['farmer', 'agriculture', 'crop', 'kisan', 'rythu', 'raitha', 'krishi', 'farm', 'ರೈತ', 'ಕೃಷಿ', 'விவசாயி', 'வேளாண்மை', 'రైతు', 'వ్యవసాయం', 'കർഷക', 'किसान', 'कृषि'],
  'Women Empowerment': ['women', 'woman', 'girl', 'mother', 'mahila', 'widow', 'marriage', 'daughter', 'female', 'lady', 'ladies', 'lpg', 'gas', 'bus', 'ಮಹಿಳೆ', 'ಹೆಣ್ಣು', 'பெண்', 'மகளிர்', 'మహిళ', 'സ്ത്രീ', 'महिला'],
  'Healthcare': ['health', 'healthcare', 'hospital', 'medical', 'treatment', 'insurance', 'ayushman', 'aarogyasri', 'karunya', 'surgery', 'medicine', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ', 'ಆಯುಷ್ಮಾನ್', 'மருத்துவம்', 'சுகாதாரம்', 'ஆயுஷ்மான்', 'ఆరోగ్యం', 'ആരോഗ്യം', 'ആയുഷ്മാൻ', 'स्वास्थ्य', 'बीमा', 'आयुष्मान'],
  'Housing': ['house', 'housing', 'home', 'awas', 'shelter', 'solar', 'illam', 'indlu', 'ಮನೆ', 'ವಸತಿ', 'வீடு', 'ఇల్లు', 'വീട്', 'आवास', 'घर'],
  'Employment': ['unemployed', 'employment', 'job', 'skill', 'youth', 'yuva', 'loan', 'business', 'startup', 'vendor', 'artisan', 'stipend', 'mudra', 'ಉದ್ಯೋಗ', 'ಸಾಲ', 'வேலை', 'கடன்', 'ఉపాధి', 'రుణం', 'തൊഴിൽ', 'रोजगार', 'ऋण'],
  'Social Welfare': ['senior', 'elderly', 'old age', 'pension', 'disabled', 'disability', 'divyang', 'ration', 'bpl', 'electricity', 'power', 'ಪಿಂಚಣಿ', 'ವಿದ್ಯುತ್', 'ஓய்வூதியம்', 'పెన్షన్', 'പെൻഷൻ', 'पेंशन']
};

const LOCALIZED_STRINGS = {
  en: {
    greeting: "Namaste! I am **SahayBot**, your South India & Central Government Welfare Assistant. Ask me in English or your regional language about schemes in Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana, Puducherry, or Central Government.",
    notFound: (q) => `I could not find a verified scheme directly matching "${q}" in our South India & Central database. Try mentioning a state or category (student, farmer, women, health, housing, pension).`,
    foundHeader: (count, state) => `Found **${count} verified scheme(s)**${state ? ` in **${state}**` : ''} matching your query:`,
    docsTitle: (name, state) => `**Required Documents for ${name} (${state}):**`,
    applyTitle: (name, state) => `**How to Apply for ${name} (${state}):**`,
    eligTitle: (name, state) => `**Eligibility for ${name} (${state}):**`,
    benTitle: (name, state) => `**Benefits of ${name} (${state}):**`,
    portalLabel: 'Official Portal', deptLabel: 'Department', targetLabel: 'Target Group', amountLabel: 'Benefit Amount',
    defaultPrompts: ["What schemes are available for students in Karnataka?", "Farmer schemes in Telangana", "Documents required for Ayushman Bharat", "Women welfare schemes in Tamil Nadu"]
  },
  kn: {
    greeting: "ನಮಸ್ಕಾರ! ನಾನು **ಸಹಾಯ್‌ಬಾಟ್**, ದಕ್ಷಿಣ ಭಾರತ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಸಹಾಯಕ. ಕರ್ನಾಟಕ, ಕೇರಳ, ತಮಿಳುನಾಡು, ಆಂಧ್ರಪ್ರದೇಶ, ತೆಲಂಗಾಣ, ಪುದುಚೇರಿ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ.",
    notFound: (q) => `"${q}" ಕುರಿತು ಯೋಜನೆಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ನಿಖರ ಮಾಹಿತಿ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ರಾಜ್ಯದ ಹೆಸರು ಅಥವಾ ವಿದ್ಯಾರ್ಥಿ, ರೈತ, ಮಹಿಳೆ, ಆರೋಗ್ಯ, ಪಿಂಚಣಿ ಎಂದು ಕೇಳಿ.`,
    foundHeader: (count, state) => `ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ **${count} ಅಧಿಕೃತ ಯೋಜನೆಗಳು**${state ? ` (${state})` : ''} ಕಂಡುಬಂದಿವೆ:`,
    docsTitle: (name, state) => `**${name} (${state}) ಯೋಜನೆಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳು:**`,
    applyTitle: (name, state) => `**${name} (${state}) ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ:**`,
    eligTitle: (name, state) => `**${name} (${state}) ಅರ್ಹತಾ ನಿಯಮಗಳು:**`,
    benTitle: (name, state) => `**${name} (${state}) ಯೋಜನೆಯ ಪ್ರಯೋಜನಗಳು:**`,
    portalLabel: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್', deptLabel: 'ಇಲಾಖೆ', targetLabel: 'ಅರ್ಹ ಗುಂಪು', amountLabel: 'ಪ್ರಯೋಜನದ ಮೊತ್ತ',
    defaultPrompts: ["ಕರ್ನಾಟಕದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಯಾವ ಯೋಜನೆಗಳಿವೆ?", "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳು", "ಕರ್ನಾಟಕ ರೈತ ಯೋಜನೆಗಳು", "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ವಿಮೆ"]
  },
  ta: {
    greeting: "வணக்கம்! நான் **சஹாய்பாட்**, தென்னிந்தியா மற்றும் மத்திய அரசு நலத்திட்ட உதவியாளர். தமிழ்நாடு, கர்நாடகா, கேரளா, ஆந்திரா, தெலுங்கானா, புதுச்சேரி மற்றும் மத்திய அரசு திட்டங்கள் பற்றி கேளுங்கள்.",
    notFound: (q) => `"${q}" தொடர்பான திட்டம் கிடைக்கவில்லை. மாநிலம் அல்லது மாணவர், விவசாயி, பெண்கள், மருத்துவம் என குறிப்பிட்டு கேளுங்கள்.`,
    foundHeader: (count, state) => `உங்கள் கேள்விக்கு பொருத்தமான **${count} அரசு திட்டங்கள்**${state ? ` (${state})` : ''} கண்டறியப்பட்டன:`,
    docsTitle: (name, state) => `**${name} (${state}) திட்டத்திற்கு தேவையான ஆவணங்கள்:**`,
    applyTitle: (name, state) => `**${name} (${state}) விண்ணப்பிக்கும் முறை:**`,
    eligTitle: (name, state) => `**${name} (${state}) தகுதி விதிகள்:**`,
    benTitle: (name, state) => `**${name} (${state}) திட்டத்தின் பயன்கள்:**`,
    portalLabel: 'அதிகாரப்பூர்வ தளம்', deptLabel: 'துறை', targetLabel: 'பயனாளிகள்', amountLabel: 'உதவித் தொகை',
    defaultPrompts: ["தமிழ்நாட்டில் பெண்களுக்கான திட்டங்கள் என்ன?", "புதுமைப் பெண் திட்ட ஆவணங்கள்", "விவசாயிகளுக்கான நலத்திட்டங்கள்", "ஆயுஷ்மான் பாரத் மருத்துவ காப்பீடு"]
  },
  te: {
    greeting: "నమస్కారం! నేను **సహాయ్‌బాట్**, దక్షిణ భారతదేశం మరియు కేంద్ర ప్రభుత్వ సంక్షేమ పథకాల సహాయకుడిని. ఆంధ్రప్రదేశ్, తెలంగాణ, కర్ణాటక, కేరళ, తమిళనాడు మరియు కేంద్ర పథకాల గురించి అడగండి.",
    notFound: (q) => `"${q}" కు సంబంధించిన పథకం కనుగొనబడలేదు. దయచేసి రాష్ట్రం పేరు లేదా విద్యార్థి, రైతు, మహిళ, ఆరోగ్యం అని అడగండి.`,
    foundHeader: (count, state) => `మీ ప్రశ్నకు సరిపోయే **${count} ప్రభుత్వ పథకాలు**${state ? ` (${state})` : ''} లభించాయి:`,
    docsTitle: (name, state) => `**${name} (${state}) పథకానికి అవసరమైన పత్రాలు:**`,
    applyTitle: (name, state) => `**${name} (${state}) దరఖాస్తు విధానం:**`,
    eligTitle: (name, state) => `**${name} (${state}) అర్హత నియమాలు:**`,
    benTitle: (name, state) => `**${name} (${state}) ప్రయోజనాలు:**`,
    portalLabel: 'అధికారిక పోర్టల్', deptLabel: 'విభాగం', targetLabel: 'లబ్ధిదారులు', amountLabel: 'ప్రయోజన మొత్తం',
    defaultPrompts: ["తెలంగాణలో రైతులకు ఉన్న పథకాలు ఏవి?", "ఆంధ్రప్రదేశ్ విద్యార్థి పథకాలు", "ఆయుష్మాన్ భారత్ పత్రాలు", "మహిళా సంక్షేమ పథకాలు"]
  },
  ml: {
    greeting: "നമസ്കാരം! ഞാൻ **സഹായ്‌ബോട്ട്**, ദക്ഷിണേന്ത്യൻ സംസ്ഥാനങ്ങളിലെയും കേന്ദ്ര സർക്കാരിലെയും ക്ഷേമ പദ്ധതികളുടെ സഹായിയാണ്.",
    notFound: (q) => `"${q}" എന്നതുമായി പൊരുത്തപ്പെടുന്ന പദ്ധതി കണ്ടെത്താനായില്ല.`,
    foundHeader: (count, state) => `നിങ്ങളുടെ ചോദ്യത്തിന് അനുയോജ്യമായ **${count} സർക്കാർ പദ്ധതികൾ**${state ? ` (${state})` : ''} കണ്ടെത്തി:`,
    docsTitle: (name, state) => `**${name} (${state}) പദ്ധതിക്ക് ആവശ്യമായ രേഖകൾ:**`,
    applyTitle: (name, state) => `**${name} (${state}) അപേക്ഷിക്കേണ്ട വിധം:**`,
    eligTitle: (name, state) => `**${name} (${state}) യോഗ്യതാ മാനദണ്ഡങ്ങൾ:**`,
    benTitle: (name, state) => `**${name} (${state}) ആനുകൂല്യങ്ങൾ:**`,
    portalLabel: 'ഔദ്യോഗിക പോർട്ടൽ', deptLabel: 'വകുപ്പ്', targetLabel: 'ഗുണഭോക്താക്കൾ', amountLabel: 'ആനുകൂല്യ തുക',
    defaultPrompts: ["കേരളത്തിലെ ആരോഗ്യ ഇൻഷുറൻസ് പദ്ധതികൾ", "വിദ്യാർത്ഥികൾക്കുള്ള സ്കോളർഷിപ്പുകൾ", "ആയുഷ്മാൻ ഭാരത് രേഖകൾ", "കർഷക ക്ഷേമ പദ്ധതികൾ"]
  },
  hi: {
    greeting: "नमस्ते! मैं **सहायबॉट** हूँ, दक्षिण भारत और केंद्र सरकार की जनकल्याणकारी योजनाओं का सहायक।",
    notFound: (q) => `"${q}" के लिए कोई सटीक योजना नहीं मिली। कृपया राज्य का नाम या श्रेणी लिखकर पूछें।`,
    foundHeader: (count, state) => `आपके प्रश्न से संबंधित **${count} सरकारी योजनाएं**${state ? ` (${state})` : ''} मिली हैं:`,
    docsTitle: (name, state) => `**${name} (${state}) के लिए आवश्यक दस्तावेज़:**`,
    applyTitle: (name, state) => `**${name} (${state}) के लिए आवेदन कैसे करें:**`,
    eligTitle: (name, state) => `**${name} (${state}) के लिए पात्रता:**`,
    benTitle: (name, state) => `**${name} (${state}) के लाभ:**`,
    portalLabel: 'आधिकारिक पोर्टल', deptLabel: 'विभाग', targetLabel: 'लक्षित समूह', amountLabel: 'लाभ राशि',
    defaultPrompts: ["कर्नाटक में छात्रों के लिए योजनाएं", "आयुष्मान भारत के लिए आवश्यक दस्तावेज़", "तेलंगाना में किसानों की योजनाएं", "केंद्र सरकार की महिला योजनाएं"]
  }
};

const TERM_TRANSLATIONS = {
  kn: { 'Karnataka': 'ಕರ್ನಾಟಕ', 'Kerala': 'ಕೇರಳ', 'Tamil Nadu': 'ತಮಿಳುನಾಡು', 'Andhra Pradesh': 'ಆಂಧ್ರಪ್ರದೇಶ', 'Telangana': 'ತೆಲಂಗಾಣ', 'Puducherry': 'ಪುದುಚೇರಿ', 'Central': 'ಕೇಂದ್ರ ಸರ್ಕಾರ', 'Aadhaar Card': 'ಆಧಾರ್ ಕಾರ್ಡ್', 'Ration Card': 'ಪಡಿತರ ಚೀಟಿ', 'Bank Passbook': 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'Bank Account': 'ಬ್ಯಾಂಕ್ ಖಾತೆ', 'Income Certificate': 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'Caste Certificate': 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'Domicile Certificate': 'ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ', 'Residence Certificate': 'ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ', 'Birth Certificate': 'ಜನನ ಪ್ರಮಾಣಪತ್ರ', '/ month': ' ಪ್ರತಿ ತಿಂಗಳು', '/ year': ' ಪ್ರತಿ ವರ್ಷ', 'Lakh': 'ಲಕ್ಷ', 'Free': 'ಉಚಿತ' },
  ta: { 'Karnataka': 'கர்நாடகா', 'Kerala': 'கேரளா', 'Tamil Nadu': 'தமிழ்நாடு', 'Andhra Pradesh': 'ஆந்திரப் பிரதேசம்', 'Telangana': 'தெலுங்கானா', 'Puducherry': 'புதுச்சேரி', 'Central': 'மத்திய அரசு', 'Aadhaar Card': 'ஆதார் அட்டை', 'Ration Card': 'ரேஷன் அட்டை', 'Bank Passbook': 'வங்கி கணக்கு புத்தகம்', 'Bank Account': 'வங்கி கணக்கு', 'Income Certificate': 'வருமான சான்றிதழ்', 'Caste Certificate': 'சாதி சான்றிதழ்', 'Domicile Certificate': 'இருப்பிடச் சான்றிதழ்', 'Residence Certificate': 'இருப்பிடச் சான்றிதழ்', 'Birth Certificate': 'பிறப்பு சான்றிதழ்', '/ month': ' மாதத்திற்கு', '/ year': ' ஆண்டிற்கு', 'Lakh': 'லட்சம்', 'Free': 'இலவசம்' },
  te: { 'Karnataka': 'కర్ణాటక', 'Kerala': 'కేరళ', 'Tamil Nadu': 'తమిళనాడు', 'Andhra Pradesh': 'ఆంధ్రప్రదేశ్', 'Telangana': 'తెలంగాణ', 'Puducherry': 'పుదుచ్చేరి', 'Central': 'కేంద్ర ప్రభుత్వం', 'Aadhaar Card': 'ఆధార్ కార్డు', 'Ration Card': 'రేషన్ కార్డు', 'Bank Passbook': 'బ్యాంక్ పాస్‌బుక్', 'Bank Account': 'బ్యాంక్ ఖాతా', 'Income Certificate': 'ఆదాయ ధృవీకరణ పత్రం', 'Caste Certificate': 'కుల ధృవీకరణ పత్రం', 'Domicile Certificate': 'నివాస ధృవీకరణ పత్రం', 'Residence Certificate': 'నివాస ధృవీకరణ పత్రం', 'Birth Certificate': 'జనన ధృవీకరణ పత్రం', '/ month': ' నెలకు', '/ year': ' సంవత్సరానికి', 'Lakh': 'లక్ష', 'Free': 'ఉచిత' },
  ml: { 'Karnataka': 'കർണാടക', 'Kerala': 'കേരളം', 'Tamil Nadu': 'തമിഴ്നാട്', 'Andhra Pradesh': 'ആന്ധ്രാപ്രദേശ്', 'Telangana': 'തെലങ്കാന', 'Puducherry': 'പുതുച്ചേരി', 'Central': 'കേന്ദ്ര സർക്കാർ', 'Aadhaar Card': 'ആധാർ കാർഡ്', 'Ration Card': 'റേഷൻ കാർഡ്', 'Bank Passbook': 'ബാങ്ക് പാസ്ബുക്ക്', 'Bank Account': 'ബാങ്ക് അക്കൗണ്ട്', 'Income Certificate': 'വരുമാന സർട്ടിഫിക്കറ്റ്', 'Caste Certificate': 'ജാതി സർട്ടിഫിക്കറ്റ്', 'Domicile Certificate': 'താമസ സർട്ടിഫിക്കറ്റ്', 'Residence Certificate': 'താമസ സർട്ടിഫിക്കറ്റ്', 'Birth Certificate': 'ജനന സർട്ടിഫിക്കറ്റ്', '/ month': ' മാസവും', '/ year': ' വർഷം', 'Lakh': 'ലക്ഷം', 'Free': 'സൗജന്യം' },
  hi: { 'Karnataka': 'कर्नाटक', 'Kerala': 'केरल', 'Tamil Nadu': 'तमिलनाडु', 'Andhra Pradesh': 'आंध्र प्रदेश', 'Telangana': 'तेलंगाना', 'Puducherry': 'पुडुचेरी', 'Central': 'केंद्र सरकार', 'Aadhaar Card': 'आधार कार्ड', 'Ration Card': 'राशन कार्ड', 'Bank Passbook': 'बैंक पासबुक', 'Bank Account': 'बैंक खाता', 'Income Certificate': 'आय प्रमाण पत्र', 'Caste Certificate': 'जाति प्रमाण पत्र', 'Domicile Certificate': 'निवास प्रमाण पत्र', 'Residence Certificate': 'निवास प्रमाण पत्र', 'Birth Certificate': 'जन्म प्रमाण पत्र', '/ month': ' प्रति माह', '/ year': ' प्रति वर्ष', 'Lakh': 'लाख', 'Free': 'मुफ़्त' }
};

function localizeTerm(text, langCode) {
  if (!text || langCode === 'en' || !TERM_TRANSLATIONS[langCode]) return text;
  let out = String(text);
  for (const [eng, loc] of Object.entries(TERM_TRANSLATIONS[langCode])) {
    out = out.split(eng).join(loc);
  }
  return out;
}

function normalizeToken(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

function detectState(q) {
  for (const [stateName, aliases] of Object.entries(STATE_ALIASES)) {
    if (aliases.some(a => q.includes(a))) return stateName;
  }
  return null;
}

function detectIntent(q) {
  if (/(document|documents|paper|papers|aadhaar|certificate|proof|required doc|ದಾಖಲೆ|ஆவண|పత్రాలు|రേഖ|दस्तावेज़|कागजात)/i.test(q)) return 'documents';
  if (/(how to apply|apply|procedure|process|steps|register|registration|portal|website|ಅರ್ಜಿ|விண்ணப்ப|దరఖాస్తు|അപേക്ഷ|आवेदन)/i.test(q)) return 'apply';
  if (/(eligib|who can apply|qualify|criteria|age limit|income limit|ಅರ್ಹತೆ|தகுதி|అర్హత|യോഗ്യത|पात्रता)/i.test(q)) return 'eligibility';
  if (/(how much|amount|benefit|money|subsidy|grant|pension|stipend|ಲಾಭ|ಮೊತ್ತ|பயன்|தொகை|ప్రయోజనం|ആനുകൂല്യം|लाभ|राशि)/i.test(q)) return 'benefits';
  return 'general';
}

router.post('/query', (req, res) => {
  try {
    const { query, lang } = req.body;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Query string is required.' });
    }

    const langShort = (lang || 'en').toLowerCase().split('-')[0];
    const langCode = LOCALIZED_STRINGS[langShort] ? langShort : 'en';
    const L = LOCALIZED_STRINGS[langCode];

    const q = query.toLowerCase().trim();
    const schemes = readData('schemes.json');

    if (/^(hi|hello|hey|namaste|vanakkam|namaskara|ನಮಸ್ಕಾರ|வணக்கம்|నమస్కారం|നമസ്കാരം|नमस्ते)\b/i.test(q) && q.split(/\s+/).length <= 3) {
      return res.json({
        success: true,
        answer: L.greeting,
        schemes: [],
        suggestions: L.defaultPrompts
      });
    }

    const detectedState = detectState(q);
    const intent = detectIntent(q);

    const rawTokens = q
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 2 && !STOP_WORDS.has(w));
    const tokens = [...new Set(rawTokens.map(normalizeToken))];

    const matchedCategories = [];
    for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
      if (kws.some(kw => q.includes(kw))) matchedCategories.push(cat);
    }

    const scored = schemes.map(s => {
      let score = 0;
      const nameLower = (s.name || '').toLowerCase();
      const nativeLower = (s.nativeName || '').toLowerCase();
      const descLower = (s.description || '').toLowerCase();
      const deptLower = (s.department || '').toLowerCase();
      const targetLower = (s.targetGroup || '').toLowerCase();
      const tagsLower = (s.tags || []).join(' ').toLowerCase();
      const benefitAmtLower = (s.benefits?.amount || '').toLowerCase();
      const criteriaLower = (s.eligibility?.criteriaList || []).join(' ').toLowerCase();
      const occupationsLower = (s.eligibility?.occupations || []).join(' ').toLowerCase();

      if (q.includes(nameLower) || (nameLower.includes(q) && q.length >= 4)) score += 55;
      else {
        const nameWords = nameLower
          .replace(/[^a-z0-9\s]/g, ' ')
          .split(/\s+/)
          .filter(w => w.length >= 3 && !['scheme', 'yojana', 'thittam', 'pradhan', 'mantri', 'mukhyamantri', 'state', 'central'].includes(w));
        if (nameWords.length > 0) {
          const matchedNameWords = nameWords.filter(w => q.includes(w));
          if (matchedNameWords.length === nameWords.length) score += 50;
          else if (matchedNameWords.length >= 2) score += 35;
          else if (matchedNameWords.length === 1 && nameWords.length <= 2) score += 22;
        }
      }
      if (s.id && q.includes(s.id.toLowerCase())) score += 60;
      if (nativeLower && q.includes(nativeLower)) score += 45;

      if (detectedState) {
        if (s.state.toLowerCase() === detectedState.toLowerCase()) score += 30;
        else if (s.state === 'Central' && detectedState !== 'Central') score += 8;
        else return { scheme: s, score: -100 };
      }

      if (matchedCategories.includes(s.category)) score += 22;

      let tokenHits = 0;
      for (const tok of tokens) {
        if (detectedState && STATE_ALIASES[detectedState]?.some(a => a.includes(tok))) continue;
        let hit = false;
        if (nameLower.includes(tok)) { score += 12; hit = true; }
        if (nativeLower.includes(tok)) { score += 12; hit = true; }
        if (tagsLower.includes(tok)) { score += 9; hit = true; }
        if (occupationsLower.includes(tok)) { score += 8; hit = true; }
        if (targetLower.includes(tok)) { score += 6; hit = true; }
        if (descLower.includes(tok)) { score += 5; hit = true; }
        if (deptLower.includes(tok)) { score += 4; hit = true; }
        if (benefitAmtLower.includes(tok)) { score += 4; hit = true; }
        if (criteriaLower.includes(tok)) { score += 4; hit = true; }
        if (hit) tokenHits++;
      }
      if (tokenHits >= 2) score += tokenHits * 4;

      return { scheme: s, score };
    });

    const minThreshold = detectedState && matchedCategories.length === 0 && tokens.length <= 2 ? 15 : 10;
    const scoredMatches = scored
      .filter(item => item.score >= minThreshold)
      .sort((a, b) => b.score - a.score);
    let matches = scoredMatches.map(item => item.scheme);

    if (matches.length === 0 && detectedState) {
      matches = schemes.filter(s => s.state.toLowerCase() === detectedState.toLowerCase());
    }
    if (matches.length === 0 && matchedCategories.length > 0) {
      matches = schemes.filter(s => matchedCategories.includes(s.category));
    }

    if (matches.length === 0) {
      return res.json({
        success: true,
        answer: L.notFound(query),
        schemes: [],
        officialLink: "https://www.myscheme.gov.in",
        suggestions: L.defaultPrompts
      });
    }

    const top = matches[0];
    const topScore = scoredMatches[0]?.score || 0;
    const secondScore = scoredMatches[1]?.score || 0;
    const isSpecificSchemeQuery = topScore >= 55 && (topScore - secondScore >= 20);
    const topMatches = isSpecificSchemeQuery ? [top] : matches.slice(0, 5);
    const topName = langCode !== 'en' && top.nativeName && top.nativeName !== top.name ? top.nativeName : top.name;

    if (intent === 'documents') {
      const docs = (top.requiredDocuments || []).map((d, i) => `${i + 1}. ${localizeTerm(d, langCode)}`).join('\n');
      return res.json({
        success: true,
        answer: `${L.docsTitle(topName, localizeTerm(top.state, langCode))}\n${docs}\n\n${L.deptLabel}: ${top.department}`,
        schemes: topMatches.slice(0, 2),
        documentList: top.requiredDocuments,
        officialLink: top.officialWebsite
      });
    }

    if (intent === 'apply') {
      const steps = (top.applicationProcedure || []).map((st, i) => `${i + 1}. ${st}`).join('\n');
      return res.json({
        success: true,
        answer: `${L.applyTitle(topName, localizeTerm(top.state, langCode))}\n${steps}\n\n${L.portalLabel}: ${top.officialWebsite}`,
        schemes: topMatches.slice(0, 2),
        procedure: top.applicationProcedure,
        officialLink: top.officialWebsite
      });
    }

    if (intent === 'eligibility') {
      const crit = (top.eligibility?.criteriaList || []).map(c => `• ${c}`).join('\n');
      return res.json({
        success: true,
        answer: `${L.eligTitle(topName, localizeTerm(top.state, langCode))}\n${crit}`,
        schemes: topMatches.slice(0, 2),
        officialLink: top.officialWebsite
      });
    }

    if (intent === 'benefits' && scored[0]?.score >= 30) {
      const details = (top.benefits?.details || []).map(d => `• ${d}`).join('\n');
      return res.json({
        success: true,
        answer: `${L.benTitle(topName, localizeTerm(top.state, langCode))}\n${L.amountLabel}: ${localizeTerm(top.benefits?.amount, langCode)}\n${details}`,
        schemes: topMatches.slice(0, 2),
        officialLink: top.officialWebsite
      });
    }

    if (isSpecificSchemeQuery) {
      const crit = (top.eligibility?.criteriaList || []).slice(0, 3).map(c => `• ${c}`).join('\n');
      return res.json({
        success: true,
        answer: `**${topName}** (${localizeTerm(top.state, langCode)})\n${L.amountLabel}: ${localizeTerm(top.benefits?.amount || 'Welfare Support', langCode)}\n${L.deptLabel}: ${top.department}\n\n${L.eligTitle(topName, localizeTerm(top.state, langCode))}\n${crit}`,
        schemes: [top],
        officialLink: top.officialWebsite,
        suggestions: [
          `What documents are needed for ${top.name}?`,
          `How do I apply for ${top.name}?`,
          `Eligibility for ${top.name}`
        ]
      });
    }

    const summaryLines = topMatches
      .map(s => {
        const sName = langCode !== 'en' && s.nativeName && s.nativeName !== s.name ? s.nativeName : s.name;
        return `• **${sName}** (${localizeTerm(s.state, langCode)}) — ${localizeTerm(s.benefits?.amount || 'Welfare Support', langCode)}`;
      })
      .join('\n');

    return res.json({
      success: true,
      answer: `${L.foundHeader(matches.length, localizeTerm(detectedState, langCode))}\n\n${summaryLines}`,
      schemes: topMatches,
      suggestions: [
        `What documents are needed for ${top.name}?`,
        `How do I apply for ${top.name}?`,
        `Eligibility for ${top.name}`
      ]
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
