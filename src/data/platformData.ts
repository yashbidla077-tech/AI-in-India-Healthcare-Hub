import type {
  AbhaYearlyPoint,
  FaqItem,
  GovernmentInitiative,
  KpiStat,
  NewsItem,
  ResearchPillar,
  RuralPillar,
  RuralScenario,
  SearchEntry,
  SolutionItem,
  StartupItem,
} from '../types';

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_india_ai_health_1798540714001.jpg',
  diseaseDetection: '/src/assets/images/solution_disease_detection_1798540714502.jpg',
  medicalImaging: '/src/assets/images/solution_medical_imaging_1798540715329.jpg',
  roboticSurgery: '/src/assets/images/solution_robotic_surgery_1798540715442.jpg',
  ruralHealth: '/src/assets/images/rural_health_india_1798540715758.jpg',
  researchBiotech: '/src/assets/images/research_biotech_india_1798540718408.jpg',
} as const;

export const KEY_STATISTICS: KpiStat[] = [
  {
    id: 'abha',
    label: 'ABHA Health Accounts Created',
    numericValue: 94.87,
    decimals: 2,
    suffix: ' Cr+',
    unit: 'Cumulative IDs',
    timeframe: 'NHA / PIB · July 2026',
    sourceLabel: 'Press Information Bureau (GoI)',
    sourceUrl: 'https://abdm.gov.in/',
  },
  {
    id: 'esanjeevani',
    label: 'eSanjeevani Teleconsultations',
    numericValue: 50,
    decimals: 0,
    suffix: ' Cr+',
    unit: 'Remote visits',
    timeframe: 'MoHFW / PIB · 2026',
    sourceLabel: 'eSanjeevani National Portal',
    sourceUrl: 'https://esanjeevani.mohfw.gov.in/',
  },
  {
    id: 'pmjay',
    label: 'Ayushman PM-JAY Cards Issued',
    numericValue: 45.5,
    decimals: 1,
    suffix: ' Cr+',
    unit: 'Beneficiary cards',
    timeframe: 'NHA / PIB · 2026',
    sourceLabel: 'PM-JAY Official Portal',
    sourceUrl: 'https://pmjay.gov.in/',
  },
  {
    id: 'patents',
    label: 'India Global Rank in AI Medical Patents',
    numericValue: 18,
    decimals: 0,
    suffix: 'th',
    unit: 'Global standing',
    timeframe: 'EPO Study · Reported 2025–26',
    sourceLabel: 'IndiaAI National Portal',
    sourceUrl: 'https://indiaai.gov.in/',
  },
];

export const ABHA_GROWTH_DATA: AbhaYearlyPoint[] = [
  { year: '2021', accountsCrore: 14.7, note: 'National launch of ABDM in Sept 2021' },
  { year: '2022', accountsCrore: 30.4, note: 'State onboarding & health app integrations' },
  { year: '2023', accountsCrore: 50.6, note: 'Hospital scan-and-share OPD scaling' },
  { year: '2024', accountsCrore: 72.2, note: 'Rapid expansion of linked health records' },
  { year: '2025', accountsCrore: 84.5, note: 'Broader clinic & diagnostic lab adoption' },
  { year: '2026', accountsCrore: 94.87, note: 'Mid-2026 milestone (scaling past 97 Cr)' },
];

export const INFRASTRUCTURE_METRICS = [
  { label: 'Linked Health Records (LHR)', value: '110 Cr+', detail: 'Digitally linked to ABHA accounts' },
  { label: 'Health Facility Registry (HFR)', value: '5.36 Lakh+', detail: 'Verified hospitals, clinics & labs' },
  { label: 'Healthcare Professionals (HPR)', value: '10.09 Lakh+', detail: 'Verified medical practitioners' },
  { label: 'PM-JAY Empanelled Hospitals', value: '38,400+', detail: 'Public & private cashless network' },
];

export const ESANJEEVANI_METRICS = [
  { label: 'Ayushman Arogya Mandir Spokes', value: '1.42 Lakh+' },
  { label: 'Connected Medical Hubs', value: '19,473' },
  { label: 'Online OPDs Operational', value: '901' },
  { label: 'Registered Healthcare Providers', value: '2.41 Lakh+' },
];

export const ESANJEEVANI_DEMOGRAPHICS = [
  { label: 'Women Beneficiaries', percent: 57.14, description: 'Share of total teleconsultations utilized by women' },
  { label: 'Adults Aged 46+ Years', percent: 40.15, description: 'Share of consultations serving older age cohorts' },
];

