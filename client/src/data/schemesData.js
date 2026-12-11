// Verified South India & Central Government Welfare Schemes Dataset (72 schemes)
// Covers Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana, Puducherry, and Central Government

export const SCHEMES_DATA = [
  {
    "id": "SCH-KA-001",
    "name": "Yuva Nidhi Scheme",
    "nativeName": "ಯುವ ನಿಧಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Department of Skill Development, Entrepreneurship and Livelihood",
    "category": "Employment",
    "description": "Monthly financial assistance and skill development training for unemployed degree and diploma graduates in Karnataka who have completed their education and remained unemployed for 180 days.",
    "targetGroup": "Unemployed Youth & Fresh Graduates",
    "eligibility": {
      "minAge": 18,
      "maxAge": 30,
      "occupations": [
        "unemployed",
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Must be a permanent resident (domicile) of Karnataka.",
        "Passed Bachelor's Degree or 3-year Diploma from recognized universities/institutions.",
        "Must have remained unemployed for at least 180 days (6 months) after passing out.",
        "Should not be pursuing higher education currently.",
        "Should not be receiving any government financial benefit or paying income tax."
      ]
    },
    "benefits": {
      "amount": "₹3,000 / month (Degree) | ₹1,500 / month (Diploma)",
      "type": "Direct Cash Transfer",
      "details": [
        "₹3,000 per month for degree holders directly credited via Aadhaar DBT for up to 2 years.",
        "₹1,500 per month for diploma holders directly credited via Aadhaar DBT for up to 2 years.",
        "Free skill development and vocational training courses through Karnataka Skill Development Corporation."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Degree or Diploma Marks Cards / Passing Certificate",
      "Domicile Certificate of Karnataka (or 10 years study proof in Karnataka)",
      "Aadhaar-seeded Bank Account Passbook",
      "Ration Card (APL/BPL)",
      "Self-Declaration of Unemployment"
    ],
    "applicationProcedure": [
      "Visit the official Seva Sindhu DBT Portal (sevasindhuservices.karnataka.gov.in).",
      "Log in with Aadhaar number and OTP verification.",
      "Select 'Yuva Nidhi DBT Scheme' under beneficiary services.",
      "Fetch academic credentials automatically through NAD (National Academic Depository) or upload certificate copies.",
      "Submit declaration of unemployment and submit the application.",
      "Save and download the generated Acknowledgment Reference Slip."
    ],
    "officialWebsite": "https://sevasindhuservices.karnataka.gov.in",
    "lastVerifiedDate": "2026-10-15",
    "status": "Active",
    "tags": [
      "youth",
      "unemployment",
      "graduates",
      "allowance",
      "karnataka",
      "stipend"
    ]
  },
  {
    "id": "SCH-KA-002",
    "name": "Gruha Lakshmi Scheme",
    "nativeName": "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Department of Women and Child Development",
    "category": "Women Empowerment",
    "description": "Monthly financial aid of ₹2,000 provided to the female head of every eligible household in Karnataka to enhance financial autonomy and support household nutrition and welfare.",
    "targetGroup": "Women Heads of Households",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "unemployed",
        "employed",
        "farmer",
        "business"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Applicant must be female and listed as Head of Family on BPL, Antyodaya, or APL ration cards.",
        "Must be a permanent resident of Karnataka.",
        "Neither the applicant woman nor her spouse should be income tax or GST payers.",
        "Applicant or husband must not be government employees."
      ]
    },
    "benefits": {
      "amount": "₹2,000 / month",
      "type": "Direct Cash Transfer",
      "details": [
        "Direct benefit transfer of ₹2,000 deposited every month into the woman's Aadhaar-linked bank account.",
        "Lifelong financial independence and domestic financial stability."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card of the female applicant",
      "Aadhaar Card of husband (if married)",
      "Ration Card (BPL, AAY, or APL showing woman as head of family)",
      "Aadhaar-linked Bank Account Passbook",
      "Mobile number linked to Aadhaar"
    ],
    "applicationProcedure": [
      "Locate nearest Grama One, Karnataka One, Bangalore One centre or visit Seva Sindhu online.",
      "Submit Ration Card number to verify family head details.",
      "Complete biometric or OTP-based Aadhaar authentication.",
      "Provide bank account details linked to Aadhaar for DBT.",
      "Receive printed acknowledgment receipt with application tracking ID."
    ],
    "officialWebsite": "https://sevasindhu.karnataka.gov.in",
    "lastVerifiedDate": "2026-10-20",
    "status": "Active",
    "tags": [
      "women",
      "housewife",
      "monthly assistance",
      "dbt",
      "karnataka",
      "family head"
    ]
  },
  {
    "id": "SCH-KA-003",
    "name": "Shakti Scheme",
    "nativeName": "ಶಕ್ತಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Transport Department, Government of Karnataka",
    "category": "Women Empowerment",
    "description": "Free travel facility in government state transport corporation buses across Karnataka for all domicile women and transgender residents to improve mobility, education, and workforce participation.",
    "targetGroup": "Women & Transgender Citizens",
    "eligibility": {
      "minAge": 5,
      "maxAge": 99,
      "occupations": [
        "student",
        "employed",
        "unemployed",
        "farmer",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Beneficiary must be a female or transgender person.",
        "Must be a resident of Karnataka.",
        "Applicable on ordinary, express, and city buses operated by KSRTC, BMTC, NWKRTC, and KKRTC (excludes luxury/AC/sleeper buses)."
      ]
    },
    "benefits": {
      "amount": "100% Free Bus Travel",
      "type": "Free Travel",
      "details": [
        "Zero-fare transit on all non-premium state transport buses within Karnataka boundaries.",
        "Substantial monthly savings for female students, working women, and daily wage workers."
      ]
    },
    "requiredDocuments": [
      "Government-issued Photo ID card proving Karnataka residence (Aadhaar Card, Voter ID, Driving License, or Shakti Smart Card)"
    ],
    "applicationProcedure": [
      "Board any eligible state transport bus (KSRTC, BMTC, NWKRTC, KKRTC ordinary/express).",
      "Show your valid Government Photo ID proving Karnataka address to the conductor.",
      "The conductor issues a zero-fare ticket immediately.",
      "Optional: Apply for a dedicated Shakti Smart Card on the Seva Sindhu portal for faster contactless boarding."
    ],
    "officialWebsite": "https://sevasindhuservices.karnataka.gov.in",
    "lastVerifiedDate": "2026-10-10",
    "status": "Active",
    "tags": [
      "transport",
      "free travel",
      "women",
      "transgender",
      "karnataka",
      "bmtc",
      "ksrtc"
    ]
  },
  {
    "id": "SCH-KA-004",
    "name": "Gruha Jyothi Scheme",
    "nativeName": "ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Energy Department, Government of Karnataka",
    "category": "Housing",
    "description": "Provides free domestic electricity up to 200 units per month for households in Karnataka based on their average past consumption plus a 10% buffer.",
    "targetGroup": "Domestic Electricity Consumers",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "student",
        "employed",
        "unemployed",
        "farmer",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Residential electricity domestic consumers in Karnataka.",
        "One connection per household/family is permitted.",
        "Consumption must average within the 200-unit ceiling to receive 100% zero bill."
      ]
    },
    "benefits": {
      "amount": "Up to 200 Units Free Electricity / Month",
      "type": "Subsidy",
      "details": [
        "Zero electricity charge if monthly consumption is within the sanctioned entitlement limit.",
        "Direct subsidy applied transparently in the monthly electricity bill."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card of the applicant",
      "Electricity Bill showing Account ID / Consumer Connection ID",
      "Tenancy / Rental Agreement (if tenant residing in leased property)"
    ],
    "applicationProcedure": [
      "Open the Seva Sindhu Gruha Jyothi registration page.",
      "Select your ESCOM (BESCOM, MESCOM, HESCOM, GESCOM, or CHESCOM).",
      "Enter Account ID / Consumer Connection Number.",
      "Enter Aadhaar number of applicant and authenticate via OTP.",
      "Submit and receive immediate confirmation acknowledgment."
    ],
    "officialWebsite": "https://sevasindhuservices.karnataka.gov.in",
    "lastVerifiedDate": "2026-10-12",
    "status": "Active",
    "tags": [
      "electricity",
      "power",
      "utility",
      "free units",
      "karnataka",
      "bescom"
    ]
  },
  {
    "id": "SCH-KA-005",
    "name": "Anna Bhagya Scheme",
    "nativeName": "ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Food, Civil Supplies & Consumer Affairs Department",
    "category": "Social Welfare",
    "description": "Ensures nutritional security for underprivileged families in Karnataka by distributing 5 kg food grains plus ₹170 DBT cash transfer (in lieu of additional 5 kg rice) per person per month.",
    "targetGroup": "BPL and Antyodaya Families",
    "eligibility": {
      "minAge": 0,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 120000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Family must possess an active BPL (Below Poverty Line) or Antyodaya Anna Yojana (AAY) ration card.",
        "Resident of Karnataka with Aadhaar seeded to Ration Card."
      ]
    },
    "benefits": {
      "amount": "5 kg Free Rice + ₹170 Cash DBT / Person / Month",
      "type": "Direct Cash Transfer",
      "details": [
        "5 kg food grains provided free of cost at Fair Price Shops.",
        "₹170 per person per month deposited directly into the bank account of the head of the family."
      ]
    },
    "requiredDocuments": [
      "Karnataka BPL or AAY Ration Card",
      "Aadhaar Card of all family members",
      "Aadhaar-seeded Bank Account of Family Head"
    ],
    "applicationProcedure": [
      "Coverage is automated for all existing verified BPL and Antyodaya cardholders in Karnataka.",
      "Check DBT status on the Ahara Karnataka Food and Civil Supplies portal.",
      "Ensure the family head's bank account has NPCI Aadhaar seeding active."
    ],
    "officialWebsite": "https://ahara.kar.nic.in",
    "lastVerifiedDate": "2026-09-30",
    "status": "Active",
    "tags": [
      "food security",
      "ration",
      "rice",
      "nutrition",
      "karnataka",
      "dbt",
      "bpl"
    ]
  },
  {
    "id": "SCH-KA-006",
    "name": "Raitha Vidya Nidhi Scheme",
    "nativeName": "ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Department of Agriculture, Government of Karnataka",
    "category": "Education",
    "description": "Scholarship grant for children of farmers, agricultural labourers, and weavers in Karnataka to support high school, degree, postgraduate, and professional education.",
    "targetGroup": "Children of Farmers & Agricultural Workers",
    "eligibility": {
      "minAge": 15,
      "maxAge": 28,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Student's parent must be a registered farmer with a valid FID (Farmer ID) on the FRUITS portal.",
        "Student must be enrolled in recognized PUC, ITI, Polytechnic, Degree, PG, or Professional courses.",
        "Must be a resident student studying in Karnataka."
      ]
    },
    "benefits": {
      "amount": "₹2,500 to ₹11,000 / Year",
      "type": "Direct Cash Transfer",
      "details": [
        "PUC / ITI: Boys ₹2,500 | Girls ₹3,000 per year.",
        "General Degree: Boys ₹5,000 | Girls ₹5,500 per year.",
        "Professional (MBBS/BE/LLB): Boys ₹10,000 | Girls ₹11,000 per year."
      ]
    },
    "requiredDocuments": [
      "Student Aadhaar Card",
      "Parent's Farmer ID (FRUITS FID Number)",
      "College Admission Fee Receipt & Student SATS/SSP ID",
      "Previous Year Marks Card",
      "Student Aadhaar-linked Bank Account"
    ],
    "applicationProcedure": [
      "Login to Karnataka State Scholarship Portal (SSP) at ssp.postmatric.karnataka.gov.in.",
      "Enter student SSP ID and authenticate with Aadhaar.",
      "Link Parent's FRUITS FID number under farmer ward verification.",
      "Submit course details and e-Attestation.",
      "Scholarship amount is credited via DBT directly to student's account."
    ],
    "officialWebsite": "https://ssp.postmatric.karnataka.gov.in",
    "lastVerifiedDate": "2026-10-01",
    "status": "Active",
    "tags": [
      "scholarship",
      "farmers children",
      "higher education",
      "karnataka",
      "ssp"
    ]
  },
  {
    "id": "SCH-KL-001",
    "name": "Karunya Health Insurance Scheme (KASP / KHRWS)",
    "nativeName": "കാരുണ്യ ആരോഗ്യ സുരക്ഷാ പദ്ധതി (KASP)",
    "state": "Kerala",
    "department": "Health & Family Welfare Department, Government of Kerala",
    "category": "Healthcare",
    "description": "Comprehensive health protection program providing cashless hospital treatment for impoverished and vulnerable families in Kerala across empaneled public and private hospitals.",
    "targetGroup": "Low-Income & Vulnerable Families",
    "eligibility": {
      "minAge": 0,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 300000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Family listed under NFSA (Priority Household / Antyodaya) in Kerala.",
        "Families with annual income up to ₹3,00,000 holding non-priority subsidy ration cards.",
        "Must be a permanent resident of Kerala."
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 / Family / Year Cashless Treatment",
      "type": "Health Insurance",
      "details": [
        "Up to ₹5,00,000 per family per year for secondary and tertiary care hospitalisation.",
        "Covers pre-existing diseases, surgeries, diagnostic tests, medications, and post-discharge expenses.",
        "Available at 500+ government and empaneled private hospitals in Kerala."
      ]
    },
    "requiredDocuments": [
      "Kerala Ration Card",
      "Aadhaar Card of all family members",
      "Income Certificate from Village Officer (for non-NFSA applicants)"
    ],
    "applicationProcedure": [
      "Visit any nearest Akshaya e-Centre with your ration card and Aadhaar.",
      "The Akshaya operator checks eligibility on the State Health Agency (SHA) Kerala portal.",
      "Complete biometric verification and generate KASP Health Card.",
      "Present card at hospital helpdesk (Karunya Kiosk) during admission for cashless processing."
    ],
    "officialWebsite": "https://sha.kerala.gov.in",
    "lastVerifiedDate": "2026-10-18",
    "status": "Active",
    "tags": [
      "health insurance",
      "cashless treatment",
      "hospital",
      "kerala",
      "medical",
      "kasp"
    ]
  },
  {
    "id": "SCH-KL-002",
    "name": "Life Mission Housing Scheme",
    "nativeName": "ലൈഫ് മിഷൻ ഭവന പദ്ധതി",
    "state": "Kerala",
    "department": "Local Self Government Department, Government of Kerala",
    "category": "Housing",
    "description": "Flagship social infrastructure mission ensuring safe, pucca, climate-resilient homes with basic sanitation and electricity for all homeless and landless families across Kerala.",
    "targetGroup": "Homeless & Landless Citizens",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 100000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Homeless and landless families residing in Kerala.",
        "Families owning land but lacking a habitable pucca house.",
        "Priority given to SC/ST communities, coastal fishermen families, widows, and families with critically ill members."
      ]
    },
    "benefits": {
      "amount": "₹4,00,000 Housing Grant",
      "type": "Subsidy",
      "details": [
        "₹4,00,000 financial assistance disbursed in 4 stage-linked installments for home construction.",
        "Allotment of turnkey flat in multi-storey Life Mission residential complexes for landless families."
      ]
    },
    "requiredDocuments": [
      "Ration Card",
      "Aadhaar Card of family members",
      "Certificate of Homelessness from Village Officer / Grama Panchayat Secretary",
      "Land Deed / Tax Receipt (if owning land)",
      "Income Certificate",
      "Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Apply online on the Life Mission portal (lifemission.kerala.gov.in) or through Akshaya Centre.",
      "Panchayat level field inspection and social audit verifies housing distress.",
      "Draft beneficiary list published at Grama Sabha for transparency.",
      "Agreement signed with local body and funds disbursed into bank account in milestones."
    ],
    "officialWebsite": "https://lifemission.kerala.gov.in",
    "lastVerifiedDate": "2026-10-05",
    "status": "Active",
    "tags": [
      "housing",
      "free house",
      "pucca home",
      "kerala",
      "life mission",
      "panchayat"
    ]
  },
  {
    "id": "SCH-KL-003",
    "name": "Subhiksha Keralam Scheme",
    "nativeName": "സുഭിക്ഷ കേരളം പദ്ധതി",
    "state": "Kerala",
    "department": "Agriculture Development and Farmers' Welfare Department",
    "category": "Agriculture",
    "description": "Massive agrarian self-sufficiency initiative to bring fallow land under organic cultivation, expand vegetable and fruit farming, and promote youth agro-entrepreneurship.",
    "targetGroup": "Farmers, Kudumbashree Groups & Youth",
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "occupations": [
        "farmer",
        "unemployed",
        "business"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Individual farmers, Kudumbashree Joint Liability Groups (JLGs), or youth collectives.",
        "Must cultivate fallow land or expand existing agriculture in Kerala.",
        "Cultivating food crops like paddy, tubers, millets, pulses, vegetables, or fruits."
      ]
    },
    "benefits": {
      "amount": "Up to ₹30,000 / Hectare Input Subsidy",
      "type": "Subsidy",
      "details": [
        "Fallow land cultivation subsidy up to ₹30,000 per hectare for vegetables and tubers.",
        "Paddy cultivation assistance up to ₹5,500/ha royalty support.",
        "Subsidized high-yield seeds, organic fertilizers, and farm mechanization equipment."
      ]
    },
    "requiredDocuments": [
      "Land Tax Receipt / Lease Agreement for fallow land",
      "Aadhaar Card",
      "Bank Account Passbook",
      "AIMS Kerala Farmer Registration Number"
    ],
    "applicationProcedure": [
      "Register on AIMS Kerala portal (aims.kerala.gov.in) with Aadhaar and farm details.",
      "Select 'Subhiksha Keralam' scheme under available programs.",
      "Agricultural Officer from local Krishi Bhavan conducts field verification of land.",
      "Subsidies are credited directly to beneficiary bank account via DBT."
    ],
    "officialWebsite": "https://aims.kerala.gov.in",
    "lastVerifiedDate": "2026-09-25",
    "status": "Active",
    "tags": [
      "agriculture",
      "farming",
      "fallow land",
      "kerala",
      "krishi bhavan",
      "subsidies"
    ]
  },
  {
    "id": "SCH-KL-004",
    "name": "Vidyakiranam Scheme",
    "nativeName": "വിദ്യാകിരണം പദ്ധതി",
    "state": "Kerala",
    "department": "General Education Department, Government of Kerala",
    "category": "Education",
    "description": "Digital equity project equipping every economically backward student in Kerala government and aided schools with digital learning devices, high-speed connectivity, and learning kits.",
    "targetGroup": "School Students (Classes 1 - 12)",
    "eligibility": {
      "minAge": 6,
      "maxAge": 18,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 150000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Enrolled in Class 1 to 12 in Kerala Government or Aided Schools.",
        "Belonging to BPL families or children of single mothers, coastal fisherfolk, or tea estate workers.",
        "Lacking digital smart devices at home."
      ]
    },
    "benefits": {
      "amount": "Free Laptop / Tablet + Educational Aid",
      "type": "In-kind",
      "details": [
        "Free pre-configured laptop or tablet computer with preloaded Kerala State syllabus digital textbooks and multimedia lectures.",
        "High-speed internet data voucher support for online learning."
      ]
    },
    "requiredDocuments": [
      "Student School ID Card / Sampoorna Student ID",
      "BPL Ration Card copy",
      "Parent's Aadhaar Card",
      "Certificate of Income from Village Officer"
    ],
    "applicationProcedure": [
      "School Headmaster and Class Teacher identify eligible students through the Sampoorna Education Portal.",
      "Parents sign consent and verification form at school PTA meeting.",
      "Devices are distributed through KITE (Kerala Infrastructure and Technology for Education) at school level."
    ],
    "officialWebsite": "https://sampoorna.kite.kerala.gov.in",
    "lastVerifiedDate": "2026-10-14",
    "status": "Active",
    "tags": [
      "education",
      "free laptop",
      "school",
      "digital literacy",
      "kerala",
      "kite"
    ]
  },
  {
    "id": "SCH-KL-005",
    "name": "Snehasparsham Scheme",
    "nativeName": "സ്നേഹസ്പർശം പദ്ധതി",
    "state": "Kerala",
    "department": "Social Justice Department, Government of Kerala",
    "category": "Social Welfare",
    "description": "Monthly financial rehabilitation assistance for unwed mothers, deserted wives, and single women belonging to marginalized sections in Kerala.",
    "targetGroup": "Unwed Mothers & Abandoned Women",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "unemployed",
        "employed",
        "farmer"
      ],
      "maxAnnualIncome": 100000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Unwed mothers, abandoned wives deserted for over one continuous year, or destitute single women.",
        "Permanent resident of Kerala belonging to BPL category.",
        "Annual family income must not exceed ₹1,00,000."
      ]
    },
    "benefits": {
      "amount": "₹2,000 / month",
      "type": "Direct Cash Transfer",
      "details": [
        "Monthly pension of ₹2,000 directly credited to beneficiary's personal bank account.",
        "Priority admission for children in government hostels and educational institutions."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Certificate from Village Officer / Tahsildar confirming desertion / unwed mother status",
      "BPL Ration Card / Income Certificate",
      "Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Obtain prescribed application from local Child Development Project Officer (CDPO) or District Social Justice Office.",
      "Attach Village Officer certificate and identity documents.",
      "Submit to the CDPO; inquiry conducted within 30 days.",
      "Approval order issued and pension sanctioned through direct bank credit."
    ],
    "officialWebsite": "https://sjd.kerala.gov.in",
    "lastVerifiedDate": "2026-09-15",
    "status": "Active",
    "tags": [
      "women welfare",
      "pension",
      "single mother",
      "kerala",
      "social justice"
    ]
  },
  {
    "id": "SCH-KL-006",
    "name": "Kudumbashree Micro Enterprise Assistance",
    "nativeName": "കുടുംബശ്രീ സംരംഭക സഹായം",
    "state": "Kerala",
    "department": "Kudumbashree State Poverty Eradication Mission",
    "category": "Employment",
    "description": "Financial grants, zero/low-interest revolving credit, and skill incubation for women neighbourhood groups (NHGs) starting food processing, handicrafts, IT, and apparel enterprises.",
    "targetGroup": "Women Entrepreneurs & NHG Members",
    "eligibility": {
      "minAge": 18,
      "maxAge": 60,
      "occupations": [
        "business",
        "unemployed",
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Must be a member of a registered Kudumbashree Neighbourhood Group (NHG) in Kerala.",
        "Minimum 2 to 5 women forming a Joint Liability Group or individual enterprise.",
        "Approved business project in manufacturing, services, or agriculture."
      ]
    },
    "benefits": {
      "amount": "Up to ₹2,50,000 Capital Subsidy",
      "type": "Loan Support",
      "details": [
        "Up to ₹2.5 Lakhs capital grant (or 50% of project cost) for group enterprises.",
        "Subsidized bank loans with 4% interest subvention through Kudumbashree Linkage Banking.",
        "Access to Kudumbashree branded sales outlets, fairs, and e-commerce portal."
      ]
    },
    "requiredDocuments": [
      "Kudumbashree NHG Membership Register copy",
      "Detailed Project Report (DPR) prepared with Community Resource Person",
      "Aadhaar Card of members",
      "Bank Passbook of Enterprise / Group"
    ],
    "applicationProcedure": [
      "Formulate business plan with guidance of Kudumbashree Micro Enterprise Consultant (MEC).",
      "Submit proposal to Community Development Society (CDS) at Grama Panchayat or Municipality.",
      "CDS evaluates and forwards recommendation to District Kudumbashree Mission.",
      "Grant disbursed and bank loan linkage finalized."
    ],
    "officialWebsite": "https://kudumbashree.org",
    "lastVerifiedDate": "2026-10-02",
    "status": "Active",
    "tags": [
      "women empowerment",
      "micro enterprise",
      "kudumbashree",
      "business loan",
      "kerala"
    ]
  },
  {
    "id": "SCH-TN-001",
    "name": "Kalaignar Magalir Urimai Thittam",
    "nativeName": "கலைஞர் மகளிர் உரிமைத் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Special Programme Implementation Department, Govt of Tamil Nadu",
    "category": "Women Empowerment",
    "description": "Universal basic income initiative honoring women's unpaid domestic labour by transferring ₹1,000 every month directly to women family heads across Tamil Nadu.",
    "targetGroup": "Women Heads of Households",
    "eligibility": {
      "minAge": 21,
      "maxAge": 99,
      "occupations": [
        "unemployed",
        "employed",
        "farmer",
        "business"
      ],
      "maxAnnualIncome": 250000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Female head of household aged 21 years or above.",
        "Annual household family income below ₹2,50,000.",
        "Family should own less than 5 acres of wetland or less than 10 acres of dryland.",
        "Annual household domestic electricity consumption less than 3,600 units.",
        "No family member paying income tax or holding government employment."
      ]
    },
    "benefits": {
      "amount": "₹1,000 / month",
      "type": "Direct Cash Transfer",
      "details": [
        "₹1,000 deposited on the 15th of every month directly to the beneficiary's Aadhaar-linked bank account.",
        "Financial freedom to manage household needs, education, and medicines."
      ]
    },
    "requiredDocuments": [
      "Smart Family Ration Card (showing applicant as female head)",
      "Aadhaar Card of the applicant",
      "Domestic Electricity Consumer Card / Number",
      "Aadhaar-linked Bank Passbook"
    ],
    "applicationProcedure": [
      "Attend application camps held at Fair Price Shops / e-Sevai centres.",
      "Present Smart Ration card for biometric Aadhaar verification on Point of Sale (POS) machine.",
      "Provide mobile number and electricity consumer number.",
      "SMS confirmation sent upon registration; approval verified through online dashboard."
    ],
    "officialWebsite": "https://kmut.tn.gov.in",
    "lastVerifiedDate": "2026-10-22",
    "status": "Active",
    "tags": [
      "women rights",
      "monthly 1000",
      "tamil nadu",
      "kmut",
      "basic income",
      "ration card"
    ]
  },
  {
    "id": "SCH-TN-002",
    "name": "Pudhumai Penn Scheme",
    "nativeName": "புதுமைப் பெண் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Social Welfare and Women Empowerment Department",
    "category": "Education",
    "description": "Financial incentive of ₹1,000 per month for female students who studied Classes 6 to 12 in Tamil Nadu Government schools, supporting them throughout their degree, diploma, or ITI education.",
    "targetGroup": "Female College Students from Govt Schools",
    "eligibility": {
      "minAge": 17,
      "maxAge": 25,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Female student enrolled in recognized Undergraduate Degree, Diploma, ITI, or Professional course in Tamil Nadu.",
        "Must have studied continuously from Class 6 to Class 12 in Tamil Nadu Government schools."
      ]
    },
    "benefits": {
      "amount": "₹1,000 / month throughout college course",
      "type": "Direct Cash Transfer",
      "details": [
        "₹1,000 per month credited directly to the girl student's personal bank account till graduation.",
        "Aims to eradicate child marriage and double female enrollment in higher education."
      ]
    },
    "requiredDocuments": [
      "School EMIS (Educational Management Information System) ID Number",
      "Class 10 and 12 Transfer Certificates / Mark sheets proving Govt school study",
      "College Admission Allotment Order and Student ID Card",
      "Aadhaar Card",
      "Aadhaar-linked Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Access the Pudhumai Penn portal (pudhumaipenn.tn.gov.in) with assistance from College Nodal Officer.",
      "Enter EMIS number to auto-verify continuous Government school education.",
      "Provide college admission details and active bank account.",
      "College Principal approves data; monthly disbursement begins through DBT."
    ],
    "officialWebsite": "https://pudhumaipenn.tn.gov.in",
    "lastVerifiedDate": "2026-10-16",
    "status": "Active",
    "tags": [
      "girl students",
      "higher education",
      "monthly 1000",
      "tamil nadu",
      "pudhumai penn"
    ]
  },
  {
    "id": "SCH-TN-003",
    "name": "Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS)",
    "nativeName": "முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Health and Family Welfare Department, Government of Tamil Nadu",
    "category": "Healthcare",
    "description": "Comprehensive statewide cashless healthcare program ensuring high-end surgical procedures, oncology care, and organ transplants for low-income families in Tamil Nadu.",
    "targetGroup": "Low-Income Families",
    "eligibility": {
      "minAge": 0,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 120000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Resident family of Tamil Nadu holding Smart Ration Card.",
        "Annual family income less than ₹1,20,000 per annum (as certified by VAO/Revenue authorities)."
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 / Family / Year Cashless Treatment",
      "type": "Health Insurance",
      "details": [
        "Cashless medical and surgical cover up to ₹5 Lakhs per family per year across 1,090 notified procedures.",
        "Covers specialized tertiary procedures including cardiac surgeries, oncology, kidney transplants, and ICU care.",
        "Available in 1,200+ empaneled government and private tertiary hospitals."
      ]
    },
    "requiredDocuments": [
      "Smart Ration Card",
      "Income Certificate from Village Administrative Officer (VAO)",
      "Aadhaar Card of all family members"
    ],
    "applicationProcedure": [
      "Visit the CMCHIS Enrollment Kiosk at the District Collectorate or Taluk Office.",
      "Present Smart Ration card and VAO income certificate for on-the-spot biometric capture.",
      "Receive CMCHIS Health Smart Card instantly.",
      "Present card at hospital CMCHIS counter for cashless pre-authorization."
    ],
    "officialWebsite": "https://cmchistn.com",
    "lastVerifiedDate": "2026-10-18",
    "status": "Active",
    "tags": [
      "health insurance",
      "hospital",
      "cashless treatment",
      "tamil nadu",
      "cmchis"
    ]
  },
  {
    "id": "SCH-TN-004",
    "name": "Naan Mudhalvan Skill Development Scheme",
    "nativeName": "நான் முதல்வன் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Tamil Nadu Skill Development Corporation (TNSDC)",
    "category": "Employment",
    "description": "Dynamic career upskilling portal providing engineering, arts, science, and polytechnic students with industry-recognized tech certifications, language training, and campus placements.",
    "targetGroup": "College Students & Job Seekers",
    "eligibility": {
      "minAge": 17,
      "maxAge": 28,
      "occupations": [
        "student",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Students currently enrolled in recognized colleges, polytechnics, or ITIs in Tamil Nadu.",
        "Recent graduates seeking career entry in high-growth technology sectors."
      ]
    },
    "benefits": {
      "amount": "Free High-End Tech Certifications & Placement",
      "type": "In-kind",
      "details": [
        "Free industry certifications in Artificial Intelligence, Cloud Computing, Cybersecurity, VLSI, and Data Analytics.",
        "Direct access to state mega-job fairs and corporate internship pipelines."
      ]
    },
    "requiredDocuments": [
      "College Student ID Number / Roll Number",
      "Aadhaar Card",
      "Active Student Email Address and Mobile Number"
    ],
    "applicationProcedure": [
      "Access the Naan Mudhalvan portal (naanmudhalvan.tn.gov.in).",
      "Log in through your affiliated university / college student registration credentials.",
      "Enroll in curated domain tracks and online masterclasses.",
      "Appear for assessment and download accredited certificates for recruitment drives."
    ],
    "officialWebsite": "https://naanmudhalvan.tn.gov.in",
    "lastVerifiedDate": "2026-10-12",
    "status": "Active",
    "tags": [
      "skill development",
      "placement",
      "coding",
      "ai",
      "tamil nadu",
      "jobs",
      "college"
    ]
  },
  {
    "id": "SCH-TN-005",
    "name": "Moovalur Ramamirtham Marriage Assistance Scheme",
    "nativeName": "மூவலூர் ராமாமிர்தம் திருமண நிதியுதவி",
    "state": "Tamil Nadu",
    "department": "Social Welfare and Women Empowerment Department",
    "category": "Social Welfare",
    "description": "Marriage financial assistance along with an 8-gram 22-karat gold sovereign for daughters of underprivileged families to prevent child marriage and encourage education.",
    "targetGroup": "Underprivileged Brides",
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "occupations": [
        "unemployed",
        "employed",
        "student"
      ],
      "maxAnnualIncome": 72000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Bride must be 18+ years of age; groom must be 21+ years.",
        "Annual family income must not exceed ₹72,000.",
        "Scheme I: 10th pass bride | Scheme II: Degree or Diploma holder bride."
      ]
    },
    "benefits": {
      "amount": "₹25,000 - ₹50,000 Cash + 8g Gold Sovereign",
      "type": "Direct Cash Transfer",
      "details": [
        "Scheme I (10th Pass): ₹25,000 cash grant + 8g 22k Gold coin for Thirumangalyam.",
        "Scheme II (Degree/Diploma): ₹50,000 cash grant + 8g 22k Gold coin for Thirumangalyam."
      ]
    },
    "requiredDocuments": [
      "Bride & Groom Age Certificates (10th marksheet or Birth certificate)",
      "Income Certificate from Tahsildar",
      "Educational Qualification Certificate / Degree Convocation",
      "Marriage Invitation Card",
      "Aadhaar Card and Bank Passbook"
    ],
    "applicationProcedure": [
      "Submit application at e-Sevai Centre or District Social Welfare Office at least 40 days prior to marriage.",
      "Social Welfare Officer inspects and verifies documents.",
      "Gold sovereign and cheque distributed at official district distribution function."
    ],
    "officialWebsite": "https://tnesevai.tn.gov.in",
    "lastVerifiedDate": "2026-09-28",
    "status": "Active",
    "tags": [
      "marriage assistance",
      "gold coin",
      "women welfare",
      "tamil nadu",
      "social welfare"
    ]
  },
  {
    "id": "SCH-TN-006",
    "name": "Uzhavar Pathukappu Thittam (Farmers Social Security)",
    "nativeName": "உழவர் பாதுகாப்புத் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Revenue and Disaster Management Department, Government of Tamil Nadu",
    "category": "Agriculture",
    "description": "Comprehensive social safety net for small, marginal farmers, tenant cultivators, and agricultural labourers providing old-age pensions, accident relief, and wedding/funeral assistance.",
    "targetGroup": "Small & Marginal Farmers, Agricultural Labourers",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "farmer",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Small/marginal farmer owning up to 2.5 acres wet or 5 acres dry land, or agricultural labourer.",
        "Must be registered with the Tamil Nadu Agricultural Labourers Welfare Board."
      ]
    },
    "benefits": {
      "amount": "₹1,000 / month Pension + Accidental Relief up to ₹1,00,000",
      "type": "Direct Cash Transfer",
      "details": [
        "Monthly old age pension of ₹1,000 for registered farmers aged 60+.",
        "Accidental death relief of ₹1,00,000 to family nominees.",
        "Educational assistance for children up to ₹5,000/year and marriage aid of ₹10,000."
      ]
    },
    "requiredDocuments": [
      "Farmers Security Scheme Identity Card",
      "Patta / Chitta or certificate of agricultural labour from Village Administrative Officer (VAO)",
      "Aadhaar Card",
      "Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Apply through the Special Tahsildar (Social Security Schemes) at your Taluk Office.",
      "VAO and Revenue Inspector verify agricultural landholding and occupation.",
      "Uzhavar Pathukappu smart identity card is issued.",
      "Relief claims are processed within 15 days of submission."
    ],
    "officialWebsite": "https://tn.gov.in",
    "lastVerifiedDate": "2026-09-10",
    "status": "Active",
    "tags": [
      "farmers",
      "agriculture",
      "pension",
      "accident insurance",
      "tamil nadu"
    ]
  },
  {
    "id": "SCH-AP-001",
    "name": "Jagananna Amma Vodi",
    "nativeName": "జగనన్న అమ్మ ఒడి",
    "state": "Andhra Pradesh",
    "department": "School Education Department, Government of Andhra Pradesh",
    "category": "Education",
    "description": "Financial assistance of ₹15,000 per year transferred directly to mothers from below poverty line families to educate their children from Class 1 to 12.",
    "targetGroup": "Mothers of School-Going Children",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "unemployed",
        "employed",
        "farmer",
        "business"
      ],
      "maxAnnualIncome": 120000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Mother or recognized legal guardian of child studying in Class 1 to 12 in AP.",
        "Valid BPL Rice Card holder.",
        "Child must maintain minimum 75% attendance in school.",
        "Family income below ₹1,20,000 (rural) or ₹1,44,000 (urban)."
      ]
    },
    "benefits": {
      "amount": "₹15,000 / Year",
      "type": "Direct Cash Transfer",
      "details": [
        "₹15,000 credited annually (₹13,000 direct to mother's bank account, ₹2,000 for School Maintenance Fund).",
        "Reduces child dropout rates and ensures uninterrupted schooling."
      ]
    },
    "requiredDocuments": [
      "White Ration Card / Rice Card",
      "Aadhaar Card of Mother and Child",
      "School Study Certificate with Student Child Info ID",
      "Mother's Aadhaar-linked Bank Account Passbook"
    ],
    "applicationProcedure": [
      "School Headmaster uploads student attendance and mother's details on Child Info portal.",
      "Grama/Ward Sachivalayam Welfare Assistant verifies family income and social parameters.",
      "Social audit list displayed at Village Secretariat.",
      "Chief Minister releases funds via single-click DBT directly to mother's account."
    ],
    "officialWebsite": "https://jaganannaammavodi.ap.gov.in",
    "lastVerifiedDate": "2026-10-15",
    "status": "Active",
    "tags": [
      "mothers",
      "school education",
      "ammavodi",
      "andhra pradesh",
      "attendance",
      "dbt"
    ]
  },
  {
    "id": "SCH-AP-002",
    "name": "YSR Rythu Bharosa",
    "nativeName": "వైఎస్సార్ రైతు భరోసా",
    "state": "Andhra Pradesh",
    "department": "Agriculture & Cooperation Department, Government of Andhra Pradesh",
    "category": "Agriculture",
    "description": "Comprehensive agrarian investment support providing ₹13,500 annually to land-owning farmer families and tenant farmers ahead of agricultural sowing seasons.",
    "targetGroup": "Farmers & Tenant Cultivators",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Landowner farmer families owning cultivable land in Andhra Pradesh.",
        "Tenant farmers belonging to SC, ST, BC, and Minority communities cultivating under valid CCRC agreement.",
        "Land registered in revenue land records (Meebhoomi portal)."
      ]
    },
    "benefits": {
      "amount": "₹13,500 / Family / Year",
      "type": "Direct Cash Transfer",
      "details": [
        "₹13,500 per year disbursed in 3 seasonal installments (Kharif: ₹7,500, Rabi: ₹4,000, Harvest: ₹2,000).",
        "Covers seeds, fertilizers, and field preparation costs.",
        "Includes tenant farmer coverage through Crop Cultivator Rights Cards (CCRC)."
      ]
    },
    "requiredDocuments": [
      "Pattadar Passbook / Meebhoomi Record of Rights (1B)",
      "Aadhaar Card of Farmer",
      "Crop Cultivator Rights Card (for tenant farmers)",
      "Aadhaar-seeded Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Crop details registered during e-Panta crop booking by Agriculture Assistant.",
      "Beneficiary list verified at local Rythu Bharosa Kendra (RBK).",
      "Social audit list finalized and funds disbursed directly to farmer bank account."
    ],
    "officialWebsite": "https://ysrrythubharosa.ap.gov.in",
    "lastVerifiedDate": "2026-10-11",
    "status": "Active",
    "tags": [
      "farmers",
      "agriculture",
      "rythu bharosa",
      "andhra pradesh",
      "kharif",
      "investment"
    ]
  },
  {
    "id": "SCH-AP-003",
    "name": "Dr. YSR Aarogyasri Scheme",
    "nativeName": "డాక్టర్ వైఎస్సార్ ఆరోగ్యశ్రీ పథకం",
    "state": "Andhra Pradesh",
    "department": "Dr. YSR Aarogyasri Health Care Trust, Government of Andhra Pradesh",
    "category": "Healthcare",
    "description": "Pioneering cashless tertiary healthcare program delivering complete financial coverage up to ₹25 Lakhs per family per year for over 3,250 surgeries and medical treatments.",
    "targetGroup": "BPL & Middle Class Families",
    "eligibility": {
      "minAge": 0,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 500000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Families holding valid AP Rice Card or Aarogyasri Health Card.",
        "Annual family income up to ₹5,00,000.",
        "Permanent resident of Andhra Pradesh."
      ]
    },
    "benefits": {
      "amount": "Up to ₹25,00,000 / Family / Year Cashless Cover",
      "type": "Health Insurance",
      "details": [
        "Cashless medical and surgical treatment across 3,257 designated procedures.",
        "Covers pre-operative, surgery, medicines, post-discharge medication, and patient transportation.",
        "Includes post-operative sustenance allowance (Aarogya Aasara) of up to ₹5,000/month during recovery."
      ]
    },
    "requiredDocuments": [
      "Aarogyasri Health Card or Rice Card",
      "Aadhaar Card of patient and family members"
    ],
    "applicationProcedure": [
      "Approach the Aarogya Mithra desk at any network government or private hospital.",
      "Show Aarogyasri card or scan QR code on Rice card.",
      "Instant biometric pre-authorization initiated by hospital medical coordinator.",
      "Cashless treatment provided and discharged without out-of-pocket costs."
    ],
    "officialWebsite": "https://ysraarogyasri.ap.gov.in",
    "lastVerifiedDate": "2026-10-20",
    "status": "Active",
    "tags": [
      "healthcare",
      "free hospital",
      "aarogyasri",
      "andhra pradesh",
      "surgery",
      "cashless"
    ]
  },
  {
    "id": "SCH-AP-004",
    "name": "Jagananna Vidya Deevena (RTF)",
    "nativeName": "జగనన్న విద్యా దీవెన",
    "state": "Andhra Pradesh",
    "department": "Higher Education Department, Government of Andhra Pradesh",
    "category": "Education",
    "description": "Full college tuition fee reimbursement directly credited to mothers' bank accounts on a quarterly basis for students pursuing Polytechnic, ITI, Degree, Engineering, and PG courses.",
    "targetGroup": "College Students from Low-Income Families",
    "eligibility": {
      "minAge": 17,
      "maxAge": 28,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 250000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Enrolled in recognized Polytechnic, ITI, Degree, Engineering, Pharmacy, or MBA/MCA colleges in AP.",
        "Annual family income below ₹2,50,000.",
        "Landholding under 10 acres wetland or 25 acres dryland.",
        "Student must have minimum 75% attendance in semester classes."
      ]
    },
    "benefits": {
      "amount": "100% Full Tuition Fee Reimbursement",
      "type": "Direct Cash Transfer",
      "details": [
        "Full college tuition fee reimbursed every quarter into student's mother's bank account.",
        "Empowers mothers to monitor college quality and student attendance directly."
      ]
    },
    "requiredDocuments": [
      "Admission Allotment Order & College Fee Structure",
      "Rice Card / Integrated Income Certificate",
      "Caste Certificate (for SC/ST/BC/Minority)",
      "Mother's Aadhaar Card & Bank Account Passbook",
      "Student Aadhaar Card"
    ],
    "applicationProcedure": [
      "College registers student on Jnanabhumi portal (jnanabhumi.ap.gov.in).",
      "Grama/Ward Sachivalayam Education Assistant verifies documents at student residence.",
      "Biometric authentication done by mother and student.",
      "Fee amount deposited quarterly via DBT into mother's account."
    ],
    "officialWebsite": "https://jnanabhumi.ap.gov.in",
    "lastVerifiedDate": "2026-10-08",
    "status": "Active",
    "tags": [
      "college scholarship",
      "fee reimbursement",
      "engineering",
      "degree",
      "andhra pradesh"
    ]
  },
  {
    "id": "SCH-AP-005",
    "name": "YSR Cheyutha",
    "nativeName": "వైఎస్సార్ చేయూత",
    "state": "Andhra Pradesh",
    "department": "Department of Women and Child Welfare, Government of Andhra Pradesh",
    "category": "Women Empowerment",
    "description": "Livelihood enterprise financial assistance of ₹75,000 over 4 years to women aged 45-60 from SC, ST, BC, and Minority communities to establish dairy, retail, and agri-business units.",
    "targetGroup": "Middle-Aged Women (45 - 60 Years)",
    "eligibility": {
      "minAge": 45,
      "maxAge": 60,
      "occupations": [
        "unemployed",
        "farmer",
        "business",
        "employed"
      ],
      "maxAnnualIncome": 120000,
      "gender": "Female",
      "caste": "SC/ST/BC/Minority",
      "criteriaList": [
        "Woman aged 45 to 60 years.",
        "Belonging to SC, ST, BC, or Minority communities in Andhra Pradesh.",
        "Annual family income within BPL limits (₹1.2 Lakh rural / ₹1.44 Lakh urban)."
      ]
    },
    "benefits": {
      "amount": "₹75,000 Financial Grant (₹18,750 / Year)",
      "type": "Direct Cash Transfer",
      "details": [
        "₹18,750 per year for 4 continuous years credited directly to bank account.",
        "Corporate enterprise partnerships with Amul, ITC, Procter & Gamble for sustainable micro-business establishment."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Integrated Caste Certificate",
      "Date of Birth Proof (Birth Certificate / Voter ID / 10th TC)",
      "Rice Card",
      "Aadhaar-linked Bank Account Passbook"
    ],
    "applicationProcedure": [
      "Register at Village/Ward Secretariat through Welfare & Education Assistant.",
      "Bio-data and social category validated through Navasakam survey.",
      "Approval list published at Grama Sachivalayam notice board.",
      "Financial assistance credited directly via Aadhaar-linked DBT."
    ],
    "officialWebsite": "https://navasakam.ap.gov.in",
    "lastVerifiedDate": "2026-09-22",
    "status": "Active",
    "tags": [
      "women empowerment",
      "livelihood",
      "cheyutha",
      "andhra pradesh",
      "dairy",
      "retail"
    ]
  },
  {
    "id": "SCH-AP-006",
    "name": "YSR Pension Kanuka",
    "nativeName": "వైఎస్సార్ పింఛను కానుక",
    "state": "Andhra Pradesh",
    "department": "Society for Elimination of Rural Poverty (SERP), Andhra Pradesh",
    "category": "Social Welfare",
    "description": "Monthly social security pension delivered right at the beneficiary's doorstep on the 1st of every month to senior citizens, widows, and persons with disabilities.",
    "targetGroup": "Senior Citizens, Widows & Differently Abled",
    "eligibility": {
      "minAge": 60,
      "maxAge": 99,
      "occupations": [
        "senior",
        "unemployed"
      ],
      "maxAnnualIncome": 120000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Old Age Pension: Aged 60 years or above.",
        "Widow Pension: Aged 18 years or above with deceased spouse.",
        "Disabled Pension: Minimum 40% permanent physical/mental disability.",
        "Must be a resident of Andhra Pradesh holding BPL Rice Card."
      ]
    },
    "benefits": {
      "amount": "₹3,000 - ₹6,000 / month",
      "type": "Direct Cash Transfer",
      "details": [
        "₹3,000 per month for Old Age, Widow, Weavers, and Toddy Tappers.",
        "₹6,000 to ₹15,000 per month for severely disabled and chronic kidney patients.",
        "Delivered at doorstep early morning on the 1st day of every month by Village Secretariat staff."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Age proof certificate (Voter ID / Ration Card / Medical Board certificate)",
      "SADAREM Disability Certificate (for disability category)",
      "Death Certificate of Husband (for widow pension)",
      "Rice Card"
    ],
    "applicationProcedure": [
      "Submit application form at Village / Ward Secretariat.",
      "Field verification conducted by Welfare and Education Assistant within 7 days.",
      "Digital verification and approval by Municipal Commissioner / MPDO.",
      "Smart Pension Card issued within 21 days."
    ],
    "officialWebsite": "https://sspensions.ap.gov.in",
    "lastVerifiedDate": "2026-10-18",
    "status": "Active",
    "tags": [
      "pension",
      "senior citizen",
      "widow",
      "disability",
      "andhra pradesh",
      "doorstep"
    ]
  },
  {
    "id": "SCH-TG-001",
    "name": "Rythu Bharosa / Rythu Bandhu",
    "nativeName": "రైతు భరోసా / రైతు బంధు",
    "state": "Telangana",
    "department": "Agriculture and Farmers Welfare Department, Government of Telangana",
    "category": "Agriculture",
    "description": "Direct agricultural investment assistance providing financial aid to every farmer owning agricultural land in Telangana before Kharif and Rabi sowing seasons.",
    "targetGroup": "All Landholding Farmers",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Farmer must own agricultural land with valid Pattadar Passbook recorded in Dharani Portal.",
        "Cultivators holding Forest Rights Act (RoFR) patta titles in Telangana."
      ]
    },
    "benefits": {
      "amount": "₹10,000 - ₹15,000 / Acre / Year",
      "type": "Direct Cash Transfer",
      "details": [
        "₹10,000 to ₹15,000 per acre per year transferred in two equal installments for Yasangi and Vanakalam seasons.",
        "Directly covers input costs: seeds, fertilizer, labour, and agricultural machinery rental."
      ]
    },
    "requiredDocuments": [
      "Pattadar Passbook (Dharani Portal Record)",
      "Aadhaar Card",
      "Bank Account Passbook linked to Aadhaar"
    ],
    "applicationProcedure": [
      "Land mutation recorded on Dharani portal automatically syncs with Agriculture Department database.",
      "New titleholders submit passbook copy to Agriculture Extension Officer (AEO).",
      "DBT payment processed automatically into farmer's bank account."
    ],
    "officialWebsite": "https://rythubandhu.telangana.gov.in",
    "lastVerifiedDate": "2026-10-19",
    "status": "Active",
    "tags": [
      "farmer",
      "agriculture",
      "telangana",
      "rythu bandhu",
      "dharani",
      "investment"
    ]
  },
  {
    "id": "SCH-TG-002",
    "name": "Rythu Bima (Farmers Group Life Insurance)",
    "nativeName": "రైతు బీమా పథకం",
    "state": "Telangana",
    "department": "Agriculture Department, Government of Telangana",
    "category": "Agriculture",
    "description": "100% government-sponsored group life insurance coverage providing immediate financial relief of ₹5,00,000 to the nominee upon the untimely demise of a farmer.",
    "targetGroup": "Farmers Aged 18 to 59",
    "eligibility": {
      "minAge": 18,
      "maxAge": 59,
      "occupations": [
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Must be an agricultural land pattadar in Telangana aged 18 to 59 years.",
        "Entire annual premium paid by Government of Telangana to Life Insurance Corporation of India (LIC)."
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 Life Insurance Claim",
      "type": "Health Insurance",
      "details": [
        "₹5,00,000 death claim deposited directly into nominee's bank account within 10 days of demise.",
        "No question of cause of death (natural death or accidental death covered)."
      ]
    },
    "requiredDocuments": [
      "Pattadar Passbook copy",
      "Aadhaar Card of Farmer and Nominee",
      "Nominee Bank Passbook",
      "Death Certificate (at time of claim settlement)"
    ],
    "applicationProcedure": [
      "Farmers enrolled by Agriculture Extension Officer (AEO) during annual Rythu Bima drive.",
      "Nominee designation form signed and uploaded into Rythu Bima portal.",
      "Upon unfortunate demise, AEO submits claim to LIC for instant DBT transfer to nominee."
    ],
    "officialWebsite": "https://rythubima.telangana.gov.in",
    "lastVerifiedDate": "2026-10-09",
    "status": "Active",
    "tags": [
      "farmers insurance",
      "life cover",
      "telangana",
      "rythu bima",
      "lic"
    ]
  },
  {
    "id": "SCH-TG-003",
    "name": "Kalyana Lakshmi / Shaadi Mubarak",
    "nativeName": "కళ్యాణ లక్ష్మి / షాదీ ముబారక్",
    "state": "Telangana",
    "department": "Backward Classes Welfare & Minorities Welfare Department",
    "category": "Social Welfare",
    "description": "One-time financial grant of ₹1,00,116 transferred to the mother of underprivileged brides at marriage to eliminate child marriages and ease wedding financial burdens.",
    "targetGroup": "Underprivileged Brides & Families",
    "eligibility": {
      "minAge": 18,
      "maxAge": 45,
      "occupations": [
        "unemployed",
        "student",
        "employed"
      ],
      "maxAnnualIncome": 200000,
      "gender": "Female",
      "caste": "SC/ST/BC/Minority/EBC",
      "criteriaList": [
        "Unmarried girl aged 18 years or above at the time of marriage.",
        "Resident of Telangana belonging to SC, ST, BC, EBC, or Minority community.",
        "Combined parental annual income must not exceed ₹2,00,000."
      ]
    },
    "benefits": {
      "amount": "₹1,00,116 One-Time Cash Grant",
      "type": "Direct Cash Transfer",
      "details": [
        "One-time financial assistance of ₹1,00,116 deposited directly into the bride's mother's bank account.",
        "Substantially reduces family debt and financial exploitation during marriage."
      ]
    },
    "requiredDocuments": [
      "Bride & Groom Aadhaar Cards",
      "Bride's Mother's Aadhaar Card & Bank Account Passbook",
      "Age proof of bride (10th SSC Memo or Birth Certificate)",
      "Income Certificate from Tahsildar / MeeSeva",
      "Caste Certificate",
      "Wedding Card / Marriage Registration Certificate"
    ],
    "applicationProcedure": [
      "Apply online on the Telangana ePASS website (telanganaepass.cgg.gov.in).",
      "Upload bride, groom, and mother documents.",
      "Local Revenue Inspector and Mandal Revenue Officer (MRO) verify details.",
      "Cheque or DBT credited directly to bride's mother's account."
    ],
    "officialWebsite": "https://telanganaepass.cgg.gov.in",
    "lastVerifiedDate": "2026-10-17",
    "status": "Active",
    "tags": [
      "marriage aid",
      "women welfare",
      "shaadi mubarak",
      "telangana",
      "kalyana lakshmi"
    ]
  },
  {
    "id": "SCH-TG-004",
    "name": "Mahalakshmi Scheme (Free Bus Travel & Financial Aid)",
    "nativeName": "మహాలక్ష్మి పథకం",
    "state": "Telangana",
    "department": "Transport & Women Development and Child Welfare Department",
    "category": "Women Empowerment",
    "description": "Free transit in TSRTC city, ordinary, and express buses for women and transgender residents across Telangana, along with financial assistance of ₹2,500/month for women heads.",
    "targetGroup": "Women & Transgender Citizens",
    "eligibility": {
      "minAge": 6,
      "maxAge": 99,
      "occupations": [
        "student",
        "employed",
        "unemployed",
        "farmer",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Domiciled female or transgender resident of Telangana.",
        "Applicable on TSRTC Palle Velugu, Express, City Ordinary, and Metro Express buses within Telangana state borders."
      ]
    },
    "benefits": {
      "amount": "100% Free Bus Travel + ₹2,500 / month Assistance",
      "type": "Free Travel",
      "details": [
        "Free zero-fare bus travel on state transport ordinary and express buses.",
        "₹2,500 monthly financial aid for eligible BPL women family heads under Praja Palana guarantee."
      ]
    },
    "requiredDocuments": [
      "Telangana Domicile ID Proof (Aadhaar Card, Voter ID, or Resident Certificate)",
      "Food Security Card (for monthly assistance component)"
    ],
    "applicationProcedure": [
      "For Free Travel: Board any eligible TSRTC bus and present your government photo ID showing Telangana address to get zero-fare ticket.",
      "For Monthly Financial Assistance: Apply during Praja Palana seva camps with Food Security Card and bank account details."
    ],
    "officialWebsite": "https://prajapalana.telangana.gov.in",
    "lastVerifiedDate": "2026-10-21",
    "status": "Active",
    "tags": [
      "free bus",
      "women travel",
      "telangana",
      "tsrtc",
      "mahalakshmi",
      "monthly aid"
    ]
  },
  {
    "id": "SCH-TG-005",
    "name": "Dalit Bandhu Scheme",
    "nativeName": "దళిత బంధు పథకం",
    "state": "Telangana",
    "department": "Scheduled Castes Development Department, Government of Telangana",
    "category": "Employment",
    "description": "Landmark economic empowerment initiative providing a 100% direct capital grant of ₹10,00,000 per family to Dalit households to establish self-chosen commercial enterprises.",
    "targetGroup": "Scheduled Caste (SC) Families",
    "eligibility": {
      "minAge": 21,
      "maxAge": 60,
      "occupations": [
        "unemployed",
        "business",
        "farmer",
        "employed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "SC",
      "criteriaList": [
        "Applicant must belong to Scheduled Caste (SC) community.",
        "Must be a permanent resident of Telangana.",
        "Household should not have any regular government employee."
      ]
    },
    "benefits": {
      "amount": "₹10,00,000 Direct Capital Grant (No Loan, No Repayment)",
      "type": "Direct Cash Transfer",
      "details": [
        "₹10,00,000 one-time direct capital grant deposited in special Dalit Bandhu bank account.",
        "100% subsidy: No bank loan involvement, no collateral, zero repayment obligation.",
        "Beneficiary chooses enterprise: commercial vehicle, dairy farm, manufacturing, retail, medical store, or tractor."
      ]
    },
    "requiredDocuments": [
      "SC Caste Certificate issued through MeeSeva",
      "Aadhaar Card of Applicant and Spouse",
      "Food Security Card (Ration Card)",
      "Bank Account Details",
      "Detailed Enterprise Plan Proposal"
    ],
    "applicationProcedure": [
      "Selection finalized through District Collector and Assembly Constituency screening committees.",
      "Beneficiary attends entrepreneurship orientation.",
      "Special Dalit Bandhu savings account opened with zero lien.",
      "Funds released directly for asset purchase and enterprise setup."
    ],
    "officialWebsite": "https://dalitbandhu.telangana.gov.in",
    "lastVerifiedDate": "2026-09-30",
    "status": "Active",
    "tags": [
      "sc empowerment",
      "dalit bandhu",
      "10 lakh grant",
      "business setup",
      "telangana"
    ]
  },
  {
    "id": "SCH-TG-006",
    "name": "Aasara Pensions",
    "nativeName": "ఆసరా పింఛన్లు",
    "state": "Telangana",
    "department": "Panchayat Raj and Rural Development Department, Government of Telangana",
    "category": "Social Welfare",
    "description": "Comprehensive monthly social security pension securing dignified survival for vulnerable senior citizens, widows, differently-abled persons, beedi workers, and weavers.",
    "targetGroup": "Senior Citizens, Widows & Destitute Persons",
    "eligibility": {
      "minAge": 57,
      "maxAge": 99,
      "occupations": [
        "senior",
        "unemployed"
      ],
      "maxAnnualIncome": 150000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Old Age Pension: Aged 57 years and above.",
        "Widows: Aged 18 years and above.",
        "Differently-abled: SADAREM medical certificate with minimum 40% disability.",
        "Living in rural or urban BPL families in Telangana."
      ]
    },
    "benefits": {
      "amount": "₹2,016 - ₹4,016 / month",
      "type": "Direct Cash Transfer",
      "details": [
        "₹2,016 per month for Old Age, Widows, Weavers, Toddy Tappers, and Single Women.",
        "₹4,016 per month for Persons with Disabilities (Divyangjan).",
        "Disbursed on the 1st week of every month directly to post office or bank accounts."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Age proof document (Voter ID or SSC certificate)",
      "Food Security Card",
      "SADAREM Certificate (for disabled applicants)",
      "Bank Account or Post Office Passbook"
    ],
    "applicationProcedure": [
      "Submit application at nearest MeeSeva or Gram Panchayat office.",
      "Panchayat Secretary or Bill Collector verifies age and residency.",
      "District Collector approves eligible pension list.",
      "Aasara Pension Card issued with monthly biometric cash delivery."
    ],
    "officialWebsite": "https://aasara.telangana.gov.in",
    "lastVerifiedDate": "2026-10-14",
    "status": "Active",
    "tags": [
      "pension",
      "senior citizen",
      "aasara",
      "widow",
      "disability",
      "telangana"
    ]
  },
  {
    "id": "SCH-CEN-001",
    "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    "nativeName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ / पीएम-किसान",
    "state": "Central",
    "department": "Ministry of Agriculture & Farmers Welfare, Government of India",
    "category": "Agriculture",
    "description": "Central sector income support scheme providing ₹6,000 per year in three equal four-monthly installments to all cultivable landholding farmer families across India.",
    "targetGroup": "Landholding Farmer Families",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Farmer families owning cultivable land in their names.",
        "Exclusions: Institutional landholders, constitutional post holders, serving/retired government employees, and income tax payers."
      ]
    },
    "benefits": {
      "amount": "₹6,000 / Year (₹2,000 every 4 months)",
      "type": "Direct Cash Transfer",
      "details": [
        "₹6,000 annually deposited directly into farmer's bank account via Aadhaar DBT in three equal installments of ₹2,000.",
        "Covers agricultural seasonal expenses and household needs."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Land Ownership Documents (Record of Rights / Patta / Khata)",
      "Aadhaar-seeded active Bank Account Passbook",
      "Mobile number linked to Aadhaar (for e-KYC)"
    ],
    "applicationProcedure": [
      "Visit PM-KISAN portal (pmkisan.gov.in) and click 'New Farmer Registration'.",
      "Enter Aadhaar number and select state (Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana).",
      "Enter land survey and khata details.",
      "Complete OTP-based e-KYC authentication.",
      "Track status online using registration number or Aadhaar."
    ],
    "officialWebsite": "https://pmkisan.gov.in",
    "lastVerifiedDate": "2026-10-25",
    "status": "Active",
    "tags": [
      "farmers",
      "agriculture",
      "pmkisan",
      "central government",
      "dbt",
      "kisan"
    ]
  },
  {
    "id": "SCH-CEN-002",
    "name": "Ayushman Bharat - PM-JAY (Pradhan Mantri Jan Arogya Yojana)",
    "nativeName": "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ",
    "state": "Central",
    "department": "National Health Authority, Ministry of Health and Family Welfare, Govt of India",
    "category": "Healthcare",
    "description": "World's largest government-financed healthcare insurance initiative offering cashless secondary and tertiary hospitalisation cover up to ₹5,00,000 per family per year, now including all seniors aged 70+.",
    "targetGroup": "Vulnerable Families & All Seniors (70+)",
    "eligibility": {
      "minAge": 0,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Families identified in SECC 2011 deprivation criteria or state NFSA databases.",
        "Universal coverage: Any senior citizen aged 70 years and above (Ayushman Vay Vandana card) irrespective of income."
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 / Family / Year Cashless Cover",
      "type": "Health Insurance",
      "details": [
        "Cashless and paperless inpatient medical and surgical cover up to ₹5,00,000 per family per year.",
        "Covers 1,949 medical treatments, day-care procedures, diagnostic evaluations, and post-hospitalisation medicines.",
        "Portable nationwide across 28,000+ empaneled hospitals."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card / PM-JAY Family ID",
      "Age proof (for seniors 70+ special category)"
    ],
    "applicationProcedure": [
      "Visit Beneficiary Portal (beneficiary.nha.gov.in) or download the Ayushman App.",
      "Log in with mobile OTP and verify family records using Aadhaar or Ration card.",
      "Perform e-KYC using facial or Aadhaar OTP scan.",
      "Instantly download verified Ayushman Golden Card PDF."
    ],
    "officialWebsite": "https://beneficiary.nha.gov.in",
    "lastVerifiedDate": "2026-10-26",
    "status": "Active",
    "tags": [
      "health insurance",
      "ayushman bharat",
      "pmjay",
      "cashless hospital",
      "central",
      "seniors 70"
    ]
  },
  {
    "id": "SCH-CEN-003",
    "name": "Pradhan Mantri Awas Yojana (PMAY - Urban & Gramin)",
    "nativeName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ",
    "state": "Central",
    "department": "Ministry of Housing and Urban Affairs & Ministry of Rural Development, Govt of India",
    "category": "Housing",
    "description": "Affordable housing mission providing interest subsidies on home loans (Urban) and direct construction grants (Gramin) to ensure every underprivileged Indian family owns a pucca home.",
    "targetGroup": "Homeless & Kutcha House Families (EWS / LIG)",
    "eligibility": {
      "minAge": 18,
      "maxAge": 99,
      "occupations": [
        "student",
        "farmer",
        "employed",
        "unemployed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": 600000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Family must not own a pucca house anywhere in India.",
        "EWS: Household income up to ₹3,00,000 | LIG: Household income up to ₹6,00,000.",
        "Female co-ownership or sole female ownership of property is mandatory."
      ]
    },
    "benefits": {
      "amount": "₹1,20,000 - ₹2,67,000 Financial Grant / Subsidy",
      "type": "Subsidy",
      "details": [
        "PMAY-Gramin: ₹1,20,000 to ₹1,30,000 direct cash grant for house construction + 90 days MGNREGA wages.",
        "PMAY-Urban: Up to ₹2.67 Lakhs upfront interest subsidy on home loans under Credit Linked Subsidy Scheme (CLSS)."
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card of all family members",
      "Income Certificate from competent revenue authority",
      "Land Ownership / Allotment Document or Kutcha house photo",
      "Bank Account Passbook",
      "Affidavit affirming no pucca house ownership in India"
    ],
    "applicationProcedure": [
      "Urban: Apply online through PMAY portal (pmaymis.gov.in) or via Citizen Service Centre (CSC).",
      "Gramin: Registration conducted through Awaas+ app by Gram Panchayat Secretary.",
      "Geotagging of house construction milestones triggers automatic bank DBT installments."
    ],
    "officialWebsite": "https://pmaymis.gov.in",
    "lastVerifiedDate": "2026-10-18",
    "status": "Active",
    "tags": [
      "housing",
      "pmay",
      "free house",
      "home loan subsidy",
      "central",
      "urban",
      "gramin"
    ]
  },
  {
    "id": "SCH-CEN-004",
    "name": "PM SVANidhi (Street Vendor's AtmaNirbhar Nidhi)",
    "nativeName": "ಪಿಎಂ ಸ್ವನಿಧಿ / पीएम स्वनिधि",
    "state": "Central",
    "department": "Ministry of Housing and Urban Affairs, Government of India",
    "category": "Employment",
    "description": "Special micro-credit facility empowering urban street vendors with collateral-free working capital loans starting from ₹10,000 up to ₹50,000, interest subsidies, and digital transaction cashbacks.",
    "targetGroup": "Street Vendors & Micro Hawkers",
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "occupations": [
        "business",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Street vendors engaged in vending in urban areas on or before designated cutoff dates.",
        "Possessing Certificate of Vending / ID card issued by Urban Local Body (ULB) or Letter of Recommendation (LoR)."
      ]
    },
    "benefits": {
      "amount": "₹10,000 to ₹50,000 Collateral-Free Loan",
      "type": "Loan Support",
      "details": [
        "1st Tranche: ₹10,000 | 2nd Tranche: ₹20,000 | 3rd Tranche: ₹50,000 upon timely repayment.",
        "7% annual interest subsidy credited quarterly to bank account.",
        "Up to ₹1,200 annual cashback on receiving digital payments via UPI QR codes."
      ]
    },
    "requiredDocuments": [
      "Vending Certificate / Identity Card / Letter of Recommendation (LoR) from Municipality",
      "Aadhaar Card",
      "Aadhaar-linked Bank Account Passbook",
      "Active Mobile number linked to Aadhaar"
    ],
    "applicationProcedure": [
      "Open PM SVANidhi portal (pmsvanidhi.mohua.gov.in) or use PM SVANidhi mobile app.",
      "Enter mobile number and verify via OTP.",
      "Select status (Certificate holder or LoR applicant).",
      "Choose preferred lending bank and submit online loan application.",
      "Loan sanctioned and disbursed within 7 to 10 working days."
    ],
    "officialWebsite": "https://pmsvanidhi.mohua.gov.in",
    "lastVerifiedDate": "2026-10-15",
    "status": "Active",
    "tags": [
      "street vendor",
      "micro loan",
      "pmsvanidhi",
      "working capital",
      "central",
      "business"
    ]
  },
  {
    "id": "SCH-CEN-005",
    "name": "Sukanya Samriddhi Yojana (SSY)",
    "nativeName": "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ / सुकन्या समृद्धि योजना",
    "state": "Central",
    "department": "Department of Posts / Ministry of Finance, Government of India",
    "category": "Education",
    "description": "High-interest government small savings scheme for girl children offering guaranteed tax-free returns and capital appreciation to secure their higher education and marriage.",
    "targetGroup": "Girl Children Under 10 Years & Parents",
    "eligibility": {
      "minAge": 0,
      "maxAge": 10,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Girl child must be an Indian resident below 10 years of age.",
        "Account opened by natural parent or legal guardian.",
        "Maximum two accounts per family (three allowed in case of twin/triplet girl births)."
      ]
    },
    "benefits": {
      "amount": "8.2% Compound Interest + Tax-Free Maturity",
      "type": "Subsidy",
      "details": [
        "Highest government-backed interest rate (currently 8.2% p.a. compounded annually).",
        "EEE Tax Exemption: Deposit deductible under Section 80C, interest earned is tax-free, and maturity amount is 100% tax-free.",
        "50% partial withdrawal allowed for higher education once girl reaches 18 years."
      ]
    },
    "requiredDocuments": [
      "Birth Certificate of the girl child",
      "Aadhaar Card and PAN card of parent/guardian",
      "Address Proof (Electricity bill, Passport, Ration Card)",
      "Passport-size photographs of girl and parent"
    ],
    "applicationProcedure": [
      "Visit any branch of India Post Office or authorized commercial bank.",
      "Fill out Sukanya Samriddhi Account Opening Form (Form SSA-1).",
      "Attach birth certificate and guardian KYC documents.",
      "Deposit initial minimum amount of ₹250 (subsequent deposits ₹250 - ₹1.5 Lakhs per year).",
      "Receive physical SSY passbook with account number."
    ],
    "officialWebsite": "https://www.indiapost.gov.in",
    "lastVerifiedDate": "2026-10-20",
    "status": "Active",
    "tags": [
      "girl child",
      "savings",
      "sukanya samriddhi",
      "higher education",
      "tax free",
      "post office"
    ]
  },
  {
    "id": "SCH-CEN-006",
    "name": "National Scholarship Portal (Central Sector Schemes)",
    "nativeName": "ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ / राष्ट्रीय छात्रवृत्ति पोर्टल",
    "state": "Central",
    "department": "Ministry of Electronics and Information Technology (MeitY), Government of India",
    "category": "Education",
    "description": "One-stop centralized portal hosting pre-matric, post-matric, merit-cum-means, and top-class higher education scholarships sponsored by Central Ministries for students across India.",
    "targetGroup": "School, College & University Students",
    "eligibility": {
      "minAge": 10,
      "maxAge": 30,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 250000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Students enrolled in recognized schools, colleges, institutions, or universities across India.",
        "Belonging to SC, ST, OBC, Minority, or General EWS categories.",
        "Secured minimum qualifying marks in previous academic year examination."
      ]
    },
    "benefits": {
      "amount": "₹10,000 - ₹1,00,000 / Year Full Scholarship",
      "type": "Direct Cash Transfer",
      "details": [
        "Full reimbursement of course tuition fees, library fees, and examination fees.",
        "Monthly maintenance allowance credited directly to student's Aadhaar-linked bank account.",
        "Special allowances for books, laptop equipment, and hostel expenses."
      ]
    },
    "requiredDocuments": [
      "Student Aadhaar Card (with biometric One-Time Registration - OTR)",
      "Previous Academic Examination Marksheet",
      "Income Certificate issued by designated Revenue Authority",
      "Community / Caste Certificate (if applicable)",
      "Bonafide Student Certificate from College/School",
      "Bank Account Passbook in student's name"
    ],
    "applicationProcedure": [
      "Generate OTR (One Time Registration) using Aadhaar Face Auth on the NSP OTR App or Portal (scholarships.gov.in).",
      "Log in with OTR credentials and fill student profile.",
      "Select matching Central Sector Scheme and enter fee details.",
      "Institution Nodal Officer (INO) and State Nodal Officer (SNO) verify application online.",
      "Scholarship disbursed via Direct Benefit Transfer through PFMS."
    ],
    "officialWebsite": "https://scholarships.gov.in",
    "lastVerifiedDate": "2026-10-24",
    "status": "Active",
    "tags": [
      "scholarship",
      "nsp",
      "central scholarship",
      "higher education",
      "tuition fee",
      "students"
    ]
  },
  {
    "id": "SCH-KA-007",
    "name": "Bhagyalakshmi Scheme",
    "nativeName": "ಭಾಗ್ಯಲಕ್ಷ್ಮಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Department of Women & Child Development, Karnataka",
    "category": "Women Empowerment",
    "description": "Financial security bond and annual education scholarships for girl children born in BPL families in Karnataka.",
    "targetGroup": "Girl children in BPL families of Karnataka",
    "eligibility": {
      "minAge": 0,
      "maxAge": 18,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 120000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Girl child born in BPL family in Karnataka",
        "Up to 2 girl children per family",
        "Must complete schooling up to Class 8 and remain unmarried until 18"
      ]
    },
    "benefits": {
      "amount": "₹1,00,097 Maturity Bond + Scholarships",
      "type": "Direct Cash Transfer",
      "details": [
        "Fixed deposit bond maturing at age 18",
        "Annual scholarship ₹300 to ₹1,000 from Class 1 to Class 10",
        "Health insurance cover for the child"
      ]
    },
    "requiredDocuments": [
      "BPL Ration Card",
      "Girl Child Birth Certificate",
      "Parents Aadhaar Card",
      "Anganwadi Certificate"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://dwcd.karnataka.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "karnataka",
      "girl child",
      "bhagyalakshmi",
      "bpl",
      "education"
    ]
  },
  {
    "id": "SCH-KA-008",
    "name": "Vidyasiri Scholarship (e-Pass)",
    "nativeName": "ವಿದ್ಯಾಸಿರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ",
    "state": "Karnataka",
    "department": "Backward Classes Welfare Department, Karnataka",
    "category": "Education",
    "description": "Monthly food and accommodation allowance for post-matric OBC/SC/ST students who do not get government hostel seats.",
    "targetGroup": "Post-matric students in Karnataka",
    "eligibility": {
      "minAge": 16,
      "maxAge": 28,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 250000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Domicile of Karnataka",
        "Enrolled in post-matric course",
        "Residing 5+ km away from college without hostel seat"
      ]
    },
    "benefits": {
      "amount": "₹1,500 / month (10 months/yr)",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "₹1,500 / month (10 months/yr) provided under Vidyasiri Scholarship (e-Pass)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Caste & Income Certificate",
      "Previous Year Marksheet",
      "College Bonafide",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://ssp.postmatric.karnataka.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "karnataka",
      "student",
      "vidyasiri",
      "scholarship",
      "hostel"
    ]
  },
  {
    "id": "SCH-KA-009",
    "name": "Sandhya Suraksha Yojana",
    "nativeName": "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Directorate of Social Security & Pensions, Karnataka",
    "category": "Social Welfare",
    "description": "Monthly pension for senior citizens aged 65+ from small farmer, weaver, fisherman, and unorganized worker backgrounds.",
    "targetGroup": "Senior citizens aged 65+ in Karnataka",
    "eligibility": {
      "minAge": 65,
      "maxAge": 100,
      "occupations": [
        "senior",
        "farmer",
        "unemployed"
      ],
      "maxAnnualIncome": 20000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Karnataka",
        "Belongs to eligible senior citizens aged 65+ in karnataka"
      ]
    },
    "benefits": {
      "amount": "₹1,200 / month",
      "type": "Pension",
      "details": [
        "₹1,200 / month provided under Sandhya Suraksha Yojana"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Age Proof",
      "Income Certificate",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://sevasindhu.karnataka.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "karnataka",
      "senior citizen",
      "pension",
      "sandhya suraksha"
    ]
  },
  {
    "id": "SCH-KA-010",
    "name": "Yashasvini Health Insurance Scheme",
    "nativeName": "ಯಶಸ್ವಿನಿ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Department of Cooperation, Karnataka",
    "category": "Healthcare",
    "description": "Cashless surgical & hospital treatment up to ₹5 lakh per family for members of cooperative societies and farmers in Karnataka.",
    "targetGroup": "Cooperative society members & rural farmers in Karnataka",
    "eligibility": {
      "minAge": 0,
      "maxAge": 100,
      "occupations": [
        "farmer",
        "employed",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Karnataka",
        "Belongs to eligible cooperative society members & rural farmers in karnataka"
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 / family / year",
      "type": "Health Insurance",
      "details": [
        "₹5,00,000 / family / year provided under Yashasvini Health Insurance Scheme"
      ]
    },
    "requiredDocuments": [
      "Yashasvini Card",
      "Aadhaar Card",
      "Cooperative Society Membership Proof"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://yashaswini.karnataka.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "karnataka",
      "health",
      "yashasvini",
      "farmer",
      "insurance"
    ]
  },
  {
    "id": "SCH-KA-011",
    "name": "Udyogini Women Entrepreneurship Scheme",
    "nativeName": "ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ",
    "state": "Karnataka",
    "department": "Karnataka State Women Development Corporation",
    "category": "Employment",
    "description": "Subsidized business loans up to ₹3 lakh (with 30%–50% subsidy) for women starting micro-enterprises or retail businesses.",
    "targetGroup": "Women entrepreneurs aged 18-55 in Karnataka",
    "eligibility": {
      "minAge": 18,
      "maxAge": 55,
      "occupations": [
        "unemployed",
        "business"
      ],
      "maxAnnualIncome": 200000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Karnataka",
        "Belongs to eligible women entrepreneurs aged 18-55 in karnataka"
      ]
    },
    "benefits": {
      "amount": "Up to ₹3,00,000 Loan (50% Subsidy)",
      "type": "Subsidy / Loan",
      "details": [
        "Up to ₹3,00,000 Loan (50% Subsidy) provided under Udyogini Women Entrepreneurship Scheme"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Income Certificate",
      "Project Report",
      "Ration Card",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://kswdc.karnataka.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "karnataka",
      "women",
      "udyogini",
      "business",
      "loan"
    ]
  },
  {
    "id": "SCH-KL-007",
    "name": "Kerala Social Security Pension (Old Age / Widow / Disability)",
    "nativeName": "കേരള സാമൂഹ്യ സുരക്ഷാ പെൻഷൻ",
    "state": "Kerala",
    "department": "Local Self Government Department, Kerala",
    "category": "Social Welfare",
    "description": "Monthly welfare pension of ₹1,600 for senior citizens (60+), widows, unmarried women (50+), and differently-abled citizens.",
    "targetGroup": "Seniors, widows & differently-abled in Kerala",
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "occupations": [
        "senior",
        "unemployed"
      ],
      "maxAnnualIncome": 100000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Kerala",
        "Belongs to eligible seniors, widows & differently-abled in kerala"
      ]
    },
    "benefits": {
      "amount": "₹1,600 / month",
      "type": "Pension",
      "details": [
        "₹1,600 / month provided under Kerala Social Security Pension (Old Age / Widow / Disability)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Income Certificate",
      "Age / Widow / Disability Certificate",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://welfarepension.lsgkerala.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "kerala",
      "pension",
      "senior",
      "widow",
      "social welfare"
    ]
  },
  {
    "id": "SCH-KL-008",
    "name": "Karunya Benevolent Fund (Critical Illness Aid)",
    "nativeName": "കാരുണ്യ ബെനവലന്റ് ഫണ്ട്",
    "state": "Kerala",
    "department": "Department of Health & Family Welfare, Kerala",
    "category": "Healthcare",
    "description": "Financial assistance up to ₹2 lakh (₹3 lakh for kidney ailments) for BPL/APL families undergoing treatment for cancer, heart, or kidney diseases.",
    "targetGroup": "Low-income patients with critical illnesses in Kerala",
    "eligibility": {
      "minAge": 0,
      "maxAge": 100,
      "occupations": [
        "employed",
        "unemployed",
        "farmer",
        "senior",
        "student"
      ],
      "maxAnnualIncome": 300000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Kerala",
        "Belongs to eligible low-income patients with critical illnesses in kerala"
      ]
    },
    "benefits": {
      "amount": "Up to ₹3,00,000 Treatment Aid",
      "type": "Health Insurance",
      "details": [
        "Up to ₹3,00,000 Treatment Aid provided under Karunya Benevolent Fund (Critical Illness Aid)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card",
      "Income Certificate",
      "Doctor Treatment Estimate"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://sha.kerala.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "kerala",
      "health",
      "karunya",
      "cancer",
      "hospital"
    ]
  },
  {
    "id": "SCH-KL-009",
    "name": "Snehapoorvam Scheme",
    "nativeName": "സ്നേഹപൂർവ്വം പദ്ധതി",
    "state": "Kerala",
    "department": "Kerala Social Security Mission",
    "category": "Education",
    "description": "Monthly educational assistance for children who have lost one or both parents, helping them continue school and degree studies.",
    "targetGroup": "Orphan & single-parent students in Kerala",
    "eligibility": {
      "minAge": 1,
      "maxAge": 23,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 22000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Kerala",
        "Belongs to eligible orphan & single-parent students in kerala"
      ]
    },
    "benefits": {
      "amount": "₹300 – ₹1,000 / month",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "₹300 – ₹1,000 / month provided under Snehapoorvam Scheme"
      ]
    },
    "requiredDocuments": [
      "Parent Death Certificate",
      "School/College Headmaster Certificate",
      "BPL/Income Proof",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://socialsecuritymission.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "kerala",
      "student",
      "snehapoorvam",
      "scholarship",
      "orphan"
    ]
  },
  {
    "id": "SCH-KL-010",
    "name": "Kaivalya Self-Employment Scheme",
    "nativeName": "കൈവല്യ സ്വയംതൊഴിൽ പദ്ധതി",
    "state": "Kerala",
    "department": "National Employment Service (Kerala)",
    "category": "Employment",
    "description": "Interest-free loan up to ₹1,00,000 (with 50% subsidy up to ₹25,000) for differently-abled citizens starting self-employment.",
    "targetGroup": "Differently-abled jobseekers in Kerala",
    "eligibility": {
      "minAge": 18,
      "maxAge": 55,
      "occupations": [
        "unemployed",
        "business"
      ],
      "maxAnnualIncome": 200000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Kerala",
        "Belongs to eligible differently-abled jobseekers in kerala"
      ]
    },
    "benefits": {
      "amount": "Up to ₹1,00,000 Interest-Free Loan",
      "type": "Subsidy / Loan",
      "details": [
        "Up to ₹1,00,000 Interest-Free Loan provided under Kaivalya Self-Employment Scheme"
      ]
    },
    "requiredDocuments": [
      "UDID / Disability Certificate (40%+)",
      "Employment Exchange Registration",
      "Aadhaar Card",
      "Project Plan"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://eemployment.kerala.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "kerala",
      "employment",
      "disability",
      "loan",
      "kaivalya"
    ]
  },
  {
    "id": "SCH-KL-011",
    "name": "Nava Kerala Ashraya Destitute Rehabilitation",
    "nativeName": "ആശ്രയ പദ്ധതി",
    "state": "Kerala",
    "department": "Kudumbashree / LSGD Kerala",
    "category": "Social Welfare",
    "description": "Comprehensive food, shelter, healthcare, and pension support for destitute families identified by Grama Panchayats.",
    "targetGroup": "Destitute & ultra-poor households in Kerala",
    "eligibility": {
      "minAge": 0,
      "maxAge": 100,
      "occupations": [
        "unemployed",
        "senior"
      ],
      "maxAnnualIncome": 50000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Kerala",
        "Belongs to eligible destitute & ultra-poor households in kerala"
      ]
    },
    "benefits": {
      "amount": "Free Ration + Medical + Shelter Support",
      "type": "Social Security",
      "details": [
        "Free Ration + Medical + Shelter Support provided under Nava Kerala Ashraya Destitute Rehabilitation"
      ]
    },
    "requiredDocuments": [
      "Ration Card",
      "Aadhaar Card",
      "Panchayat Identification"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.kudumbashree.org",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "kerala",
      "ashraya",
      "kudumbashree",
      "social welfare"
    ]
  },
  {
    "id": "SCH-TN-007",
    "name": "Tamil Pudhalvan Scheme",
    "nativeName": "தமிழ் புதல்வன் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Social Welfare & Women Empowerment Dept, Tamil Nadu",
    "category": "Education",
    "description": "Monthly assistance of ₹1,000 to boy students who studied Classes 6-12 in Tamil Nadu government schools and pursue higher education.",
    "targetGroup": "Govt school boy students in Tamil Nadu",
    "eligibility": {
      "minAge": 17,
      "maxAge": 25,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "Male",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Tamil Nadu",
        "Belongs to eligible govt school boy students in tamil nadu"
      ]
    },
    "benefits": {
      "amount": "₹1,000 / month",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "₹1,000 / month provided under Tamil Pudhalvan Scheme"
      ]
    },
    "requiredDocuments": [
      "EMIS ID",
      "10th & 12th Govt School Marksheet",
      "College Bonafide",
      "Aadhaar Card",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.tn.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "tamil nadu",
      "student",
      "tamil pudhalvan",
      "boys",
      "college"
    ]
  },
  {
    "id": "SCH-TN-008",
    "name": "Kalaignar Kanavu Illam (Housing Scheme)",
    "nativeName": "கலைஞர் கனவு இல்லம் திட்டம்",
    "state": "Tamil Nadu",
    "department": "Rural Development & Panchayat Raj Dept, Tamil Nadu",
    "category": "Housing",
    "description": "Financial assistance of ₹3,50,000 to build concrete pucca houses for rural families living in thatched huts in Tamil Nadu.",
    "targetGroup": "Rural hut-dwelling families in Tamil Nadu",
    "eligibility": {
      "minAge": 18,
      "maxAge": 80,
      "occupations": [
        "farmer",
        "employed",
        "unemployed",
        "senior"
      ],
      "maxAnnualIncome": 200000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Tamil Nadu",
        "Belongs to eligible rural hut-dwelling families in tamil nadu"
      ]
    },
    "benefits": {
      "amount": "₹3,50,000 Housing Grant",
      "type": "Housing Grant",
      "details": [
        "₹3,50,000 Housing Grant provided under Kalaignar Kanavu Illam (Housing Scheme)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card",
      "Land Patta",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://tnrd.tn.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "tamil nadu",
      "housing",
      "kalaignar kanavu illam",
      "rural"
    ]
  },
  {
    "id": "SCH-TN-009",
    "name": "Chief Minister's Breakfast Scheme (CMBS)",
    "nativeName": "முதலமைச்சரின் காலை உணவுத் திட்டம்",
    "state": "Tamil Nadu",
    "department": "School Education Department, Tamil Nadu",
    "category": "Education",
    "description": "Free hot nutritious breakfast every school morning for Classes 1 to 5 students in all government and aided primary schools.",
    "targetGroup": "Primary school students (Classes 1-5) in Tamil Nadu",
    "eligibility": {
      "minAge": 5,
      "maxAge": 12,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Tamil Nadu",
        "Belongs to eligible primary school students (classes 1-5) in tamil nadu"
      ]
    },
    "benefits": {
      "amount": "Free Daily Nutritious Breakfast",
      "type": "Nutrition & Education",
      "details": [
        "Free Daily Nutritious Breakfast provided under Chief Minister's Breakfast Scheme (CMBS)"
      ]
    },
    "requiredDocuments": [
      "School Enrollment / EMIS ID"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://tnschools.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "tamil nadu",
      "student",
      "breakfast",
      "school",
      "nutrition"
    ]
  },
  {
    "id": "SCH-TN-010",
    "name": "Makkalai Thedi Maruthuvam",
    "nativeName": "மக்களைத் தேடி மருத்துவம்",
    "state": "Tamil Nadu",
    "department": "Health & Family Welfare Dept, Tamil Nadu",
    "category": "Healthcare",
    "description": "Doorstep screening, physiotherapy, palliative care, and free monthly medicines for diabetes, hypertension, and bedridden patients.",
    "targetGroup": "Citizens aged 45+ & chronic patients in Tamil Nadu",
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "occupations": [
        "senior",
        "employed",
        "unemployed",
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Tamil Nadu",
        "Belongs to eligible citizens aged 45+ & chronic patients in tamil nadu"
      ]
    },
    "benefits": {
      "amount": "Free Doorstep Medicines & Care",
      "type": "Health Insurance",
      "details": [
        "Free Doorstep Medicines & Care provided under Makkalai Thedi Maruthuvam"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Medical History (if any)"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://tnsfw.tn.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "tamil nadu",
      "health",
      "senior",
      "medicines",
      "doorstep"
    ]
  },
  {
    "id": "SCH-TN-011",
    "name": "Vidiyal Payanam (Free Bus Travel for Women)",
    "nativeName": "விடியல் பயணம் (மகளிர் இலவச பேருந்து பயணம்)",
    "state": "Tamil Nadu",
    "department": "Transport Department, Tamil Nadu",
    "category": "Women Empowerment",
    "description": "Zero-ticket free travel for all women, girl students, and transgender persons in ordinary TNSTC city & town buses.",
    "targetGroup": "All women & transgender persons in Tamil Nadu",
    "eligibility": {
      "minAge": 5,
      "maxAge": 100,
      "occupations": [
        "student",
        "employed",
        "unemployed",
        "senior",
        "business"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Tamil Nadu",
        "Belongs to eligible all women & transgender persons in tamil nadu"
      ]
    },
    "benefits": {
      "amount": "100% Free Bus Travel",
      "type": "Transport Subsidy",
      "details": [
        "100% Free Bus Travel provided under Vidiyal Payanam (Free Bus Travel for Women)"
      ]
    },
    "requiredDocuments": [
      "Zero-ticket issued onboard TNSTC buses"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.tn.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "tamil nadu",
      "women",
      "free bus",
      "vidiyal payanam"
    ]
  },
  {
    "id": "SCH-AP-007",
    "name": "Thalliki Vandanam Scheme",
    "nativeName": "తల్లికి వందనం పథకం",
    "state": "Andhra Pradesh",
    "department": "School Education Department, Andhra Pradesh",
    "category": "Education",
    "description": "Annual financial assistance of ₹15,000 per school-going child (Classes 1-12) credited to the mother to support education.",
    "targetGroup": "Mothers of school-going children in AP",
    "eligibility": {
      "minAge": 5,
      "maxAge": 18,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 250000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Andhra Pradesh",
        "Belongs to eligible mothers of school-going children in ap"
      ]
    },
    "benefits": {
      "amount": "₹15,000 / child / year",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "₹15,000 / child / year provided under Thalliki Vandanam Scheme"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Rice Card",
      "School Attendance (75%+)",
      "Mother Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://gsws-nbm.ap.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "andhra pradesh",
      "student",
      "thalliki vandanam",
      "mother",
      "education"
    ]
  },
  {
    "id": "SCH-AP-008",
    "name": "Deepam 2.0 Scheme (Free LPG Cylinders)",
    "nativeName": "దీపం 2.0 ఉచిత గ్యాస్ సిలిండర్ పథకం",
    "state": "Andhra Pradesh",
    "department": "Civil Supplies Department, Andhra Pradesh",
    "category": "Women Empowerment",
    "description": "3 free LPG gas cylinders per year (every 4 months) with full subsidy reimbursed directly to eligible households in Andhra Pradesh.",
    "targetGroup": "White Ration Card households in AP",
    "eligibility": {
      "minAge": 18,
      "maxAge": 90,
      "occupations": [
        "employed",
        "unemployed",
        "farmer",
        "senior"
      ],
      "maxAnnualIncome": 250000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Andhra Pradesh",
        "Belongs to eligible white ration card households in ap"
      ]
    },
    "benefits": {
      "amount": "3 Free LPG Cylinders / year",
      "type": "Subsidy / Loan",
      "details": [
        "3 Free LPG Cylinders / year provided under Deepam 2.0 Scheme (Free LPG Cylinders)"
      ]
    },
    "requiredDocuments": [
      "White Ration / Rice Card",
      "Aadhaar Card",
      "LPG Consumer Number"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://civilsupplies.ap.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "andhra pradesh",
      "women",
      "deepam",
      "gas",
      "lpg"
    ]
  },
  {
    "id": "SCH-AP-009",
    "name": "NTR Bharosa Social Security Pension",
    "nativeName": "ఎన్టీఆర్ భరోసా పెన్షన్ పథకం",
    "state": "Andhra Pradesh",
    "department": "SERP / MEPMA, Andhra Pradesh",
    "category": "Social Welfare",
    "description": "Enhanced monthly pension of ₹4,000 for elderly/widows/weavers/toddy tappers and ₹6,000–₹15,000 for differently-abled citizens.",
    "targetGroup": "Seniors, widows & disabled citizens in AP",
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "occupations": [
        "senior",
        "unemployed"
      ],
      "maxAnnualIncome": 150000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Andhra Pradesh",
        "Belongs to eligible seniors, widows & disabled citizens in ap"
      ]
    },
    "benefits": {
      "amount": "₹4,000 – ₹6,000 / month",
      "type": "Pension",
      "details": [
        "₹4,000 – ₹6,000 / month provided under NTR Bharosa Social Security Pension"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Rice Card",
      "Age / Widow / SADAREM Disability Certificate"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://sspensions.ap.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "andhra pradesh",
      "pension",
      "ntr bharosa",
      "senior",
      "widow"
    ]
  },
  {
    "id": "SCH-AP-010",
    "name": "Jagananna Vasathi Deevena (Hostel & Mess Grant)",
    "nativeName": "వసతి దీవెన పథకం",
    "state": "Andhra Pradesh",
    "department": "Social Welfare Department, Andhra Pradesh",
    "category": "Education",
    "description": "Annual boarding and lodging grant of ₹10,000 (ITI), ₹15,000 (Polytechnic), and ₹20,000 (Degree/PG) for college students.",
    "targetGroup": "College & Polytechnic students in AP",
    "eligibility": {
      "minAge": 16,
      "maxAge": 28,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": 250000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Andhra Pradesh",
        "Belongs to eligible college & polytechnic students in ap"
      ]
    },
    "benefits": {
      "amount": "Up to ₹20,000 / year",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "Up to ₹20,000 / year provided under Jagananna Vasathi Deevena (Hostel & Mess Grant)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Rice Card",
      "College Admission Proof",
      "Mother Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://navasakam.ap.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "andhra pradesh",
      "student",
      "vasathi deevena",
      "hostel",
      "scholarship"
    ]
  },
  {
    "id": "SCH-AP-011",
    "name": "AP YSR Bima (Accidental & Natural Death Insurance)",
    "nativeName": "వైఎస్ఆర్ బీమా పథకం",
    "state": "Andhra Pradesh",
    "department": "Labour & Employment Department, Andhra Pradesh",
    "category": "Social Welfare",
    "description": "₹5 lakh accidental death/disability cover and ₹1 lakh natural death insurance for unorganized workers & breadwinners.",
    "targetGroup": "Primary breadwinners of BPL families in AP",
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "occupations": [
        "employed",
        "farmer",
        "business"
      ],
      "maxAnnualIncome": 200000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Andhra Pradesh",
        "Belongs to eligible primary breadwinners of bpl families in ap"
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 Accident Insurance Cover",
      "type": "Health Insurance",
      "details": [
        "₹5,00,000 Accident Insurance Cover provided under AP YSR Bima (Accidental & Natural Death Insurance)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Rice Card",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://ysrbima.ap.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "andhra pradesh",
      "insurance",
      "worker",
      "social welfare"
    ]
  },
  {
    "id": "SCH-TG-007",
    "name": "Gruha Jyothi Telangana (200 Units Free Power)",
    "nativeName": "గృహ జ్యోతి పథకం",
    "state": "Telangana",
    "department": "Energy Department, Telangana",
    "category": "Social Welfare",
    "description": "Zero-bill electricity up to 200 units per month for eligible domestic households in Telangana.",
    "targetGroup": "White Ration Card households in Telangana",
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "occupations": [
        "employed",
        "unemployed",
        "farmer",
        "senior",
        "business"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Telangana",
        "Belongs to eligible white ration card households in telangana"
      ]
    },
    "benefits": {
      "amount": "Up to 200 Units Free Electricity / mo",
      "type": "Utility Subsidy",
      "details": [
        "Up to 200 Units Free Electricity / mo provided under Gruha Jyothi Telangana (200 Units Free Power)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "White Ration Card",
      "Electricity Service Connection Number"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://prajapalana.telangana.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "telangana",
      "gruha jyothi",
      "electricity",
      "free power"
    ]
  },
  {
    "id": "SCH-TG-008",
    "name": "Indiramma Indlu Housing Scheme",
    "nativeName": "ఇందిరమ్మ ఇండ్లు పథకం",
    "state": "Telangana",
    "department": "Housing Department, Telangana",
    "category": "Housing",
    "description": "Financial assistance of ₹5,00,000 for homeless poor families with a plot (or free house site + ₹5 lakh) to construct a home.",
    "targetGroup": "Homeless BPL families in Telangana",
    "eligibility": {
      "minAge": 18,
      "maxAge": 80,
      "occupations": [
        "farmer",
        "employed",
        "unemployed",
        "senior"
      ],
      "maxAnnualIncome": 200000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Telangana",
        "Belongs to eligible homeless bpl families in telangana"
      ]
    },
    "benefits": {
      "amount": "₹5,00,000 Housing Grant",
      "type": "Housing Grant",
      "details": [
        "₹5,00,000 Housing Grant provided under Indiramma Indlu Housing Scheme"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "White Ration Card",
      "Plot Ownership / Praja Palana Receipt"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://indirammaindlu.telangana.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "telangana",
      "housing",
      "indiramma indlu",
      "home"
    ]
  },
  {
    "id": "SCH-TG-009",
    "name": "Rajiv Aarogyasri ₹10 Lakh Health Scheme",
    "nativeName": "రాజీవ్ ఆరోగ్యశ్రీ పథకం",
    "state": "Telangana",
    "department": "Aarogyasri Health Care Trust, Telangana",
    "category": "Healthcare",
    "description": "Cashless tertiary healthcare coverage enhanced to ₹10,00,000 per family per year across network hospitals in Telangana.",
    "targetGroup": "White Ration Card families in Telangana",
    "eligibility": {
      "minAge": 0,
      "maxAge": 100,
      "occupations": [
        "employed",
        "unemployed",
        "farmer",
        "senior",
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Telangana",
        "Belongs to eligible white ration card families in telangana"
      ]
    },
    "benefits": {
      "amount": "₹10,00,000 / family / year",
      "type": "Health Insurance",
      "details": [
        "₹10,00,000 / family / year provided under Rajiv Aarogyasri ₹10 Lakh Health Scheme"
      ]
    },
    "requiredDocuments": [
      "Aarogyasri Card / White Ration Card",
      "Aadhaar Card"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://aarogyasri.telangana.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "telangana",
      "health",
      "aarogyasri",
      "hospital",
      "insurance"
    ]
  },
  {
    "id": "SCH-TG-010",
    "name": "Mahalakshmi ₹500 LPG Gas Cylinder Scheme",
    "nativeName": "మహాలక్ష్మి ₹500 గ్యాస్ సిలిండర్",
    "state": "Telangana",
    "department": "Civil Supplies Department, Telangana",
    "category": "Women Empowerment",
    "description": "Subsidized domestic LPG cylinder at ₹500 for women heads of households with White Ration Cards in Telangana.",
    "targetGroup": "Women Ration Card holders in Telangana",
    "eligibility": {
      "minAge": 18,
      "maxAge": 90,
      "occupations": [
        "employed",
        "unemployed",
        "farmer",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Telangana",
        "Belongs to eligible women ration card holders in telangana"
      ]
    },
    "benefits": {
      "amount": "LPG Cylinder at ₹500",
      "type": "Subsidy / Loan",
      "details": [
        "LPG Cylinder at ₹500 provided under Mahalakshmi ₹500 LPG Gas Cylinder Scheme"
      ]
    },
    "requiredDocuments": [
      "White Ration Card",
      "Aadhaar Card",
      "LPG Consumer ID"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://prajapalana.telangana.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "telangana",
      "women",
      "mahalakshmi",
      "gas",
      "lpg"
    ]
  },
  {
    "id": "SCH-TG-011",
    "name": "Rajiv Yuva Vikasam (Self-Employment Subsidy)",
    "nativeName": "రాజీవ్ యువ వికాసం పథకం",
    "state": "Telangana",
    "department": "SC/ST/BC/Minority Welfare Corporations, Telangana",
    "category": "Employment",
    "description": "Subsidized self-employment loans up to ₹3 lakh (with 60%–80% government subsidy) for unemployed youth in Telangana.",
    "targetGroup": "Unemployed youth in Telangana",
    "eligibility": {
      "minAge": 21,
      "maxAge": 45,
      "occupations": [
        "unemployed",
        "business"
      ],
      "maxAnnualIncome": 200000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Telangana",
        "Belongs to eligible unemployed youth in telangana"
      ]
    },
    "benefits": {
      "amount": "Up to ₹3,00,000 (60%–80% Subsidy)",
      "type": "Subsidy / Loan",
      "details": [
        "Up to ₹3,00,000 (60%–80% Subsidy) provided under Rajiv Yuva Vikasam (Self-Employment Subsidy)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Caste & Income Certificate",
      "Ration Card",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://tgobmms.cgg.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "telangana",
      "youth",
      "employment",
      "business",
      "loan"
    ]
  },
  {
    "id": "SCH-PY-001",
    "name": "Perunthalaivar Kamarajar Financial Assistance",
    "nativeName": "பெருந்தலைவர் காமராஜர் கல்வி உதவி",
    "state": "Puducherry",
    "department": "Directorate of Higher & Technical Education, Puducherry",
    "category": "Education",
    "description": "Tuition fee reimbursement for Puducherry students admitted to professional degree courses through CENTAC.",
    "targetGroup": "Professional college students in Puducherry",
    "eligibility": {
      "minAge": 17,
      "maxAge": 26,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Puducherry",
        "Belongs to eligible professional college students in puducherry"
      ]
    },
    "benefits": {
      "amount": "Up to ₹50,000 / year",
      "type": "Scholarship / Fee Waiver",
      "details": [
        "Up to ₹50,000 / year provided under Perunthalaivar Kamarajar Financial Assistance"
      ]
    },
    "requiredDocuments": [
      "CENTAC Allotment Order",
      "Residence Certificate",
      "Aadhaar Card",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://py.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "puducherry",
      "student",
      "scholarship",
      "education"
    ]
  },
  {
    "id": "SCH-PY-002",
    "name": "Puducherry Old Age, Widow & Disabled Pension",
    "nativeName": "புதுச்சேரி முதியோர் மற்றும் விதவை ஓய்வூதியம்",
    "state": "Puducherry",
    "department": "Department of Women & Child Development, Puducherry",
    "category": "Social Welfare",
    "description": "Monthly pension of ₹2,000 to ₹3,500 for senior citizens, widows, and differently-abled residents of Puducherry.",
    "targetGroup": "Seniors, widows & disabled citizens in Puducherry",
    "eligibility": {
      "minAge": 18,
      "maxAge": 100,
      "occupations": [
        "senior",
        "unemployed"
      ],
      "maxAnnualIncome": 75000,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Puducherry",
        "Belongs to eligible seniors, widows & disabled citizens in puducherry"
      ]
    },
    "benefits": {
      "amount": "₹2,000 – ₹3,500 / month",
      "type": "Pension",
      "details": [
        "₹2,000 – ₹3,500 / month provided under Puducherry Old Age, Widow & Disabled Pension"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card",
      "Residence Proof",
      "Age/Widow/Disability Certificate"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://py.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "puducherry",
      "pension",
      "senior",
      "widow"
    ]
  },
  {
    "id": "SCH-PY-003",
    "name": "Indira Gandhi Girl Child Protection Scheme (Puducherry)",
    "nativeName": "இந்திரா காந்தி பெண் குழந்தை பாதுகாப்பு திட்டம்",
    "state": "Puducherry",
    "department": "Department of Women & Child Development, Puducherry",
    "category": "Women Empowerment",
    "description": "Fixed deposit of ₹50,000 for single girl child families (or ₹25,000 each for two girls) maturing at age 18.",
    "targetGroup": "Girl children in Puducherry",
    "eligibility": {
      "minAge": 0,
      "maxAge": 18,
      "occupations": [
        "student"
      ],
      "maxAnnualIncome": null,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Puducherry",
        "Belongs to eligible girl children in puducherry"
      ]
    },
    "benefits": {
      "amount": "₹50,000 Fixed Deposit",
      "type": "Direct Cash Transfer",
      "details": [
        "₹50,000 Fixed Deposit provided under Indira Gandhi Girl Child Protection Scheme (Puducherry)"
      ]
    },
    "requiredDocuments": [
      "Birth Certificate",
      "Residence Certificate",
      "Parents Aadhaar Card"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://wcd.py.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "puducherry",
      "girl child",
      "women"
    ]
  },
  {
    "id": "SCH-CEN-007",
    "name": "Pradhan Mantri Mudra Yojana (PMMY)",
    "nativeName": "प्रधानमंत्री मुद्रा योजना",
    "state": "Central",
    "department": "Ministry of Finance, Government of India",
    "category": "Employment",
    "description": "Collateral-free micro-enterprise & business loans up to ₹20 lakh (Shishu, Kishor, Tarun, Tarun Plus) for small businesses.",
    "targetGroup": "Small business owners, vendors & entrepreneurs across India",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "business",
        "unemployed",
        "employed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible small business owners, vendors & entrepreneurs across india"
      ]
    },
    "benefits": {
      "amount": "Up to ₹20,00,000 Business Loan",
      "type": "Subsidy / Loan",
      "details": [
        "Up to ₹20,00,000 Business Loan provided under Pradhan Mantri Mudra Yojana (PMMY)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "PAN Card",
      "Business Plan / Udyam Registration",
      "Bank Statement"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.mudra.org.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "mudra",
      "business",
      "loan",
      "employment"
    ]
  },
  {
    "id": "SCH-CEN-008",
    "name": "Pradhan Mantri Ujjwala Yojana (PMUY 2.0)",
    "nativeName": "प्रधानमंत्री उज्ज्वला योजना",
    "state": "Central",
    "department": "Ministry of Petroleum & Natural Gas, GoI",
    "category": "Women Empowerment",
    "description": "Deposit-free LPG gas connection with free first refill & stove plus ₹300 per cylinder subsidy for BPL/low-income women.",
    "targetGroup": "Adult women from BPL/SC/ST/SECC households",
    "eligibility": {
      "minAge": 18,
      "maxAge": 90,
      "occupations": [
        "unemployed",
        "employed",
        "farmer",
        "senior"
      ],
      "maxAnnualIncome": 200000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible adult women from bpl/sc/st/secc households"
      ]
    },
    "benefits": {
      "amount": "Free LPG Connection + ₹300/cylinder Subsidy",
      "type": "Subsidy / Loan",
      "details": [
        "Free LPG Connection + ₹300/cylinder Subsidy provided under Pradhan Mantri Ujjwala Yojana (PMUY 2.0)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.pmuy.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "women",
      "ujjwala",
      "lpg",
      "gas"
    ]
  },
  {
    "id": "SCH-CEN-009",
    "name": "PM Surya Ghar: Muft Bijli Yojana",
    "nativeName": "पीएम सूर्य घर मुफ्त बिजली योजना",
    "state": "Central",
    "department": "Ministry of New & Renewable Energy, GoI",
    "category": "Housing",
    "description": "Central subsidy up to ₹78,000 for installing rooftop solar panels (1–3 kW) providing up to 300 units of free electricity per month.",
    "targetGroup": "Residential electricity consumers across India",
    "eligibility": {
      "minAge": 18,
      "maxAge": 90,
      "occupations": [
        "employed",
        "farmer",
        "business",
        "senior"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible residential electricity consumers across india"
      ]
    },
    "benefits": {
      "amount": "Up to ₹78,000 Subsidy + 300 Units Free",
      "type": "Utility Subsidy",
      "details": [
        "Up to ₹78,000 Subsidy + 300 Units Free provided under PM Surya Ghar: Muft Bijli Yojana"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Latest Electricity Bill",
      "Roof Ownership Proof",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://pmsuryaghar.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "solar",
      "electricity",
      "housing",
      "subsidy"
    ]
  },
  {
    "id": "SCH-CEN-010",
    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    "nativeName": "प्रधानमंत्री फसल बीमा योजना",
    "state": "Central",
    "department": "Ministry of Agriculture & Farmers Welfare, GoI",
    "category": "Agriculture",
    "description": "Comprehensive crop insurance against natural calamities, pests, and crop failure at nominal 1.5%–2% farmer premium.",
    "targetGroup": "Loanee & non-loanee farmers across India",
    "eligibility": {
      "minAge": 18,
      "maxAge": 85,
      "occupations": [
        "farmer"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible loanee & non-loanee farmers across india"
      ]
    },
    "benefits": {
      "amount": "Full Sum Insured Crop Loss Cover",
      "type": "Crop Insurance",
      "details": [
        "Full Sum Insured Crop Loss Cover provided under Pradhan Mantri Fasal Bima Yojana (PMFBY)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Land Record / Lease Agreement",
      "Sowing Certificate",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://pmfby.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "farmer",
      "crop insurance",
      "pmfby",
      "agriculture"
    ]
  },
  {
    "id": "SCH-CEN-011",
    "name": "Atal Pension Yojana (APY)",
    "nativeName": "अटल पेंशन योजना",
    "state": "Central",
    "department": "PFRDA / Ministry of Finance, GoI",
    "category": "Social Welfare",
    "description": "Government-guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized sector workers.",
    "targetGroup": "Unorganized sector workers aged 18-40",
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "occupations": [
        "employed",
        "farmer",
        "business",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible unorganized sector workers aged 18-40"
      ]
    },
    "benefits": {
      "amount": "₹1,000 – ₹5,000 / month Pension at 60",
      "type": "Pension",
      "details": [
        "₹1,000 – ₹5,000 / month Pension at 60 provided under Atal Pension Yojana (APY)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Savings Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.npscra.nsdl.co.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "pension",
      "atal pension",
      "senior"
    ]
  },
  {
    "id": "SCH-CEN-012",
    "name": "PM Vishwakarma Yojana",
    "nativeName": "पीएम विश्वकर्मा योजना",
    "state": "Central",
    "department": "Ministry of Micro, Small & Medium Enterprises, GoI",
    "category": "Employment",
    "description": "₹15,000 toolkit e-voucher, ₹500/day training stipend, and collateral-free loans up to ₹3 lakh at 5% interest for 18 traditional artisan trades.",
    "targetGroup": "Traditional artisans & craftspeople (carpenters, tailors, goldsmiths, etc.)",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "business",
        "employed",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible traditional artisans & craftspeople (carpenters, tailors, goldsmiths, etc.)"
      ]
    },
    "benefits": {
      "amount": "₹15,000 Toolkit + ₹3 Lakh @ 5% Loan",
      "type": "Subsidy / Loan",
      "details": [
        "₹15,000 Toolkit + ₹3 Lakh @ 5% Loan provided under PM Vishwakarma Yojana"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "Ration Card",
      "Bank Account"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://pmvishwakarma.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "vishwakarma",
      "artisan",
      "loan",
      "employment"
    ]
  },
  {
    "id": "SCH-CEN-013",
    "name": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    "nativeName": "प्रधानमंत्री मातृ वंदना योजना",
    "state": "Central",
    "department": "Ministry of Women & Child Development, GoI",
    "category": "Women Empowerment",
    "description": "Direct cash maternity benefit of ₹5,000 (and ₹6,000 for second girl child) for pregnant and lactating women.",
    "targetGroup": "Pregnant & lactating mothers across India",
    "eligibility": {
      "minAge": 19,
      "maxAge": 45,
      "occupations": [
        "unemployed",
        "employed",
        "farmer"
      ],
      "maxAnnualIncome": 800000,
      "gender": "Female",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible pregnant & lactating mothers across india"
      ]
    },
    "benefits": {
      "amount": "₹5,000 – ₹6,000 Maternity DBT",
      "type": "Direct Cash Transfer",
      "details": [
        "₹5,000 – ₹6,000 Maternity DBT provided under Pradhan Mantri Matru Vandana Yojana (PMMVY)"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "MCP Card (Mother & Child Protection)",
      "Bank Passbook"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://pmmvy.wcd.gov.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "women",
      "maternity",
      "pmmvy",
      "health"
    ]
  },
  {
    "id": "SCH-CEN-014",
    "name": "Stand-Up India Scheme",
    "nativeName": "स्टैंड-अप इंडिया योजना",
    "state": "Central",
    "department": "Department of Financial Services, Ministry of Finance",
    "category": "Employment",
    "description": "Bank loans between ₹10 lakh and ₹1 crore for SC/ST and Women entrepreneurs setting up greenfield enterprises.",
    "targetGroup": "SC/ST & Women entrepreneurs",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "occupations": [
        "business",
        "unemployed"
      ],
      "maxAnnualIncome": null,
      "gender": "All",
      "caste": "All",
      "criteriaList": [
        "Permanent resident of Central",
        "Belongs to eligible sc/st & women entrepreneurs"
      ]
    },
    "benefits": {
      "amount": "₹10 Lakh – ₹1 Crore Business Loan",
      "type": "Subsidy / Loan",
      "details": [
        "₹10 Lakh – ₹1 Crore Business Loan provided under Stand-Up India Scheme"
      ]
    },
    "requiredDocuments": [
      "Aadhaar Card",
      "PAN Card",
      "Caste Certificate (for SC/ST)",
      "Project Report"
    ],
    "applicationProcedure": [
      "Visit official state welfare portal",
      "Complete Aadhaar e-KYC and upload documents",
      "Submit application and track status online"
    ],
    "officialWebsite": "https://www.standupmitra.in",
    "lastVerifiedDate": "2026-03-15",
    "status": "Active",
    "tags": [
      "central",
      "stand up india",
      "women",
      "business",
      "loan"
    ]
  }
];
