// South India States & UT + Central Government metadata for JanaSahay

export const SOUTH_INDIA_STATES = [
  {
    id: "karnataka",
    name: "Karnataka",
    nativeName: "ಕರ್ನಾಟಕ",
    capital: "Bengaluru",
    officialPortal: "https://sevasindhu.karnataka.gov.in",
    portalName: "Seva Sindhu",
    description: "Pioneering digital governance with direct guarantees in transport, household income, youth employment, healthcare, and scholarships.",
    color: "#e67e22",
    accentBg: "rgba(230, 126, 34, 0.1)",
    schemeCount: 11,
    icon: "Landmark",
    region: "South India",
    keyHighlights: ["Yuva Nidhi DBT", "Gruha Lakshmi ₹2,000/mo", "Bhagyalakshmi Bond", "Yashasvini ₹5 Lakh Health"]
  },
  {
    id: "kerala",
    name: "Kerala",
    nativeName: "കേരളം",
    capital: "Thiruvananthapuram",
    officialPortal: "https://kerala.gov.in",
    portalName: "e-Sevanam Kerala",
    description: "Universal healthcare standards, community-led Kudumbashree empowerment, social security pensions, and decentralized welfare.",
    color: "#27ae60",
    accentBg: "rgba(39, 174, 96, 0.1)",
    schemeCount: 11,
    icon: "Heart",
    region: "South India",
    keyHighlights: ["Karunya KASP ₹5 Lakh Health", "Life Mission Housing", "Social Security ₹1,600/mo", "Vidyakiranam & Snehapoorvam"]
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    nativeName: "தமிழ்நாடு",
    capital: "Chennai",
    officialPortal: "https://www.tn.gov.in",
    portalName: "e-Sevai TN",
    description: "Pioneering higher education incentives, universal healthcare, breakfast programs, housing grants, and targeted women's welfare.",
    color: "#2980b9",
    accentBg: "rgba(41, 128, 185, 0.1)",
    schemeCount: 11,
    icon: "Award",
    region: "South India",
    keyHighlights: ["KMUT ₹1,000 Basic Income", "Pudhumai Penn & Tamil Pudhalvan", "CMCHIS Health Shield", "Kalaignar Kanavu Illam"]
  },
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    nativeName: "ఆంధ్రప్రదేశ్",
    capital: "Amaravati",
    officialPortal: "https://navasakam.ap.gov.in",
    portalName: "Navasakam AP",
    description: "Decentralized Village & Ward Sachivalayam network delivering ₹4,000+ social pensions, school grants, free LPG, and healthcare.",
    color: "#8e44ad",
    accentBg: "rgba(142, 68, 173, 0.1)",
    schemeCount: 11,
    icon: "Users",
    region: "South India",
    keyHighlights: ["Thalliki Vandanam ₹15,000", "Deepam 2.0 Free LPG", "NTR Bharosa ₹4,000+ Pension", "Dr. YSR Aarogyasri ₹25 Lakh"]
  },
  {
    id: "telangana",
    name: "Telangana",
    nativeName: "తెలంగాణ",
    capital: "Hyderabad",
    officialPortal: "https://telangana.gov.in",
    portalName: "Praja Palana / MeeSeva",
    description: "Direct agricultural investment subsidies, 200 units free power, Indiramma housing, ₹10 lakh healthcare, and women's welfare.",
    color: "#d35400",
    accentBg: "rgba(211, 84, 0, 0.1)",
    schemeCount: 11,
    icon: "Shield",
    region: "South India",
    keyHighlights: ["Rythu Bharosa & Rythu Bima", "Gruha Jyothi 200 Units Free", "Indiramma Indlu ₹5 Lakh", "Rajiv Aarogyasri ₹10 Lakh"]
  },
  {
    id: "puducherry",
    name: "Puducherry",
    nativeName: "புதுச்சேரி",
    capital: "Puducherry",
    officialPortal: "https://py.gov.in",
    portalName: "e-District Puducherry",
    description: "Higher education fee assistance via CENTAC, social security pensions, and girl child protection programs in Puducherry UT.",
    color: "#0d9488",
    accentBg: "rgba(13, 148, 136, 0.1)",
    schemeCount: 3,
    icon: "BookOpen",
    region: "South India",
    keyHighlights: ["Perunthalaivar Kamarajar Aid", "Old Age & Widow Pension", "Indira Gandhi Girl Child Scheme"]
  },
  {
    id: "central",
    name: "Central Schemes",
    nativeName: "ಕೇಂದ್ರ ಸರ್ಕಾರ / மத்திய அரசு / కేంద్ర ప్రభుత్వం / കേന്ദ്ര സർക്കാർ",
    capital: "New Delhi",
    officialPortal: "https://www.myscheme.gov.in",
    portalName: "myScheme Central",
    description: "Nationwide flagship safety net programs accessible across South India for farmers, healthcare, solar power, housing, loans, and mothers.",
    color: "#0a3d62",
    accentBg: "rgba(10, 61, 98, 0.1)",
    schemeCount: 14,
    icon: "Globe",
    region: "National",
    keyHighlights: ["PM-KISAN & PMFBY Crop Cover", "Ayushman PM-JAY ₹5 Lakh", "PM Surya Ghar 300 Units Solar", "PM Mudra & Vishwakarma Loans"]
  }
];

export const ALL_INDIA_STATES = SOUTH_INDIA_STATES;
export const INDIA_REGIONS = ["South India", "National"];

export function getStateById(idOrName) {
  return SOUTH_INDIA_STATES.find(
    s => s.id === idOrName || s.name.toLowerCase() === (idOrName || '').toLowerCase()
  );
}