export const AI_SOLUTIONS: SolutionItem[] = [
  {
    id: 'disease-detection',
    title: 'AI-Powered Disease Detection',
    category: 'Diagnostics',
    shortDescription:
      'Computer-aided screening models assist clinicians in flagging tuberculosis, diabetic retinopathy, breast cancer, and cardiac anomalies earlier.',
    overview:
      'Early detection is crucial in India, where high patient volumes and specialist shortages can delay referrals. AI screening systems analyze chest X-rays, retinal photographs, thermal scans, ECG waveforms, and even cough acoustics to prioritize high-risk cases for physician review.',
    image: GENERATED_IMAGES.diseaseDetection,
    indianContext:
      'Widely piloted in India for community tuberculosis screening (including computer-aided chest X-ray reading and cough-sound screening programs), non-invasive thermal breast screening, and portable diabetic retinopathy detection in primary care camps.',
    workflowSteps: [
      'Frontline worker captures a chest X-ray, retinal scan, ECG, or thermal image.',
      'AI model flags potential abnormalities with visual attention overlays within seconds.',
      'Prioritized case is routed to a qualified doctor or specialist for clinical confirmation.',
      'Confirmed referral and follow-up summary are logged into the patient’s digital health record.',
    ],
    considerations: [
      'Screening outputs are decision-support signals, never standalone final diagnoses.',
      'Models must be clinically validated across diverse Indian demographics and imaging hardware.',
      'Clear referral pathways and confirmatory laboratory tests remain mandatory.',
    ],
    relatedStartups: ['Qure.ai', 'Niramai Health Analytix', 'Wadhwani AI', 'Remidio Innovative Solutions'],
    suggestedPrompt: 'How is AI-assisted screening used for early tuberculosis and diabetic retinopathy detection in India?',
  },
  {
    id: 'medical-imaging',
    title: 'Medical Image Analysis',
    category: 'Diagnostics',
    shortDescription:
      'Deep learning tools support radiologists and pathologists by structuring CT, MRI, X-ray, and microscopy workflows for faster triage.',
    overview:
      'Diagnostic imaging volumes in Indian tertiary hospitals and tier-2 diagnostic centers have expanded faster than the radiologist workforce. AI imaging software assists with triaging urgent head CTs, measuring lung nodules, automating blood-smear slide review, and reducing turnaround times.',
    image: GENERATED_IMAGES.medicalImaging,
    indianContext:
      'Indian hospitals and diagnostic networks deploy domestically built radiology and digital pathology tools to speed up stroke, trauma, respiratory, and hematology reporting while preserving final sign-off by radiologists and pathologists.',
    workflowSteps: [
      'Digital scan or microscopy slide is securely transmitted from PACS or imaging hardware.',
      'Deep learning pipeline segments anatomical structures and identifies urgent findings.',
      'Priority queue surfaces critical cases (such as intracranial bleed or acute findings) first.',
      'Specialist reviews structured measurements, adjusts if needed, and signs the clinical report.',
    ],
    considerations: [
      'Interoperability with legacy DICOM systems and varying scan resolutions is essential.',
      'Human-in-the-loop verification prevents over-reliance on automated annotations.',
      'Regulatory clearance (such as CDSCO pathways) governs clinical deployment in India.',
    ],
    relatedStartups: ['Qure.ai', 'SigTuple'],
    suggestedPrompt: 'What is the role of AI in radiology and digital pathology in Indian hospitals?',
  },
  {
    id: 'robotic-surgery',
    title: 'Robotic-Assisted Surgery',
    category: 'Clinical Care',
    shortDescription:
      'Precision surgical robotics and computer vision enhance minimally invasive procedures, surgeon ergonomics, and remote teleproctoring.',
    overview:
      'Robotic-assisted surgical systems translate a surgeon’s hand movements into tremor-filtered, articulated micro-movements inside the patient. When combined with AI-assisted imaging, workflow analytics, and training simulators, they expand surgical precision across urology, oncology, gynecology, and cardiac procedures.',
    image: GENERATED_IMAGES.roboticSurgery,
    indianContext:
      'India has begun manufacturing indigenous surgical robotics platforms such as the CDSCO-approved SSi Mantra system, reducing capital costs compared to imported platforms and demonstrating long-distance telesurgery and teleproctoring milestones.',
    workflowSteps: [
      'Pre-operative CT/MRI imaging assists the surgical team with anatomical planning.',
      'Surgeon operates a high-definition console controlling articulated robotic instruments.',
      'Optical magnification and motion scaling support minimally invasive tissue dissection.',
      'Post-operative recovery metrics help refine surgical training and hospital protocols.',
    ],
    considerations: [
      'The surgeon remains completely in control; modern clinical robots are assisted, not autonomous.',
      'High training investment, sterile consumables, and reliable connectivity govern adoption.',
      'Long-term outcome registries are key to evaluating cost-effectiveness for public hospitals.',
    ],
    relatedStartups: ['SS Innovations'],
    suggestedPrompt: 'How is indigenous robotic-assisted surgery developing in India, including SSi Mantra?',
  },
  {
    id: 'virtual-assistants',
    title: 'AI-Powered Virtual Health Assistants',
    category: 'Clinical Care',
    shortDescription:
      'Multilingual conversational tools help patients navigate appointments, medication reminders, care instructions, and general health education.',
    overview:
      'Language diversity is a core reality in Indian healthcare. AI-powered conversational interfaces using speech recognition and natural language processing can guide citizens in regional languages on appointment booking, vaccination schedules, clinic navigation, and structured symptom-history intake before seeing a physician.',
    artworkKind: 'assistant',
    indianContext:
      'Health-tech platforms and public-health programs are exploring voice-first and messaging-based assistants in Hindi, Tamil, Telugu, Marathi, Bengali, and other Indian languages to improve accessibility for low-literacy and rural populations.',
    workflowSteps: [
      'Patient interacts via voice or text in a preferred regional language.',
      'Assistant captures structured administrative details or provides vetted educational guidance.',
      'Pre-visit summary is optionally shared with a clinician to reduce documentation burden.',
      'Red-flag inputs immediately trigger escalation notices directing users to emergency services or clinicians.',
    ],
    considerations: [
      'Strict guardrails are mandatory so assistants never invent diagnoses or alter prescriptions.',
      'Robust regional-language evaluation is necessary to prevent mistranslation errors.',
      'Transparent disclosure must make clear when a user is interacting with software rather than a doctor.',
    ],
    relatedStartups: ['Wadhwani AI'],
    suggestedPrompt: 'Why are multilingual voice-based AI assistants important for Indian healthcare?',
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Healthcare Analytics',
    category: 'Operations',
    shortDescription:
      'Statistical and machine learning models help hospitals forecast bed demand, detect early patient deterioration, and strengthen outbreak surveillance.',
    overview:
      'Hospitals and public health agencies collect vast streams of vital signs, lab results, admission logs, and seasonal disease data. Predictive analytics converts those signals into early warnings for clinical deterioration in general wards, ICU capacity bottlenecks, medication stockouts, and vector-borne disease surges.',
    artworkKind: 'analytics',
    indianContext:
      'Indian hospitals deploy contactless continuous vital-sign monitoring with early warning alerts in general wards to catch deterioration earlier, while public health programs analyze seasonal trends for dengue, malaria, and maternal risk tracking.',
    workflowSteps: [
      'De-identified operational or continuous sensor data streams into a secure analytics layer.',
      'Risk models identify abnormal vital trends, readmission probability, or resource surges.',
      'Actionable alerts notify nursing teams, administrators, or district epidemiologists.',
      'Human teams verify clinical context and allocate beds, staff, or interventions proactively.',
    ],
    considerations: [
      'Alert fatigue occurs if models produce too many false positives without clinical workflow fit.',
      'Data completeness and standardized coding across facilities determine forecast reliability.',
      'Privacy safeguards must protect sensitive patient records during cross-facility aggregation.',
    ],
    relatedStartups: ['Dozee', 'Tricog Health'],
    suggestedPrompt: 'How do predictive analytics and early warning systems improve patient safety in Indian hospitals?',
  },
  {
    id: 'drug-discovery',
    title: 'Drug Discovery and Development',
    category: 'Research',
    shortDescription:
      'Computational biology and generative models accelerate molecular screening, target identification, and clinical trial design.',
    overview:
      'India is a major global pharmaceutical manufacturer, yet novel drug discovery has historically been slow and capital-intensive. AI helps biomedical researchers predict protein structures, simulate molecule-target binding, repurpose existing approved drugs, and optimize clinical trial cohort eligibility.',
    artworkKind: 'drug-discovery',
    indianContext:
      'Academic institutions, biotech startups, and national programs under ICMR and IndiaAI are expanding GPU compute and curated biomedical datasets to accelerate research on infectious diseases, oncology, and antimicrobial resistance relevant to India.',
    workflowSteps: [
      'Literature and biological datasets highlight candidate protein targets for a disease.',
      'In-silico models screen millions of candidate compounds for potency and toxicity risks.',
      'Top candidates advance to wet-lab validation, preclinical studies, and regulated clinical trials.',
      'AI assists pharmacovigilance by detecting post-market safety signals faster.',
    ],
    considerations: [
      'AI accelerates early-stage screening, but lab experiments and human trials remain irreplaceable.',
      'High-quality Indian genomic and clinical trial data is needed for region-specific therapeutics.',
      'Clear intellectual property and reproducibility frameworks support open biomedical collaboration.',
    ],
    relatedStartups: ['OncoStem Diagnostics'],
    suggestedPrompt: 'How is AI supporting drug discovery and biomedical research in India?',
  },
  {
    id: 'personalized-medicine',
    title: 'Personalized Medicine',
    category: 'Research',
    shortDescription:
      'Combining clinical history, biomarkers, and genomics helps clinicians tailor cancer therapies and preventive care to individual risk profiles.',
    overview:
      'Patients with the same broad diagnosis often respond differently to identical treatments. Personalized or precision medicine integrates genomic profiling, molecular pathology biomarkers, and longitudinal health data so oncologists and specialists can calibrate treatment intensity and reduce unnecessary side effects.',
    artworkKind: 'personalized',
    indianContext:
      'Indian oncology diagnostics innovators use prognostic biomarker tests with machine learning models—such as breast cancer recurrence risk profiling tailored to Asian and Indian patient cohorts—to help avoid unnecessary chemotherapy in low-risk cases.',
    workflowSteps: [
      'Clinician orders validated molecular, proteomic, or genomic profiling alongside standard pathology.',
      'Analytical model computes individualized recurrence or treatment-response probability.',
      'Multidisciplinary tumor board interprets results alongside age, stage, and comorbidities.',
      'Care plan balances treatment effectiveness, toxicity reduction, and affordability.',
    ],
    considerations: [
      'Cost and lab accessibility currently limit precision oncology outside major urban centers.',
      'Models trained solely on Western cohorts can misestimate risk in South Asian populations.',
      'Genetic privacy and informed consent require rigorous institutional governance.',
    ],
    relatedStartups: ['OncoStem Diagnostics'],
    suggestedPrompt: 'How does personalized medicine and biomarker testing help oncology care in India?',
  },
  {
    id: 'telemedicine-rpm',
    title: 'Telemedicine & Remote Patient Monitoring',
    category: 'Clinical Care',
    shortDescription:
      'Connected diagnostic kits, contactless sensors, and digital video platforms extend specialist consultations from urban hubs to remote homes and clinics.',
    overview:
      'Distance and travel costs remain major barriers to care across India’s vast geography. Telemedicine links primary health spokes with district and tertiary specialists, while AI-enabled remote patient monitoring continuously tracks heart rate, respiration, ECG, and blood pressure outside ICU walls.',
    artworkKind: 'telemedicine',
    indianContext:
      'India’s eSanjeevani national telemedicine service has crossed 50 crore consultations through over 1.42 lakh Ayushman Arogya Mandir spokes, while startups add AI-assisted ECG interpretation and contactless bed sensors to support continuous monitoring.',
    workflowSteps: [
      'Patient connects via home device or assisted rural clinic with digital vitals capture.',
      'Clinical Decision Support tools and automated ECG/vitals summaries organize patient context.',
      'Remote physician conducts the video consultation and issues an interoperable digital prescription.',
      'Continuous follow-up alerts flag worsening trends for timely in-person escalation.',
    ],
    considerations: [
      'Reliable last-mile bandwidth, device calibration, and digital literacy shape clinical quality.',
      'Clear telemedicine practice guidelines define which conditions require physical examination.',
      'Seamless ABHA linking ensures continuity across teleconsultations and hospital visits.',
    ],
    relatedStartups: ['Tricog Health', 'Dozee'],
    suggestedPrompt: 'How do eSanjeevani and remote patient monitoring work together to expand healthcare access?',
  },
];

export const RURAL_PILLARS: RuralPillar[] = [
  {
    id: 'remote-consults',
    index: '01',
    title: 'Remote Medical Consultations',
    summary:
      'Connects village-level Ayushman Arogya Mandir spokes directly with specialists at district hospitals and medical colleges, eliminating long travel times and lost daily wages.',
    fieldExample:
      'eSanjeevani links 1.42 lakh+ primary health spokes to 19,473 medical hubs and 901 online OPDs across India.',
    enablers: ['Assisted tele-clinics with community health officers', 'Digital prescription generation', 'Structured triage intake before doctor calls'],
  },
  {
    id: 'early-detection',
    index: '02',
    title: 'Early Disease Detection',
    summary:
      'Portable AI-assisted screening brings specialist-grade triage for tuberculosis, breast cancer, diabetic retinopathy, and acute cardiac events closer to rural blocks.',
    fieldExample:
      'Mobile chest X-ray vans, non-mydriatic retinal cameras, and cloud-interpreted ECGs allow rapid risk flagging during outreach camps.',
    enablers: ['Offline-capable or low-bandwidth inference', 'Non-invasive, radiation-free screening modalities', 'Fast referral flagging for confirmatory lab care'],
  },
  {
    id: 'affordable-care',
    index: '03',
    title: 'Affordable Healthcare Services',
    summary:
      'By reducing avoidable tertiary referrals, repeat diagnostic travel, and late-stage complications, digital health workflows lower out-of-pocket costs for rural households.',
    fieldExample:
      'Combined with Ayushman Bharat PM-JAY cashless coverage at 38,400+ empanelled hospitals, early triage protects families from catastrophic medical debt.',
    enablers: ['Point-of-care screening before specialist travel', 'Indigenous MedTech hardware lowering unit cost', 'Integration with public assurance schemes'],
  },
  {
    id: 'mobile-health',
    index: '04',
    title: 'AI-Powered Mobile Health Applications',
    summary:
      'Smartphone-based tools equip frontline ASHA workers and ANMs with guided checklists, local-language voice prompts, and visual capture tools for maternal and child care.',
    fieldExample:
      'Acoustic and image-assisted smartphone pilots help screen cough patterns or track newborn risk metrics without bulky clinic hardware.',
    enablers: ['Regional-language voice guidance', 'Sync-when-connected offline storage', 'Simple visual UX designed for frontline workers'],
  },
  {
    id: 'rural-monitoring',
    index: '05',
    title: 'Rural Health Monitoring',
    summary:
      'District health systems gain clearer visibility into hypertension, diabetes follow-ups, immunization coverage, and seasonal infectious disease clusters.',
    fieldExample:
      'Aggregated, anonymized registries help state public health teams deploy mobile medical units and medication inventory where demand is rising.',
    enablers: ['Longitudinal follow-up reminders', 'District-level outbreak trend dashboards', 'Linkage with interoperable digital health IDs'],
  },
];

export const RURAL_SCENARIOS: RuralScenario[] = [
  {
    id: 'tb',
    label: 'Tuberculosis Screening',
    challenge: 'A resident in a remote block experiences a persistent cough for three weeks and lives 45 km from the nearest pulmonologist.',
    spokeStep: 'Community health worker at the local Ayushman Arogya Mandir documents symptoms and arranges a portable chest X-ray during a mobile van visit.',
    aiRole: 'Computer-aided detection software highlights suspicious pulmonary regions in under a minute, prioritizing the scan for rapid medical review.',
    hubStep: 'District TB officer reviews the flagged scan, orders confirmatory molecular testing (NAAT), and consults via eSanjeevani to begin treatment guidance.',
    recordStep: 'Diagnosis, follow-up schedule, and medication adherence tracking are updated in digital public health registries with patient consent.',
    note: 'AI acts as a triage accelerator; confirmatory microbiological testing and physician judgment remain mandatory.',
  },
  {
    id: 'cardiac',
    label: 'Acute Cardiac Triage',
    challenge: 'A 56-year-old farmer presents with sudden upper-body discomfort at a rural Primary Health Centre (PHC) lacking an on-site cardiologist.',
    spokeStep: 'Nurse records a 12-lead ECG using a cloud-connected machine and enters vital signs (blood pressure, oxygen saturation, pulse).',
    aiRole: 'AI-enabled ECG analytics screens the waveform in real time to flag suspected arrhythmias or ischemia and pushes the trace to an on-call cardiologist.',
    hubStep: 'Remote cardiologist verifies the trace, communicates directly with the PHC physician, and coordinates urgent hospital transfer when indicated.',
    recordStep: 'ECG report and transfer summary accompany the patient digitally, reducing intake delay at the receiving tertiary hospital.',
    note: 'In suspected heart attacks, immediate physical emergency transport (108/112) takes absolute priority alongside remote clinician review.',
  },
  {
    id: 'eye',
    label: 'Diabetic Retinopathy Check',
    challenge: 'A rural patient managing diabetes rarely travels to a city ophthalmologist for annual retinal screening, risking preventable vision loss.',
    spokeStep: 'Health worker captures a non-invasive retinal fundus image using a portable smartphone-attached camera at the block health camp.',
    aiRole: 'Offline-capable AI software evaluates image quality and flags signs suggestive of referable diabetic retinopathy within seconds.',
    hubStep: 'Patients with flagged findings receive a scheduled tele-ophthalmology review and fast-tracked referral to the district eye clinic.',
    recordStep: 'Annual retinal screening history is attached to the patient’s ABHA-linked record for longitudinal monitoring by the diabetes care team.',
    note: 'Retinal AI screening widens preventive coverage while licensed ophthalmologists confirm grading and prescribe therapy.',
  },
  {
    id: 'maternal',
    label: 'High-Risk Maternal Follow-Up',
    challenge: 'An expectant mother in a hilly district faces travel barriers for routine third-trimester blood pressure and anemia monitoring.',
    spokeStep: 'ASHA worker logs home visit vitals, hemoglobin check, and danger signs in a regional-language mobile checklist.',
    aiRole: 'Structured risk stratification highlights overdue visits or rising blood pressure trends so supervisors can prioritize outreach.',
    hubStep: 'Block medical officer conducts an assisted eSanjeevani consultation to review lab reports and plan safe institutional delivery.',
    recordStep: 'Antenatal records remain accessible at the district hospital upon admission via digital health linkages.',
    note: 'Frontline human care, nutrition counseling, and timely transport coordination remain the foundation of maternal safety.',
  },
];

export const GOVERNMENT_INITIATIVES: GovernmentInitiative[] = [
  {
    id: 'abdm',
    name: 'Ayushman Bharat Digital Mission',
    acronym: 'ABDM',
    agency: 'National Health Authority (NHA), MoHFW',
    focusType: 'Digital Infrastructure',
    description:
      'ABDM builds the interoperable digital backbone connecting hospitals, labs, pharmacies, doctors, and citizens through consent-based health record exchange.',
    aiRelationNote:
      'ABDM itself is foundational digital infrastructure (registries, APIs, and consent frameworks), not an AI model. However, standardized ABDM records provide the interoperable foundation that future validated AI decision-support tools can responsibly integrate with.',
    verifiedMetrics: [
      '94.87 Cr+ ABHA accounts created (mid-2026 PIB update)',
      '110 Cr+ digitally linked health records',
      '5.36 Lakh+ verified health facilities (HFR)',
      '10.09 Lakh+ verified healthcare professionals (HPR)',
    ],
    officialUrl: 'https://abdm.gov.in/',
    portalLabel: 'Visit abdm.gov.in',
  },
  {
    id: 'pmjay',
    name: 'Ayushman Bharat PM-JAY',
    acronym: 'PM-JAY',
    agency: 'National Health Authority (NHA)',
    focusType: 'Public Health Assurance',
    description:
      'The world’s largest public health assurance scheme, offering cashless secondary and tertiary hospitalization cover of up to ₹5 lakh per eligible family per year, including expanded coverage for senior citizens aged 70+.',
    aiRelationNote:
      'PM-JAY is primarily a health financing and insurance assurance program. Digital analytics and rule/ML-assisted fraud monitoring are used in scheme administration to detect anomalous claims, while core eligibility and cashless care delivery rely on hospital networks and verification systems.',
    verifiedMetrics: [
      '45.5 Cr+ Ayushman cards issued (PIB, 2026)',
      '13 Cr+ authorized hospital admissions',
      '₹1.92 Lakh Cr+ cumulative treatment value',
      '38,400+ empanelled public & private hospitals',
    ],
    officialUrl: 'https://pmjay.gov.in/',
    portalLabel: 'Visit pmjay.gov.in',
  },
  {
    id: 'nhm',
    name: 'National Health Mission',
    acronym: 'NHM',
    agency: 'Ministry of Health & Family Welfare (MoHFW)',
    focusType: 'National Health Program',
    description:
      'NHM strengthens rural and urban primary healthcare delivery across states—supporting maternal and child health, immunization, communicable disease elimination, and Ayushman Arogya Mandirs.',
    aiRelationNote:
      'Most NHM services are delivered by doctors, nurses, and ASHA/ANM workers through established clinical protocols. AI plays a targeted, supplementary role in specific disease programs—such as computer-aided TB chest X-ray screening pilots and decision-support tools.',
    verifiedMetrics: [
      'Supports nationwide primary health center & ASHA networks',
      'Encompasses reproductive, maternal, newborn & child health',
      'Drives TB, malaria & non-communicable disease screening',
    ],
    officialUrl: 'https://nhm.gov.in/',
    portalLabel: 'Visit nhm.gov.in',
  },
  {
    id: 'esanjeevani',
    name: 'eSanjeevani National Telemedicine Service',
    acronym: 'eSanjeevani',
    agency: 'Ministry of Health & Family Welfare / C-DAC',
    focusType: 'Telemedicine Platform',
    description:
      'India’s free, cloud-based national telemedicine platform enabling both provider-to-provider assisted consultations at rural clinics and direct doctor-to-patient online OPDs.',
    aiRelationNote:
      'eSanjeevani is fundamentally a live video telemedicine platform run by licensed clinicians. It has also begun incorporating AI-assisted Clinical Decision Support System (CDSS) features to help practitioners review differential diagnosis prompts during remote consultations.',
    verifiedMetrics: [
      '50 Cr+ cumulative teleconsultations delivered (PIB, 2026)',
      '1.42 Lakh+ Ayushman Arogya Mandir spokes',
      '19,473 medical hubs & 2.41 Lakh+ registered providers',
      '57.14% of consultations utilized by women',
    ],
    officialUrl: 'https://esanjeevani.mohfw.gov.in/',
    portalLabel: 'Visit esanjeevani.mohfw.gov.in',
  },
  {
    id: 'indiaai-icmr',
    name: 'IndiaAI & ICMR Digital Health Ecosystem',
    acronym: 'AIKosh / MIDAS',
    agency: 'MeitY (IndiaAI) & Indian Council of Medical Research',
    focusType: 'Research & AI Ecosystem',
    description:
      'A national collaboration pairing IndiaAI’s GPU computing infrastructure and AIKosh dataset repository with ICMR’s ethics-approved, anonymized medical research datasets under the MIDAS framework.',
    aiRelationNote:
      'This initiative is explicitly focused on enabling responsible healthcare AI research in India—providing vetted datasets, evaluation toolkits, and subsidized compute so researchers and startups can build locally validated clinical models.',
    verifiedMetrics: [
      'Formal IndiaAI–ICMR MoU signed (May 2026, PIB)',
      'Curated anonymized datasets via AIKosh repository',
      'Subsidized GPU compute for public biomedical research',
    ],
    officialUrl: 'https://indiaai.gov.in/',
    portalLabel: 'Visit indiaai.gov.in',
  },
];

export const STARTUPS: StartupItem[] = [
  {
    id: 'qure-ai',
    name: 'Qure.ai',
    monogram: 'Qa',
    hq: 'Mumbai',
    category: 'Radiology & Imaging',
    type: 'Startup',
    flagshipProduct: 'qXR, qER & qCT Suite',
    description:
      'Develops deep-learning software that interprets chest X-rays, head CT scans, and emergency trauma imaging to accelerate triage for tuberculosis, lung cancer, and stroke globally and across India.',
    website: 'https://qure.ai/',
    accentTone: 'teal',
  },
  {
    id: 'niramai',
    name: 'Niramai Health Analytix',
    monogram: 'Nr',
    hq: 'Bengaluru',
    category: 'Oncology Screening',
    type: 'Startup',
    flagshipProduct: 'Thermalytix',
    description:
      'Offers a privacy-conscious, non-invasive, radiation-free breast cancer screening solution combining high-resolution thermal sensing with machine learning image analysis.',
    website: 'https://niramai.com/',
    accentTone: 'navy',
  },
  {
    id: 'sigtuple',
    name: 'SigTuple',
    monogram: 'St',
    hq: 'Bengaluru',
    category: 'Digital Pathology',
    type: 'Startup',
    flagshipProduct: 'AI100 Smart Microscopy',
    description:
      'Automates manual microscopy through AI-assisted digital pathology devices, enabling rapid remote review of peripheral blood smears and diagnostic slides.',
    website: 'https://sigtuple.com/',
    accentTone: 'teal',
  },
  {
    id: 'wadhwani-ai',
    name: 'Wadhwani AI',
    monogram: 'Wa',
    hq: 'Mumbai',
    category: 'Public Health AI',
    type: 'Non-Profit AI Institute',
    flagshipProduct: 'Cough Against TB & Maternal Health AI',
    description:
      'An independent non-profit institute developing open, scalable AI solutions for public health challenges including tuberculosis screening, maternal care, and infectious disease surveillance.',
    website: 'https://www.wadhwaniai.org/',
    accentTone: 'slate',
  },
  {
    id: 'tricog',
    name: 'Tricog Health',
    monogram: 'Tc',
    hq: 'Bengaluru',
    category: 'Cardiology AI',
    type: 'Startup',
    flagshipProduct: 'InstaECG & InstaEcho',
    description:
      'Connects clinics and rural health centers with cloud-based AI cardiac analytics and specialist verification to speed up diagnosis of heart attacks and cardiac conditions.',
    website: 'https://tricog.com/',
    accentTone: 'navy',
  },
  {
    id: 'dozee',
    name: 'Dozee',
    monogram: 'Dz',
    hq: 'Bengaluru',
    category: 'Remote Monitoring',
    type: 'Startup',
    flagshipProduct: 'Contactless Early Warning System',
    description:
      'Transforms ordinary hospital beds into step-down connected monitoring beds using under-mattress ballistocardiography sensors and continuous vital-sign deterioration alerts.',
    website: 'https://www.dozeehealth.ai/',
    accentTone: 'teal',
  },
  {
    id: 'ss-innovations',
    name: 'SS Innovations',
    monogram: 'SS',
    hq: 'Gurugram',
    category: 'Medical Robotics',
    type: 'MedTech Company',
    flagshipProduct: 'SSi Mantra Surgical System',
    description:
      'Designs and manufactures India’s CDSCO-approved modular surgical robotic system, supporting minimally invasive procedures, teleproctoring, and cost-accessible robotic surgery.',
    website: 'https://www.ssinnovations.com/',
    accentTone: 'navy',
  },
  {
    id: 'remidio',
    name: 'Remidio Innovative Solutions',
    monogram: 'Rm',
    hq: 'Bengaluru',
    category: 'Ophthalmic AI',
    type: 'MedTech Company',
    flagshipProduct: 'Fundus on Phone & Medios AI',
    description:
      'Builds portable, smartphone-powered retinal imaging devices paired with offline-capable AI screening algorithms to detect diabetic retinopathy in primary care settings.',
    website: 'https://remidio.com/',
    accentTone: 'teal',
  },
  {
    id: 'oncostem',
    name: 'OncoStem Diagnostics',
    monogram: 'Os',
    hq: 'Bengaluru',
    category: 'Oncology Screening',
    type: 'Startup',
    flagshipProduct: 'CanAssist Breast',
    description:
      'Applies machine learning to tumor biomarker profiles to estimate recurrence risk in early-stage breast cancer, helping clinicians personalize treatment intensity for Asian and Indian cohorts.',
    website: 'https://www.oncostem.com/',
    accentTone: 'slate',
  },
];

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'medical-research',
    index: '01',
    title: 'AI in Medical Research',
    summary:
      'Federated datasets, open biomedical repositories, and multi-center studies enable researchers to study Indian disease patterns without centralizing raw patient identities.',
    indiaHighlight:
      'New AIIMS institutions crossed 6,200+ research publications in FY 2025–26, with over 20 AIIMS centers coordinating collaborative research consortia while ICMR contributes anonymized datasets to AIKosh.',
    keyAreas: ['Multi-center clinical trials', 'Indian genomic & cohort studies', 'Subsidized GPU compute for academia'],
  },
  {
    id: 'diagnostics-research',
    index: '02',
    title: 'AI-Powered Diagnostics',
    summary:
      'Active research focuses on multimodal fusion—combining imaging, lab panels, genomics, and acoustics—while rigorously testing robustness across portable, lower-cost devices.',
    indiaHighlight:
      'Strong domestic activity spans TB triage, oral and cervical cancer screening, retinal oculomics, and hematology automation validated in Indian clinical settings.',
    keyAreas: ['Low-cost point-of-care devices', 'Acoustic & thermal biomarkers', 'External multi-site validation'],
  },
  {
    id: 'data-analytics',
    index: '03',
    title: 'Healthcare Data Analytics',
    summary:
      'Structured interoperability under standards like FHIR and ABDM unlocks population-scale epidemiology, antimicrobial resistance surveillance, and hospital quality benchmarking.',
    indiaHighlight:
      'Transitioning from fragmented paper files to standardized digital health records enables safer retrospective studies and predictive resource planning.',
    keyAreas: ['De-identification & consent management', 'Interoperable EHR standardization', 'Syndromic outbreak forecasting'],
  },
  {
    id: 'medical-robotics',
    index: '04',
    title: 'Medical Robotics',
    summary:
      'Beyond surgical arms, research explores rehabilitation exoskeletons, automated lab sample handling, hospital logistics bots, and haptics-enabled remote teleproctoring.',
    indiaHighlight:
      'Indigenous surgical robotic engineering is advancing lower-cost modular architectures tailored to tier-2 hospitals and surgical training institutes.',
    keyAreas: ['Haptic surgical interfaces', 'Rehabilitation & assistive robotics', 'Automated pathology & lab handling'],
  },
  {
    id: 'future-opportunities',
    index: '05',
    title: 'Future Opportunities in AI Healthcare',
    summary:
      'The next decade hinges on responsible scaling: multilingual clinical ambient documentation, privacy-preserving federated learning, and lifecycle medical-AI regulation.',
    indiaHighlight:
      'India ranks 18th globally in AI-driven medical innovation patents (EPO study) and is uniquely positioned to engineer frugal, high-volume solutions for the Global South.',
    keyAreas: ['Regional-language ambient clinical notes', 'Adaptive regulatory sandboxes', 'Equitable dataset representation'],
  },
];

export const ETHICAL_PRINCIPLES = [
  {
    title: 'Human Oversight',
    detail: 'Clinical AI systems must support—not replace—qualified physicians, nurses, and diagnostic specialists.',
  },
  {
    title: 'Local Clinical Validation',
    detail: 'Algorithms trained abroad must be re-validated across diverse Indian populations, skin tones, and device types.',
  },
  {
    title: 'Privacy & Consent',
    detail: 'Health data processing should follow informed consent, data minimization, encryption, and DPDP principles.',
  },
  {
    title: 'Transparency & Explainability',
    detail: 'Patients and clinicians deserve clear visibility into model limitations, confidence bounds, and intended use.',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'indiaai-icmr-mou',
    title: 'IndiaAI and ICMR Partner to Build Interoperable Healthcare AI Ecosystem',
    source: 'Press Information Bureau (GoI)',
    dateLabel: 'May 2026',
    category: 'Policy',
    summary:
      'IndiaAI (MeitY) and ICMR signed an MoU to contribute anonymized, ethics-approved datasets and MIDAS toolkits to the national AIKosh platform, paired with subsidized GPU compute for biomedical research.',
    sourceUrl: 'https://www.icmr.gov.in/',
    sourceActionLabel: 'ICMR Official Portal',
  },
  {
    id: 'esanjeevani-50cr',
    title: 'eSanjeevani Crosses 50 Crore Teleconsultations Milestone Nationwide',
    source: 'MoHFW / Press Information Bureau',
    dateLabel: '2026',
    category: 'Telemedicine',
    summary:
      'India’s national telemedicine service surpassed 500 million cumulative consultations via 1.42 lakh+ Ayushman Arogya Mandir spokes, integrating AI-supported clinical decision prompts to aid remote doctors.',
    sourceUrl: 'https://esanjeevani.mohfw.gov.in/',
    sourceActionLabel: 'eSanjeevani Portal',
  },
  {
    id: 'medtech-ai-paper',
    title: 'Government Releases "AI in MedTech" Knowledge Paper on Scaling Past Pilots',
    source: 'Press Information Bureau (GoI)',
    dateLabel: 'August 2026',
    category: 'Policy',
    summary:
      'At the 9th India Medical Device conference, experts examined fragmented health data, adaptive lifecycle regulations, and how ABDM interoperability can help clinically validated AI tools scale responsibly.',
    sourceUrl: 'https://www.pib.gov.in/',
    sourceActionLabel: 'PIB Release Hub',
  },
  {
    id: 'abdm-scale-2026',
    title: 'Ayushman Bharat Digital Mission Passes 94.87 Crore ABHA Accounts',
    source: 'NHA / Press Information Bureau',
    dateLabel: 'July 2026',
    category: 'Policy',
    summary:
      'India’s digital health backbone expanded to over 94.87 crore ABHA IDs, 110 crore linked health records, 5.36 lakh health facilities, and 10.09 lakh registered healthcare professionals.',
    sourceUrl: 'https://abdm.gov.in/',
    sourceActionLabel: 'ABDM Official Portal',
  },
  {
    id: 'aiims-research-surge',
    title: 'AIIMS Research Consortium Accelerates Multi-Center AI Diagnostic Studies',
    source: 'MoHFW / Press Information Bureau',
    dateLabel: 'FY 2025–26',
    category: 'Research',
    summary:
      'New AIIMS institutions recorded over 6,200 research publications in FY 2025–26, with a consortium of 20+ AIIMS centers coordinating collaborative work on AI-enabled diagnostics and infectious disease tracking.',
    sourceUrl: 'https://www.pib.gov.in/',
    sourceActionLabel: 'PIB Release Hub',
  },
  {
    id: 'india-clinician-adoption',
    title: 'Indian Clinician AI Adoption and Global Patent Footprint Continue to Rise',
    source: 'The Economic Times & The Hindu (EPO Study)',
    dateLabel: '2025–2026',
    category: 'Clinical AI',
    summary:
      'Industry surveys report rising daily clinical AI usage among Indian doctors addressing high patient loads, while an EPO study places India 18th globally in AI-driven medical innovation patents.',
    sourceUrl: 'https://indiaai.gov.in/',
    sourceActionLabel: 'IndiaAI Portal',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Platform',
    question: 'Is AI India Healthcare Hub an official government website?',
    answer:
      'No. AI India Healthcare Hub is an independent educational and informational platform created to connect healthcare professionals, students, researchers, startups, hospitals, and citizens with verified public information on digital health and AI in India. All official scheme portals are linked directly to their respective .gov.in websites.',
  },
  {
    id: 'faq-2',
    category: 'Government Schemes',
    question: 'Do all Indian government health initiatives like ABDM and PM-JAY use AI?',
    answer:
      'No, and it is important to distinguish between them. ABDM provides interoperable digital health infrastructure (IDs, registries, consent frameworks). PM-JAY is a public health assurance scheme. eSanjeevani is a telemedicine platform run by human doctors. AI is integrated selectively—such as analytics for fraud detection, clinical decision-support prompts, or specific screening pilots like TB chest X-rays—rather than running every initiative.',
  },
  {
    id: 'faq-3',
    category: 'Safety & Chatbot',
    question: 'Can the AI Healthcare Chatbot diagnose my symptoms or prescribe medicine?',
    answer:
      'No. The built-in AI assistant provides general educational information about AI in healthcare, medical technology, and digital health in India. It never provides medical diagnoses, reads personal reports, prescribes treatments, or gives emergency instructions. For medical emergencies in India, always call 108 or 112 immediately.',
  },
  {
    id: 'faq-4',
    category: 'Clinical AI',
    question: 'Will AI replace doctors and healthcare workers in India?',
    answer:
      'No. In India’s healthcare context—where high patient-to-doctor ratios strain urban hospitals and rural blocks—clinical AI is designed to assist professionals by prioritizing urgent scans, streamlining documentation, and enabling earlier referrals. Diagnosis, empathy, ethical judgment, and treatment decisions remain the responsibility of licensed clinicians.',
  },
  {
    id: 'faq-5',
    category: 'Privacy',
    question: 'How is patient privacy protected in digital healthcare AI?',
    answer:
      'Responsible healthcare AI programs rely on informed patient consent, de-identification/anonymization of research datasets (such as ICMR’s ethics-approved contributions to AIKosh), encryption, and compliance with India’s Digital Personal Data Protection principles. Patients should always understand who accesses their health records.',
  },
  {
    id: 'faq-6',
    category: 'Data Sources',
    question: 'Where do the statistics and news items on this platform come from?',
    answer:
      'Figures for ABHA accounts, linked health records, HFR/HPR registries, eSanjeevani teleconsultations, PM-JAY cards, and AIIMS research publications come from official Press Information Bureau (PIB), National Health Authority (NHA), and Ministry of Health & Family Welfare (MoHFW) updates, alongside published EPO and major Indian press reports.',
  },
];

export const SEARCH_INDEX: SearchEntry[] = [
  ...AI_SOLUTIONS.map((item) => ({
    id: `sol-${item.id}`,
    title: item.title,
    type: 'Solution' as const,
    snippet: item.shortDescription,
    targetPage: 'solutions' as const,
    itemId: item.id,
  })),
  ...GOVERNMENT_INITIATIVES.map((item) => ({
    id: `init-${item.id}`,
    title: `${item.name} (${item.acronym})`,
    type: 'Initiative' as const,
    snippet: item.description,
    targetPage: 'initiatives' as const,
    itemId: item.id,
  })),
  ...STARTUPS.map((item) => ({
    id: `st-${item.id}`,
    title: `${item.name} — ${item.flagshipProduct}`,
    type: 'Startup' as const,
    snippet: item.description,
    targetPage: 'startups' as const,
    itemId: item.id,
  })),
  ...RURAL_PILLARS.map((item) => ({
    id: `rural-${item.id}`,
    title: item.title,
    type: 'Rural Health' as const,
    snippet: item.summary,
    targetPage: 'rural' as const,
    itemId: item.id,
  })),
  ...RESEARCH_PILLARS.map((item) => ({
    id: `res-${item.id}`,
    title: item.title,
    type: 'Research' as const,
    snippet: item.summary,
    targetPage: 'research' as const,
    itemId: item.id,
  })),
  ...NEWS_ITEMS.map((item) => ({
    id: `news-${item.id}`,
    title: item.title,
    type: 'News' as const,
    snippet: item.summary,
    targetPage: 'news' as const,
    itemId: item.id,
  })),
  ...FAQ_ITEMS.map((item) => ({
    id: `faq-${item.id}`,
    title: item.question,
    type: 'FAQ' as const,
    snippet: item.answer,
    targetPage: 'home' as const,
    itemId: item.id,
  })),
];
