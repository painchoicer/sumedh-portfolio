// ==================== REAL GPS FIELD NODES ====================
const MAP_NODES = [
  {
    id: 'nagpur',
    name: 'Nagpur (Central Hub)',
    lat: 21.1458, lng: 79.0882,
    coords: '21.15° N, 79.09° E',
    sector: 'education',
    sectorLabel: 'EDUCATION & ITDP',
    color: '#059669',
    badgeClass: '',
    org: 'Eklavya India Foundation • NIT • MSW',
    desc: 'Base of operations as Senior Coordinator (ITDP) & Project Coordinator (MH), plus B.E. Electrical Engineering and MSW studies.',
    bullets: [
      'Conducted outreach & training sessions across 35 colleges in Nagpur, supporting 258–300+ mentorship enrolments.',
      'Initiated crowdfunding pitch & led 3-day stall at Deekshabhoomi, raising Rs. 80,000.',
      'Organised residential PG bootcamps & hosted 60 Melghat Class 12 students at IIM Nagpur.'
    ],
    metrics: [['35', 'Nagpur Colleges Reached'], ['Rs. 80,000', 'Deekshabhoomi Crowdfunding']]
  },
  {
    id: 'dharni',
    name: 'Dharni / Melghat',
    lat: 21.5767, lng: 76.8712,
    coords: '21.58° N, 76.87° E',
    sector: 'education',
    sectorLabel: 'EDUCATION & ITDP',
    color: '#059669',
    badgeClass: '',
    org: 'Eklavya India Foundation × ITDP Tribal Project',
    desc: 'Tribal belt programme delivery under the Integrated Tribal Development Project (ITDP) across Melghat ashram schools.',
    bullets: [
      'Coordinated field teams and partners across Dharni block ashram schools.',
      'Facilitated residential higher-education exposure for 60 Class 12 tribal students at IIM Nagpur.'
    ],
    metrics: [['60', 'Class 12 Tribal Students'], ['12', 'Ashram Schools Covered']]
  },
  {
    id: 'amravati',
    name: 'Amravati & Pandharkawada',
    lat: 20.9320, lng: 77.7523,
    coords: '20.93° N, 77.75° E',
    sector: 'education',
    sectorLabel: 'EDUCATION & ITDP',
    color: '#059669',
    badgeClass: '',
    org: 'Eklavya India Foundation (ITDP)',
    desc: 'Multi-district ITDP field execution across Pandharkawada, Amravati, and Dharni with local institutional partners.',
    bullets: [
      'Led grassroots partner coordination, mentor mobilisation, and PG outreach.',
      'Previously supported 56 first-generation learners (30 girls, 26 boys) as Eklavya Volunteer.'
    ],
    metrics: [['3 Locations', 'Pandharkawada • Amravati • Dharni'], ['56', 'First-Gen Learners (Volunteer)']]
  },
  {
    id: 'yavatmal',
    name: 'Yavatmal & Pusad',
    lat: 20.3888, lng: 78.1204,
    coords: '20.39° N, 78.12° E',
    sector: 'community',
    sectorLabel: 'GRASSROOTS & RURAL',
    color: '#E05A2B',
    badgeClass: 'badge-pill--terracotta',
    org: 'Lokmitra Trust for Human Development • Polytech Pusad',
    desc: 'Full-time Community Mobilizer (Nov 2022 – Dec 2023) working closely with marginalised Pardhi Pod families, plus Diploma (84.64% Distinction).',
    bullets: [
      'Led women’s enhancement initiatives with Pardhi Pod community and distributed 500+ grocery kits.',
      'Facilitated primary education for children aged 8–14 so learners could read, write, and take school exams.',
      'Earned Diploma in Electrical Engineering with 84.64% Distinction at Dr. N. P. Hirani Institute, Pusad.'
    ],
    metrics: [['500+', 'Relief Grocery Kits'], ['84.64%', 'Diploma Distinction']]
  },
  {
    id: 'pune',
    name: 'Pune',
    lat: 18.5204, lng: 73.8567,
    coords: '18.52° N, 73.86° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'badge-pill--cobalt',
    org: 'The Association of People with Disability (APD)',
    desc: 'State In-Charge (Maharashtra Livelihoods) establishing accessible skilling infrastructure and placement pipelines for Persons with Disabilities.',
    bullets: [
      'Operationalised inclusive skill centres in Pune & Nashik with accessible infrastructure.',
      'Coordinated CSR donors, trainers, and employer partners; facilitated 90+ PwD placements.',
      'Co-hosted Eklavya Global Scholars Felicitation Ceremony outreach in Pune.'
    ],
    metrics: [['90+', 'PwD Placements Facilitated'], ['60+', 'Candidates Mobilised']]
  },
  {
    id: 'nashik',
    name: 'Nashik',
    lat: 19.9975, lng: 73.7898,
    coords: '20.00° N, 73.79° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'badge-pill--cobalt',
    org: 'The Association of People with Disability (APD)',
    desc: 'Skill development centre setup, trainer coordination, and Gunjan MIS monitoring for Maharashtra livelihood cohorts.',
    bullets: [
      'Established and operationalised skill centre operations across Pune & Nashik (3 centres total).',
      'Managed Gunjan MIS for enrolment, retention, and placement compliance reporting.'
    ],
    metrics: [['3', 'Skill Centres Operationalised'], ['Gunjan MIS', 'Enrolment & Retention Tracking']]
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru (APD HQ & IIHS)',
    lat: 12.9716, lng: 77.5946,
    coords: '12.97° N, 77.59° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'badge-pill--cobalt',
    org: 'APD India HQ & Eklavya × IIHS PG Bootcamp',
    desc: 'Headquarters coordination with APD Bengaluru leadership & CSR compliance teams, plus Eklavya × IIHS 3-Day PG Bootcamp.',
    bullets: [
      'Aligned Maharashtra state livelihood operations with APD Bengaluru HQ and donor reporting standards.',
      'Supported Eklavya × IIHS Bengaluru Post-Graduation Bootcamp (9–11 Oct 2026).'
    ],
    metrics: [['State In-Charge', 'Maharashtra Livelihoods'], ['IIHS', 'PG Bootcamp Partner']]
  },
  {
    id: 'gonda',
    name: 'Gonda, Uttar Pradesh',
    lat: 27.1339, lng: 81.9619,
    coords: '27.13° N, 81.96° E',
    sector: 'community',
    sectorLabel: 'GRASSROOTS & RURAL',
    color: '#E05A2B',
    badgeClass: 'badge-pill--terracotta',
    org: 'ISDM 15-Day Rural Immersion (PLC-4 × Educate Girls)',
    desc: 'Intensive 14–15 day ‘Realising India’ rural immersion co-creating grassroots education & development insights with rural youth.',
    bullets: [
      'Field immersion in Gonda, UP supported by Educate Girls with ISDM Class of 2025 (Batch 8).',
      'Applied Participatory Rural Appraisal (PRA) and situation analysis directly in rural communities.'
    ],
    metrics: [['15 Days', 'Rural Immersion Fieldwork'], ['PLC-4', 'ISDM Cohort Immersion']]
  },
  {
    id: 'noida',
    name: 'Noida / Delhi NCR',
    lat: 28.5355, lng: 77.3910,
    coords: '28.54° N, 77.39° E',
    sector: 'policy',
    sectorLabel: 'POLICY, TRAINING & IP',
    color: '#D97706',
    badgeClass: 'badge-pill--amber',
    org: 'Indian School of Development Management (ISDM)',
    desc: 'Post Graduate Programme in Development Management (8th Cohort, 2024–25) — 142 hours of rigorous sector & systems leadership training.',
    bullets: [
      'Completed 8 core modules: Systems Thinking, Situation Analysis, Radical Transformational Leadership & Participatory Methods.',
      'Participated in ISDM’s Dialogue on Development Management (#DoDM2024) & PRIA India PRA workshops.'
    ],
    metrics: [['142 Hours', '8 Core Management Modules'], ['8th Cohort', 'ISDM PGP-DM Alum']]
  },
  {
    id: 'dantewada',
    name: 'Dantewada (CG) & Bihar',
    lat: 18.8980, lng: 81.3515,
    coords: '18.90° N, 81.35° E',
    sector: 'education',
    sectorLabel: 'EDUCATION & ITDP',
    color: '#059669',
    badgeClass: '',
    org: 'Eklavya India Foundation — Residential Bootcamps',
    desc: 'Organised multi-state residential higher-education bootcamps connecting aspiring scholars to fellowships & national universities.',
    bullets: [
      'Managed end-to-end logistics, resource persons, and student cohorts for Dantewada & Bihar bootcamps.',
      'Guided first-generation youth on fellowships, CUET-PG, and university admissions.'
    ],
    metrics: [['3 States', 'MH • Chhattisgarh • Bihar'], ['258–300+', 'Mentorship Cohort']]
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad (MANUU)',
    lat: 17.4254, lng: 78.3612,
    coords: '17.43° N, 78.36° E',
    sector: 'policy',
    sectorLabel: 'POLICY, TRAINING & IP',
    color: '#D97706',
    badgeClass: 'badge-pill--amber',
    org: 'MANUU & National Institute of Social Defence (GoI)',
    desc: 'Three-Day National Workshop on Social Defence Issues for Social Work Educators (28–30 October 2026).',
    bullets: [
      'Focused on Social Defence, Drug Abuse Prevention & Treatment, and Transgender Rights & Legal Welfare.',
      'Explored rehabilitation frameworks for persons engaged in begging and senior citizen welfare policies.'
    ],
    metrics: [['Oct 2026', '3-Day National Workshop'], ['GoI / NISD', 'Ministry of Social Justice']]
  }
];

// ==================== SKILLS (HUD DOSSIER) ====================
const SKILLS_DATA = [
  { id: 'itdp', name: 'ITDP & Programme Delivery', cat: 'programme', catLabel: 'PROGRAMME & ITDP', abbr: 'IT', color: '#059669', desc: 'End-to-end delivery of Integrated Tribal Development Projects and Post-Graduation mentorship across Maharashtra, Chhattisgarh & Bihar.', projects: ['ITDP Pandharkawada, Amravati & Dharni', '35-College Nagpur Outreach (258–300+ Students)'], roles: ['Senior Coordinator, ITDP @ Eklavya India Foundation'] },
  { id: 'gunjan', name: 'Gunjan MIS & M&E', cat: 'mis', catLabel: 'MIS & ANALYTICS', abbr: 'GM', color: '#2563EB', desc: 'Data entry, outcome verification, retention monitoring, and placement tracking across multi-centre livelihood programmes.', projects: ['3 PwD Skill Centres (Pune & Nashik)', '90+ PwD Placements Tracked'], roles: ['Program Coordinator, MH @ APD Bengaluru'] },
  { id: 'powerbi', name: 'Power BI & Excel Analytics', cat: 'mis', catLabel: 'MIS & ANALYTICS', abbr: 'BI', color: '#0284C7', desc: 'Programme dashboards, donor reporting tables, and outcome analysis translating ground data into decision-ready metrics.', projects: ['CSR Donor & Retention Reports', 'Mentorship Funnel Tracking'], roles: ['Senior Coordinator @ Eklavya', 'State In-Charge @ APD'] },
  { id: 'bootcamps', name: 'Residential Bootcamps', cat: 'programme', catLabel: 'PROGRAMME & ITDP', abbr: 'RB', color: '#059669', desc: 'Logistics, resource person coordination, and curriculum delivery for multi-day higher-education and fellowship bootcamps.', projects: ['Nagpur, Dantewada & Bihar Bootcamps', 'Melghat Class 12 Visit to IIM Nagpur'], roles: ['Senior Coordinator @ Eklavya India Foundation'] },
  { id: 'csr', name: 'CSR & Donor Reporting', cat: 'community', catLabel: 'COMMUNITY & CSR', abbr: 'CR', color: '#E05A2B', desc: 'Managing institutional donor communications, compliance, and impact reports across education and disability inclusion grants.', projects: ['APD CSR Donor Compliance', 'Deekshabhoomi Rs. 80,000 Crowdfunding'], roles: ['Program Coordinator @ APD', 'Senior Coordinator @ Eklavya'] },
  { id: 'mobilisation', name: 'Community Mobilisation & PRA', cat: 'community', catLabel: 'COMMUNITY & CSR', abbr: 'CM', color: '#E05A2B', desc: 'Grassroots mobilisation with Pardhi Pod families, rural youth in Gonda (UP), and Participatory Rural Appraisal with PRIA India.', projects: ['Lokmitra Primary Education & 500+ Kits', 'ISDM 15-Day Rural Immersion (PLC-4)'], roles: ['Community Mobilizer @ Lokmitra Trust', 'PGP-DM @ ISDM'] },
  { id: 'pwd', name: 'PwD Inclusion & Skilling', cat: 'programme', catLabel: 'PROGRAMME & ITDP', abbr: 'PW', color: '#2563EB', desc: 'Setting up accessible training infrastructure, employer partnerships, and livelihood placement pipelines for Persons with Disabilities.', projects: ['3 Skill Centres in Pune & Nashik', '60+ Mobilised • 90+ Placed'], roles: ['State In-Charge, Livelihood @ APD India'] },
  { id: 'systems', name: 'Systems Thinking & Leadership', cat: 'community', catLabel: 'COMMUNITY & CSR', abbr: 'ST', color: '#D97706', desc: '142 hours of ISDM training + 31 hours of Aspire Leaders Program + 5 Harvard ManageMentor modules in budgeting & decision-making.', projects: ['ISDM 8-Module Curriculum', 'Aspire Regional Dev Proposal'], roles: ['ISDM 8th Cohort', 'Aspire Leaders Graduate'] },
  { id: 'uvip', name: 'UV-C/B Engineering & Copyright', cat: 'engineering', catLabel: 'ENGINEERING & IP', abbr: 'IP', color: '#D97706', desc: 'Government of India Copyright Reg. L-132157/2023 for a low-cost UV disinfection system, backed by IRJMETS publication & B.E. Electrical.', projects: ['Copyright Reg. L-132157/2023', 'IRJMETS Paper & Best Presentation'], roles: ['B.E. Electrical (NIT)', 'Diploma Distinction (84.64%)'] },
  { id: 'cprog', name: 'C Programming & Canva', cat: 'mis', catLabel: 'MIS & ANALYTICS', abbr: 'C+', color: '#475569', desc: 'LinkedIn Skill Assessment verified in C Programming, alongside Canva & MS Office for outreach decks and documentation.', projects: ['College Outreach Decks (35 Colleges)', 'Technical Foundations'], roles: ['NIT Nagpur', 'Eklavya India Foundation'] },
  { id: 'socialdefence', name: 'Social Defence & Policy', cat: 'engineering', catLabel: 'ENGINEERING & IP', abbr: 'SD', color: '#059669', desc: 'Training in social defence, addiction recovery, transgender legal welfare, and rehabilitation frameworks (MANUU & NISD GoI).', projects: ['MANUU National Workshop (Oct 2026)', 'Lokmitra Manasrang Rehab'], roles: ['MSW Scholar', 'MANUU Workshop Participant'] },
  { id: 'facilitation', name: 'Training & Facilitation', cat: 'programme', catLabel: 'PROGRAMME & ITDP', abbr: 'TF', color: '#059669', desc: 'Conducting career guidance, foundational workshops, and higher-education mentoring across colleges and hostels.', projects: ['35 College Sessions in Nagpur', '56 First-Gen Learners Mentored'], roles: ['Eklavya Senior Coordinator & Volunteer'] }
];

// ==================== VIDEOS & FIELD DISPATCHES ====================
const VIDEOS_DATA = [
  { id: 'every-dream', cat: 'eklavya', type: 'YOUTUBE SHORT FILM', date: 'NOV 2026', source: 'Eklavya India Foundation (Reposted)', title: 'Every Dream Deserves a Chance', desc: 'Short film highlighting Eklavya’s mission to make higher education accessible and unlock opportunities for first-generation learners.', youtubeId: 'yQWKj63GwrA', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7521189850373550080/' },
  { id: 'pg-bootcamp-glimpse', cat: 'eklavya', type: 'LINKEDIN VIDEO', date: 'OCT 2026', source: 'Eklavya India Foundation (Reposted)', title: '3-Day PG Bootcamp Glimpse', desc: 'Recap video capturing honest conversations, peer friendships, and higher-education exploration from the 3-day PG Bootcamp.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7512544365924405248/' },
  { id: 'iihs-pg-promo', cat: 'eklavya', type: 'LINKEDIN VIDEO', date: 'SEP 2026', source: 'Eklavya × IIHS Bengaluru', title: 'Eklavya × IIHS PG Bootcamp Student Story', desc: 'Student story featuring Muskan on navigating post-graduation clarity during the 3-day residential bootcamp at IIHS Bengaluru.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7501200131422322688/' },
  { id: 'melghat-iim', cat: 'eklavya', type: 'ITDP FIELD REPORT', date: 'NOV 2026', source: 'ITDP Melghat × IIM Nagpur', title: '60 Class 12 Tribal Students Visit IIM Nagpur', desc: 'Exposure trip for 60 Class 12 students across 12 Ashram schools in Dharni block, Melghat — expanding higher-ed aspirations.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7519690911908413441/' },
  { id: 'teachers-day', cat: 'eklavya', type: 'LINKEDIN VIDEO', date: 'SEP 2026', source: 'Eklavya India Foundation (Reposted)', title: 'Teacher’s Day Mentorship Tribute', desc: 'Gratitude film honouring educators and mentors guiding first-generation youth beyond classroom walls.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7501918782701993985/' },
  { id: 'nagpur-8mo', cat: 'eklavya', type: 'LINKEDIN VIDEO', date: '2024', source: 'Eklavya PNRI Nagpur Center', title: 'Eklavya Nagpur Center — 8-Month Journey', desc: 'Impact reel documenting students securing admits at Azim Premji University, Ashoka University, IITs, and DU.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7193249186660675584/' },
  { id: 'mission-shikhar', cat: 'eklavya', type: 'FIELD OUTREACH REPORT', date: 'NOV 2026', source: 'Mission Shikhar × APU', title: 'Mission Shikhar — Campus & Hostel Outreach', desc: 'Azim Premji University awareness session and Nagpur hostel outreach connecting aspiring postgraduate applicants.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7520788527207301120/' },
  { id: 'lokmitra-hope', cat: 'lokmitra', type: 'LINKEDIN VIDEO', date: '2025', source: 'Lokmitra Trust (@LOKMITRA_TRUST)', title: '“Give the Gift of Hope” — Ashegav Devi Centre', desc: 'Grassroots classroom reel from Lokmitra Trust’s Education Centre at Ashegav Devi showcasing children learning.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7307970336686305280/' },
  { id: 'lokmitra-manasrang', cat: 'lokmitra', type: 'LINKEDIN VIDEO', date: '2024', source: 'Lokmitra Trust × MHI / Birla Foundation', title: 'Mental Health & Addiction Recovery Session', desc: 'Community awareness video on mental health and psychosocial rehabilitation featuring Manasrang Centre, Yavatmal.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7271098473381298178/' },
  { id: 'isdm-gonda', cat: 'isdm', type: 'LINKEDIN VIDEO (TAGGED)', date: '2024', source: 'ISDM PLC-4 × Educate Girls', title: '‘Realising India’ Rural Immersion — Gonda, UP', desc: '14-day rural immersion documentary featuring Sumedh and the PLC-4 cohort studying rural education ecosystems in Gonda.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7262797065104031746/' },
  { id: 'isdm-dodm', cat: 'isdm', type: 'LINKEDIN VIDEO', date: '2024', source: 'ISDM #DoDM2024 · CNN-News18', title: 'Aamir Khan (Paani Foundation) at #DoDM2024', desc: 'Dialogue on Development Management highlight on mobilising youth for drought mitigation and water conservation.', linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7267127996061237248/' }
];

// ==================== CREDENTIALS ====================
const CREDENTIALS_DATA = [
  { id: 'copyright', badge: 'GOVT. OF INDIA IP', badgeClass: 'badge-pill--amber', date: 'ISSUED 21 AUG 2023', title: 'Copyright Registration — “The Ultra Violet Rays Disinfection System”', issuer: 'Registrar of Copyrights, Intellectual Property Office, Government of India (Reg. No. L-132157/2023)', what: 'Official legal Copyright Ownership (Literary/Dramatic Technical Work, Diary No. 8435/2023-CO/L) protecting a low-cost UV-C & UV-B bacterial disinfection system co-authored by Sumedh S. Khillare and 6 collaborators.', modules: ['Reg. L-132157/2023', 'Diary 8435/2023-CO/L', 'UV-C & UV-B Sanitization', 'Owner & Co-Author'], pdfUrl: 'assets/Copyright_Certificate_L132157_2023.pdf' },
  { id: 'aspire', badge: '31 HOURS • 3 MODULES', badgeClass: 'badge-pill--cobalt', date: 'JAN – APR 2024', title: 'Aspire Leaders Program (All 3 Modules Completed)', issuer: 'Aspire Institute (Founded by Harvard University Faculty)', what: 'Intensive global leadership certification covering communication, strategic decision-making, team dynamics, LinkedIn/resume positioning, and a regional development research proposal.', modules: ['Module 1: Personal & Prof Dev (15 hrs)', 'Module 2: Educator Masterclasses (5 hrs)', 'Module 3: Aspire Horizons (11 hrs)', 'Regional Dev Research Proposal'] },
  { id: 'isdm', badge: '142 HOURS • 8 MODULES', badgeClass: '', date: '2024 – 2025', title: 'ISDM Development Management Core Curriculum', issuer: 'Indian School of Development Management (ISDM) — 8th Cohort PGP-DM', what: '142-hour postgraduate training across 8 core social-sector management modules, paired with a 15-day Rural Immersion in Gonda (UP) and Participatory Rural Appraisal (PRA) with PRIA India.', modules: ['Radical Transformational Leadership 1 & 2', 'Group Dynamics', 'Participatory Methods', 'Situation Analysis', 'Systems Thinking', 'Networks & Alliances', 'Understanding Organisations'] },
  { id: 'harvard-mm', badge: '5 MANAGEMENT MODULES', badgeClass: 'badge-pill--terracotta', date: 'CERTIFIED', title: 'Harvard ManageMentor Leadership & Operations Suite', issuer: 'Harvard Business Publishing / Harvard ManageMentor', what: 'Applied management certification equipping programme coordinators with financial budgeting, business plan development, team performance appraisal, and decision-making frameworks.', modules: ['Business Plan Development', 'Budgeting', 'Meeting Management', 'Performance Appraisal', 'Decision Making'] },
  { id: 'manuu', badge: 'NATIONAL WORKSHOP', badgeClass: 'badge-pill--amber', date: '28 – 30 OCT 2026', title: 'National Workshop on Social Defence Issues for Social Work Educators', issuer: 'Dept. of Social Work, MANUU Hyderabad & National Institute of Social Defence (GoI)', what: 'Three-day national policy and practice workshop covering statutory frameworks, rehabilitation programmes, and interventions across five vulnerable groups.', modules: ['Social Defence Frameworks', 'Drug Abuse Prevention', 'Transgender Rights & Legal Welfare', 'Rehabilitation in Begging', 'Senior Citizen Policies'] }
];

// ==================== EXPERIENCE ====================
const EXPERIENCE_DATA = [
  { role: 'Senior Coordinator, ITDP (Promoted from Project Coordinator, MH – Education)', org: 'Eklavya India Foundation • Nagpur, Maharashtra (Full-Time)', dates: 'JUL 2026 – PRESENT', bullets: ['Lead delivery of the Integrated Tribal Development Project (ITDP) across Pandharkawada, Amravati, and Dharni, coordinating field teams and partners.', 'Manage end-to-end delivery of the PG Programme and residential bootcamps in Nagpur, Dantewada, and Bihar.', 'Conducted outreach across 35 Nagpur colleges, supporting 258–300+ mentorship enrolments.', 'Conceptualised and ran the 3-day Deekshabhoomi crowdfunding stall, raising Rs. 80,000.'] },
  { role: 'Program Coordinator, MH (State In-Charge, Livelihood)', org: 'The Association of People with Disability (APD, India) • Pune & Nashik / HQ: Bengaluru', dates: 'JUL 2025 – FEB 2026', bullets: ['Established and operationalised 3 inclusive skill development centres in Pune and Nashik for Persons with Disabilities.', 'Mobilised 60+ candidates and facilitated 90+ placements across CSR and employer partners.', 'Managed the Gunjan MIS system for enrolment, retention, placement monitoring, and donor compliance reporting.'] },
  { role: 'Educational Volunteer', org: 'Eklavya India Foundation • Maharashtra', dates: 'OCT 2023 – APR 2024', bullets: ['Mentored 56 first-generation learners (30 girls, 26 boys) from marginalised communities and ran 2 foundational workshops.'] },
  { role: 'Community Mobilizer', org: 'Lokmitra Trust for Human Development • Yavatmal, Maharashtra', dates: 'NOV 2022 – DEC 2023', bullets: ['Led women’s enhancement initiatives with the Pardhi Pod community and distributed 500+ grocery relief kits.', 'Facilitated primary education for children aged 8–14 so learners could read, write, and sit school exams.'] }
];

// ==================== TOUR STEPS ====================
const TOUR_STEPS = [
  { id: 'hero', text: '1/6 · First-generation learner & Electrical Engineer turned Development Programme Leader.' },
  { id: 'atlas', text: '2/6 · Explore 11 live GPS geographies across Education, PwD Livelihoods, and Rural Immersion.' },
  { id: 'toolkit', text: '3/6 · Click any competency (like Gunjan MIS or ITDP) to inspect the HUD Skill File.' },
  { id: 'fieldwork', text: '4/6 · Authentic Lokmitra Trust Pardhi Pod photos, MANUU Hyderabad workshop & 11 LinkedIn videos.' },
  { id: 'credentials', text: '5/6 · Govt. Copyright L-132157/2023, Aspire 31 hrs, ISDM 142 hrs & Harvard ManageMentor clearly broken down.' },
  { id: 'journey', text: '6/6 · 3+ years of grassroots impact from Lokmitra Trust to APD State In-Charge and Eklavya ITDP.' }
];

// ==================== WEB AUDIO STUDIO SOUND ENGINE ====================
const SoundFX = (() => {
  let ctx = null;
  let enabled = (() => { try { return localStorage.getItem('sumedh_sfx') !== 'off'; } catch { return true; } })();

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freqStart, freqEnd, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.01);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => {
      enabled = !enabled;
      try { localStorage.setItem('sumedh_sfx', enabled ? 'on' : 'off'); } catch {}
      if (enabled) ensureCtx();
      return enabled;
    },
    unlock: () => ensureCtx(),
    tap: () => tone(620, 340, 0.045, 'triangle', 0.06),
    pop: () => {
      tone(440, 660, 0.09, 'sine', 0.07, 0);
      tone(660, 990, 0.12, 'sine', 0.06, 0.045);
    },
    sparkle: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => tone(f, f * 1.01, 0.16, 'sine', 0.055, idx * 0.04));
    },
    tick: () => tone(360, 260, 0.025, 'sine', 0.025)
  };
})();

window.addEventListener('pointerdown', () => SoundFX.unlock(), { once: true });
window.addEventListener('keydown', () => SoundFX.unlock(), { once: true });

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initDotMatrix();
  initLeafletMap();
  renderSkills('all');
  renderVideos('all');
  renderCredentials();
  renderExperience();
  initHUDAndInteractions();
});

function initPreloader() {
  const pre = document.getElementById('preloader');
  const bar = document.getElementById('pre-bar');
  const pct = document.getElementById('pre-pct');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.floor(Math.random() * 20) + 14;
    if (p >= 100) {
      p = 100;
      clearInterval(iv);
      setTimeout(() => pre.classList.add('is-done'), 160);
    }
    bar.style.width = `${p}%`;
    pct.textContent = `${p}%`;
  }, 45);
}

// ==================== DOT MATRIX HERO CARD ====================
function initDotMatrix() {
  const tabs = document.querySelectorAll('.dc-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.dc-view').forEach(v => v.classList.remove('active'));
      document.getElementById(`dc-view-${tab.dataset.dcMode}`)?.classList.add('active');
    });
  });

  const canvas = document.getElementById('dot-matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const prompts = [
    { label: 'Who was it built for? ↻', shape: 'q' },
    { label: '300+ First-Gen Students ↻', shape: 'edu' },
    { label: '90+ PwD Placements ↻', shape: 'heart' },
    { label: '11 Field Geographies ↻', shape: 'globe' }
  ];
  let modeIdx = 0;
  const btn = document.getElementById('matrix-cycle-btn');
  btn?.addEventListener('click', () => {
    modeIdx = (modeIdx + 1) % prompts.length;
    btn.textContent = prompts[modeIdx].label;
  });

  let tick = 0;
  function draw() {
    ctx.clearRect(0, 0, 320, 320);
    const cols = 15, rows = 15, gap = 18, ox = 34, oy = 34;
    const shape = prompts[modeIdx].shape;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let active = false;
        const dx = c - 7, dy = r - 7, dist = Math.hypot(dx, dy);
        if (shape === 'q') {
          active = (r >= 2 && r <= 4 && c >= 5 && c <= 9) || (r === 5 && c >= 8 && c <= 10) || (r === 6 && c >= 7 && c <= 9) || (r >= 7 && r <= 9 && c === 7) || (r >= 11 && r <= 12 && c === 7);
        } else if (shape === 'edu') {
          active = (Math.abs(dx) + Math.abs(dy) <= 4) || (r === 10 && c >= 4 && c <= 10);
        } else if (shape === 'heart') {
          active = dist <= 4.6 && !(r < 5 && Math.abs(dx) < 1.2);
        } else {
          active = Math.abs(dist - 5.0) < 1.3 || (r === 7 && c >= 2 && c <= 12) || (c === 7 && r >= 2 && r <= 12);
        }
        const wave = Math.sin(tick * 0.08 + c * 0.4 + r * 0.4);
        ctx.beginPath();
        ctx.arc(ox + c * gap, oy + r * gap, active ? 5.2 + wave * 0.8 : 3.2, 0, Math.PI * 2);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const inactiveDot = isDark ? '#334155' : '#CBD5E1';
        const activeDot = shape === 'q' ? '#3B82F6' : shape === 'edu' ? '#10B981' : shape === 'heart' ? '#FB7185' : (isDark ? '#F8FAFC' : '#0F172A');
        ctx.fillStyle = active ? activeDot : inactiveDot;
        ctx.fill();
      }
    }
    tick++;
    requestAnimationFrame(draw);
  }
  draw();
}

// ==================== REAL LEAFLET INTERACTIVE MAP ====================
let map = null;
let markerLayer = null;
let arcLayer = null;
let selectedNodeId = 'nagpur';
let currentSector = 'all';
let applyMapThemeLayer = null;

function initLeafletMap() {
  const mapEl = document.getElementById('leaflet-map');
  if (!mapEl || typeof L === 'undefined') return;

  map = L.map('leaflet-map', { zoomControl: true, scrollWheelZoom: false }).setView([21.5, 79.0], 5);

  const minimalLightBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    maxZoom: 16
  });
  const minimalLightLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 16
  });
  const minimalDarkBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    maxZoom: 16
  });
  const minimalDarkLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 16
  });
  const streetTiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  });

  let isStreet = false;
  applyMapThemeLayer = () => {
    if (!map) return;
    [minimalLightBase, minimalLightLabels, minimalDarkBase, minimalDarkLabels, streetTiles].forEach(l => {
      if (map.hasLayer(l)) map.removeLayer(l);
    });
    if (isStreet) {
      streetTiles.addTo(map);
    } else if (document.documentElement.getAttribute('data-theme') === 'dark') {
      minimalDarkBase.addTo(map);
      minimalDarkLabels.addTo(map);
    } else {
      minimalLightBase.addTo(map);
      minimalLightLabels.addTo(map);
    }
  };
  applyMapThemeLayer();

  document.getElementById('map-style-toggle')?.addEventListener('click', (e) => {
    SoundFX.tap();
    isStreet = !isStreet;
    applyMapThemeLayer();
    e.target.textContent = isStreet ? 'Minimal Atlas' : 'Street View';
  });

  arcLayer = L.layerGroup().addTo(map);
  markerLayer = L.layerGroup().addTo(map);

  renderMapNodes('all', 'nagpur');

  document.querySelectorAll('.zoom-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundFX.tap();
      document.querySelectorAll('.zoom-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const z = btn.dataset.zoom;
      if (z === 'india') map.flyTo([21.5, 79.0], 5, { duration: 0.7 });
      else if (z === 'vidarbha') map.flyTo([21.0, 78.0], 7, { duration: 0.7 });
      else if (z === 'maharashtra') map.flyTo([19.6, 76.2], 6, { duration: 0.7 });
      else if (z === 'north') map.flyTo([27.5, 79.5], 6, { duration: 0.7 });
    });
  });
}

function renderMapNodes(sector, activeId) {
  currentSector = sector;
  const visible = sector === 'all' ? MAP_NODES : MAP_NODES.filter(n => n.sector === sector);
  document.getElementById('map-node-count').textContent = `${visible.length} ACTIVE NODE${visible.length === 1 ? '' : 'S'}`;

  if (!visible.some(n => n.id === activeId)) activeId = visible[0]?.id || 'nagpur';
  selectedNodeId = activeId;

  if (map && arcLayer && markerLayer) {
    arcLayer.clearLayers();
    markerLayer.clearLayers();

    const hub = MAP_NODES[0];
    visible.forEach(n => {
      if (n.id !== hub.id) {
        L.polyline([[hub.lat, hub.lng], [n.lat, n.lng]], {
          color: n.color,
          weight: 2,
          opacity: 0.55,
          dashArray: '5, 6'
        }).addTo(arcLayer);
      }
      const isSel = n.id === selectedNodeId;
      const icon = L.divIcon({
        className: 'custom-atlas-div-icon',
        html: `<div class="atlas-pin ${isSel ? 'is-selected' : ''}" style="background:${n.color};"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      const marker = L.marker([n.lat, n.lng], { icon }).addTo(markerLayer);
      marker.bindTooltip(n.name.split(' (')[0], { direction: 'top', offset: [0, -8] });
      marker.on('click', () => {
        SoundFX.tap();
        renderMapNodes(currentSector, n.id);
      });
    });
  }

  const pills = document.getElementById('map-city-pills');
  pills.innerHTML = visible.map(n => `
    <button type="button" class="city-pill ${n.id === selectedNodeId ? 'active' : ''}" data-nid="${n.id}">${n.name.split(' (')[0]}</button>
  `).join('');
  pills.querySelectorAll('.city-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundFX.tap();
      const node = MAP_NODES.find(x => x.id === btn.dataset.nid);
      renderMapNodes(currentSector, btn.dataset.nid);
      if (map && node) map.panTo([node.lat, node.lng], { animate: true });
    });
  });

  updateMapDossier(selectedNodeId);
}

function updateMapDossier(nodeId) {
  const n = MAP_NODES.find(x => x.id === nodeId) || MAP_NODES[0];
  document.getElementById('d-coords').textContent = n.coords;
  const sec = document.getElementById('d-sector');
  sec.textContent = n.sectorLabel;
  sec.className = `badge-pill ${n.badgeClass}`;
  document.getElementById('d-title').textContent = n.name;
  document.getElementById('d-org').textContent = n.org;
  document.getElementById('d-desc').textContent = n.desc;
  document.getElementById('d-bullets').innerHTML = n.bullets.map(b => `<li>${b}</li>`).join('');
  document.getElementById('d-metrics').innerHTML = n.metrics.map(([v, l]) => `<div class="dm-box"><strong>${v}</strong><span>${l}</span></div>`).join('');
}

// ==================== SKILLS & HUD DRAWER ====================
function renderSkills(cat) {
  const grid = document.getElementById('skills-grid');
  const list = cat === 'all' ? SKILLS_DATA : SKILLS_DATA.filter(s => s.cat === cat);
  grid.innerHTML = list.map(s => `
    <button type="button" class="skill-card" data-sid="${s.id}">
      <span class="sk-abbr" style="color:${s.color}; background:${s.color}18; border:1px solid ${s.color}44;">${s.abbr}</span>
      <span><span class="sk-name">${s.name}</span><span class="sk-cat">${s.catLabel}</span></span>
    </button>
  `).join('');
  grid.querySelectorAll('.skill-card').forEach(btn => {
    btn.addEventListener('click', () => openSkillDrawer(btn.dataset.sid));
  });
}

function openSkillDrawer(id) {
  const s = SKILLS_DATA.find(x => x.id === id);
  if (!s) return;
  SoundFX.pop();
  document.getElementById('sd-title').textContent = s.name;
  document.getElementById('sd-cat').textContent = s.catLabel;
  document.getElementById('sd-desc').textContent = s.desc;
  document.getElementById('sd-projects').innerHTML = s.projects.map(p => `<div class="sd-item"><strong>${p}</strong><span>Verified intervention</span></div>`).join('');
  document.getElementById('sd-roles').innerHTML = s.roles.map(r => `<div class="sd-item"><strong>${r}</strong><span>Field deployment</span></div>`).join('');
  const d = document.getElementById('skill-drawer');
  d.classList.add('is-open');
  d.setAttribute('aria-hidden', 'false');
}

// ==================== VIDEOS, CREDENTIALS & EXPERIENCE ====================
function renderVideos(cat) {
  const grid = document.getElementById('videos-grid');
  const list = cat === 'all' ? VIDEOS_DATA : VIDEOS_DATA.filter(v => v.cat === cat);
  grid.innerHTML = list.map(v => `
    <article class="video-card">
      <div>
        <div class="v-top">
          <span class="badge-pill ${v.cat === 'lokmitra' ? 'badge-pill--terracotta' : (v.cat === 'isdm' ? 'badge-pill--amber' : '')}">${v.type}</span>
          <span class="mono-tag">${v.date}</span>
        </div>
        <h4 class="v-title">${v.title}</h4>
        <div class="mono-tag" style="color:var(--emerald); margin-top:0.2rem;">${v.source}</div>
        <p class="v-desc">${v.desc}</p>
      </div>
      <div class="v-actions">
        ${v.youtubeId ? `<button type="button" class="v-link" data-yt="${v.youtubeId}" data-yt-title="${v.title}">Watch Film &#9654;</button>` : ''}
        <a href="${v.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="v-link">View on LinkedIn &#8599;</a>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-yt]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal('YOUTUBE SHORT FILM • EKLAVYA INDIA FOUNDATION', btn.dataset.ytTitle, `
        <div class="video-frame"><iframe src="https://www.youtube.com/embed/${btn.dataset.yt}?autoplay=1" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>
        <div><a href="https://www.youtube.com/watch?v=${btn.dataset.yt}" target="_blank" rel="noopener noreferrer" class="btn-cobalt">Open on YouTube &#8599;</a></div>
      `);
    });
  });
}

function renderCredentials() {
  const grid = document.getElementById('credentials-grid');
  grid.innerHTML = CREDENTIALS_DATA.map(c => `
    <article class="cred-card">
      <div class="cred-top"><span class="badge-pill ${c.badgeClass}">${c.badge}</span><span class="mono-tag">${c.date}</span></div>
      <h3 class="cred-title">${c.title}</h3>
      <div class="cred-issuer">${c.issuer}</div>
      <div class="cred-what"><strong>What this credential covers:</strong> ${c.what}</div>
      <div class="cred-modules">${c.modules.map(m => `<span>${m}</span>`).join('')}</div>
      <div class="cred-foot">
        <button type="button" class="btn-outline" data-cred="${c.id}">Full Specification &#8599;</button>
        ${c.pdfUrl ? `<a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-terracotta">View / Download PDF &#8599;</a>` : ''}
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-cred]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = CREDENTIALS_DATA.find(x => x.id === btn.dataset.cred);
      if (!c) return;
      openModal(`${c.badge} • ${c.date}`, c.title, `
        <div class="mono-tag" style="color:var(--emerald);">${c.issuer}</div>
        <div class="cred-what">${c.what}</div>
        <div class="cred-modules">${c.modules.map(m => `<span>${m}</span>`).join('')}</div>
        ${c.pdfUrl ? `<div><a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-terracotta">Open Official Copyright PDF &#8599;</a></div>` : ''}
      `);
    });
  });
}

function renderExperience() {
  document.getElementById('exp-list').innerHTML = EXPERIENCE_DATA.map(e => `
    <article class="exp-card">
      <div class="exp-head">
        <div><h3 class="exp-role">${e.role}</h3><div class="exp-org">${e.org}</div></div>
        <span class="mono-tag badge-pill">${e.dates}</span>
      </div>
      <ul class="exp-bullets">${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
    </article>
  `).join('');
}

// ==================== MODALS, TOUR, CHAT & HUD ====================
function openModal(eyebrow, title, html) {
  SoundFX.pop();
  document.getElementById('modal-eyebrow').textContent = eyebrow;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = html;
  const m = document.getElementById('atlas-modal');
  m.classList.add('is-open');
  m.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const m = document.getElementById('atlas-modal');
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden', 'true');
  document.getElementById('modal-body').innerHTML = '';
}

function openCVModal() {
  openModal('ATS SUMMARY CV • PRINTABLE', 'Sumedh Khillare — Curriculum Vitae', `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:1.25rem; font-size:0.86rem;">
      <div style="text-align:center; margin-bottom:0.75rem;">
        <strong style="font-size:1.1rem;">SUMEDH KHILLARE</strong><br/>
        <span>Nagpur, Maharashtra, India &bull; sumedhvimalkhillare@gmail.com &bull; +91 9156101358</span>
      </div>
      <p><strong>Experience:</strong> Senior Coordinator ITDP at Eklavya India Foundation (Jul 2026–Present); State In-Charge MH Livelihoods at APD (Jul 2025–Feb 2026); Volunteer at Eklavya (Oct 2023–Apr 2024); Community Mobilizer at Lokmitra Trust (Nov 2022–Dec 2023).</p>
      <p style="margin-top:0.5rem;"><strong>Education &amp; IP:</strong> MSW (Pursuing) &bull; ISDM PGP-DM (2024–25) &bull; B.E. Electrical (NIT Nagpur) &bull; Diploma Electrical (84.64% Distinction) &bull; Copyright Reg. L-132157/2023.</p>
    </div>
    <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
      <a href="assets/Sumedh_Khillare_Resume.pdf" download="Sumedh_Khillare_Resume.pdf" class="btn-cobalt">Download Resume PDF &#8595;</a>
      <a href="assets/Copyright_Certificate_L132157_2023.pdf" target="_blank" rel="noopener noreferrer" class="btn-terracotta">Copyright PDF &#8599;</a>
    </div>
  `);
}

function openChatModal() {
  openModal('ATLAS GUIDE · ONLINE', 'Ask About Sumedh Khillare', `
    <div id="chat-msgs" class="chat-msgs">
      <div class="c-msg c-msg--bot">Hi! I’m Atlas, Sumedh’s interactive guide. Ask me about his ITDP role at Eklavya, PwD centres &amp; Gunjan MIS at APD, Lokmitra fieldwork, or his Copyright &amp; certifications.</div>
    </div>
    <div class="chat-chips">
      <button type="button" class="chat-chip" data-q="What does Sumedh lead at Eklavya?">ITDP @ Eklavya</button>
      <button type="button" class="chat-chip" data-q="Tell me about APD and Gunjan MIS">APD &amp; Gunjan MIS</button>
      <button type="button" class="chat-chip" data-q="Explain his Copyright and ISDM certificates">Copyright &amp; ISDM</button>
      <button type="button" class="chat-chip" data-q="What did he do at Lokmitra Trust?">Lokmitra Trust</button>
    </div>
    <form id="chat-form" class="chat-row">
      <input id="chat-input" type="text" placeholder="Ask a question..." required />
      <button type="submit" class="btn-cobalt" style="padding:0.6rem 1.1rem;">Send</button>
    </form>
  `);

  const msgs = document.getElementById('chat-msgs');
  function reply(q) {
    const u = document.createElement('div');
    u.className = 'c-msg c-msg--user';
    u.textContent = q;
    msgs.appendChild(u);

    const l = q.toLowerCase();
    let ans = 'Sumedh Khillare is Senior Coordinator (ITDP) at Eklavya India Foundation, ISDM PGP-DM Alum, MSW Scholar, and former State In-Charge (PwD Livelihoods) at APD.';
    if (l.includes('eklavya') || l.includes('itdp') || l.includes('college')) {
      ans = 'At Eklavya India Foundation (Jul 2026–Present), Sumedh leads ITDP delivery across Pandharkawada, Amravati, and Dharni, reached 35 colleges in Nagpur (258–300+ mentorship students), organised bootcamps in Nagpur, Dantewada & Bihar, and raised Rs. 80,000 via a 3-day Deekshabhoomi stall.';
    } else if (l.includes('apd') || l.includes('pwd') || l.includes('mis') || l.includes('gunjan')) {
      ans = 'As State In-Charge (Maharashtra Livelihoods) at APD Bengaluru (Jul 2025–Feb 2026), he set up 3 inclusive skill centres in Pune and Nashik, mobilised 60+ candidates, facilitated 90+ PwD placements, and managed Gunjan MIS & CSR donor reporting.';
    } else if (l.includes('copyright') || l.includes('isdm') || l.includes('aspire') || l.includes('cert')) {
      ans = 'He holds Govt. of India Copyright Reg. L-132157/2023 ("The Ultra Violet Rays Disinfection System"), ISDM PGP-DM (142 hrs, 8 modules + 15-day Gonda Rural Immersion), Aspire Leaders Program (31 hrs, 3 modules), Harvard ManageMentor (5 modules), and MANUU National Workshop (Oct 2026).';
    } else if (l.includes('lokmitra') || l.includes('pardhi') || l.includes('yavatmal')) {
      ans = 'At Lokmitra Trust in Yavatmal (Nov 2022–Dec 2023), Sumedh led women’s empowerment with the Pardhi Pod community, distributed 500+ grocery relief kits, and facilitated primary education for children aged 8–14.';
    }
    const b = document.createElement('div');
    b.className = 'c-msg c-msg--bot';
    b.textContent = ans;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }

  document.querySelectorAll('.chat-chip').forEach(c => c.addEventListener('click', () => reply(c.dataset.q)));
  document.getElementById('chat-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const inp = document.getElementById('chat-input');
    const v = inp.value.trim();
    if (!v) return;
    inp.value = '';
    reply(v);
  });
}

function initHUDAndInteractions() {
  // Figma box dynamic dimension readout
  const box = document.getElementById('hero-figma-box');
  const dims = document.getElementById('hero-dims');
  if (box && dims) {
    const upd = () => {
      const r = box.getBoundingClientRect();
      dims.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    };
    upd();
    window.addEventListener('resize', upd);
  }

  // Live cursor coordinates + Guide eye tracking
  const coordsEl = document.getElementById('cursor-coords');
  const pL = document.getElementById('pupil-l');
  const pR = document.getElementById('pupil-r');
  window.addEventListener('mousemove', e => {
    if (coordsEl) coordsEl.textContent = `x ${e.clientX} y ${e.clientY}`;
    const dx = Math.max(-2.5, Math.min(2.5, (e.clientX / window.innerWidth - 0.5) * 5));
    const dy = Math.max(-2.5, Math.min(2.5, (e.clientY / window.innerHeight - 0.5) * 5));
    if (pL) pL.style.transform = `translate(${dx}px, ${dy}px)`;
    if (pR) pR.style.transform = `translate(${dx}px, ${dy}px)`;
  });

  // Scroll rails + section guide caption + buddy quips + milestone dopamine popups
  const sections = ['hero', 'atlas', 'toolkit', 'fieldwork', 'credentials', 'journey', 'contact'];
  const captions = {
    hero: "Sumedh's guide · Intro",
    atlas: 'Viewing 11 GPS Field Nodes',
    toolkit: 'Inspecting MIS & Sector Skills',
    fieldwork: 'Lokmitra Photos & LinkedIn Reels',
    credentials: 'Copyright & Certs Registry',
    journey: 'Experience & Academic Path',
    contact: 'Ready to Collaborate'
  };
  const quips = [
    [0.0, '11 GPS nodes active across India.'],
    [0.18, 'Click any map city to inspect ground outcomes.'],
    [0.42, 'Gunjan MIS + Power BI powering 90+ PwD placements.'],
    [0.68, 'Govt. Copyright L-132157/2023 & ISDM 142-hr verified.'],
    [0.88, 'Open to Education, Livelihoods & CSR leadership roles.']
  ];

  const milestones = {
    atlas: { badge: 'IMPACT MAP', title: '11 Active GPS Field Nodes', desc: 'Nagpur, Melghat, Pune, Nashik, Yavatmal, Gonda & Hyderabad.', href: '#atlas', cta: 'Explore Nodes →' },
    fieldwork: { badge: 'GRASSROOTS IMPACT', title: '300+ Youth & 90+ PwD Placements', desc: 'From Lokmitra Pardhi Pod outreach to APD Gunjan MIS.', href: '#fieldwork', cta: 'See Field Photos →' },
    credentials: { badge: 'VERIFIED IP & CERTS', title: 'Copyright L-132157/2023 & ISDM', desc: '142-hr ISDM, 31-hr Aspire Leaders & MANUU GoI Workshop.', href: '#credentials', cta: 'View Certificates →' },
    contact: { badge: 'COLLABORATE', title: 'Available for Impact Leadership', desc: 'Download the Copyright PDF or send an inquiry directly.', href: '#contact', cta: 'Send Brief →' }
  };
  const seenMilestones = new Set();
  let mpTimer = null;
  const mpEl = document.getElementById('milestone-popup');
  const mpFill = document.getElementById('mp-timer-fill');

  function showMilestone(key) {
    if (!mpEl || seenMilestones.has(key) || !milestones[key]) return;
    seenMilestones.add(key);
    const m = milestones[key];
    document.getElementById('mp-badge').textContent = m.badge;
    document.getElementById('mp-title').textContent = m.title;
    document.getElementById('mp-desc').textContent = m.desc;
    const cta = document.getElementById('mp-cta');
    cta.textContent = m.cta;
    cta.setAttribute('href', m.href);

    mpEl.classList.add('is-open');
    mpEl.setAttribute('aria-hidden', 'false');
    if (key === 'credentials' || key === 'contact') SoundFX.sparkle();
    else SoundFX.pop();

    if (mpFill) {
      mpFill.style.transition = 'none';
      mpFill.style.transform = 'scaleX(1)';
      requestAnimationFrame(() => {
        mpFill.style.transition = 'transform 5.2s linear';
        mpFill.style.transform = 'scaleX(0)';
      });
    }
    clearTimeout(mpTimer);
    mpTimer = setTimeout(() => {
      mpEl.classList.remove('is-open');
      mpEl.setAttribute('aria-hidden', 'true');
    }, 5200);
  }

  document.getElementById('mp-close')?.addEventListener('click', () => {
    SoundFX.tap();
    clearTimeout(mpTimer);
    mpEl?.classList.remove('is-open');
    mpEl?.setAttribute('aria-hidden', 'true');
  });

  // Scroll Reveal Observer with staggered spring popups
  function setupScrollReveals() {
    const groups = [
      '.map-card, .map-dossier',
      '.skill-card',
      '.lokmitra-card, .manuu-card',
      '.video-card',
      '.cred-card',
      '.exp-card',
      '.white-panel',
      '.c-item, .contact-form'
    ];
    groups.forEach(sel => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--reveal-delay', `${(idx % 6) * 55}ms`);
      });
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-revealed');
          io.unobserve(ent.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  }
  setupScrollReveals();

  let lastSec = 'hero';
  window.addEventListener('scroll', () => {
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100)));
    document.getElementById('rail-dot').style.top = `${pct}%`;
    document.getElementById('scroll-pct-top').textContent = `${pct}%`;
    document.getElementById('scroll-pct-rem').textContent = `-${100 - pct}%`;

    let cur = 'hero';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = id;
    }
    if (cur !== lastSec) {
      lastSec = cur;
      SoundFX.tick();
      if (milestones[cur]) showMilestone(cur);
    }
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.nav === cur));
    document.querySelectorAll('.rail-num').forEach(a => a.classList.toggle('active', a.dataset.sec === cur));
    document.getElementById('guide-caption').textContent = captions[cur] || '';

    const buddy = document.getElementById('field-buddy');
    const bmsg = document.getElementById('buddy-msg');
    if (buddy && !buddy.classList.contains('is-hidden')) {
      buddy.classList.toggle('is-visible', pct >= 10 && pct <= 90);
      let m = quips[0][1];
      for (const [th, txt] of quips) if (pct / 100 >= th) m = txt;
      bmsg.textContent = m;
    }
  }, { passive: true });

  document.getElementById('scroll-top-btn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('buddy-close')?.addEventListener('click', () => document.getElementById('field-buddy')?.classList.add('is-hidden'));

  // Guide pill collapse
  document.getElementById('guide-collapse-btn')?.addEventListener('click', () => {
    document.getElementById('guide-pill').classList.toggle('is-minimized');
  });

  // Dynamic Dark / Light Mode System
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('sumedh_theme', theme); } catch {}
    const isDark = theme === 'dark';
    const themeBtn = document.getElementById('theme-toggle-btn');
    const mobIcon = document.getElementById('mob-theme-icon');
    const tokenTxt = document.getElementById('surface-token-txt');
    if (themeBtn) themeBtn.innerHTML = isDark ? '&#9728; Light' : '&#9790; Dark';
    if (mobIcon) mobIcon.innerHTML = isDark ? '&#9728;' : '&#9790;';
    if (tokenTxt) tokenTxt.textContent = isDark ? '#050608 · dark-studio' : '#F8F9FA · field-canvas';
    if (typeof applyMapThemeLayer === 'function') applyMapThemeLayer();
  }

  const savedTheme = (() => { try { return localStorage.getItem('sumedh_theme'); } catch { return null; } })();
  applyTheme(savedTheme || 'dark');

  const toggleTheme = () => {
    SoundFX.sparkle();
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  };
  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('mob-theme-icon')?.addEventListener('click', toggleTheme);
  document.getElementById('mob-theme-btn')?.addEventListener('click', () => { toggleTheme(); closeMob(); });

  // SFX Toggle UI
  function syncSfxButtons() {
    const on = SoundFX.isEnabled();
    const sBtn = document.getElementById('sfx-toggle-btn');
    const mBtn = document.getElementById('mob-sfx-icon');
    if (sBtn) {
      sBtn.innerHTML = on ? '&#128266; SFX' : '&#128263; Muted';
      sBtn.classList.toggle('is-muted', !on);
    }
    if (mBtn) mBtn.innerHTML = on ? '&#128266;' : '&#128263;';
  }
  syncSfxButtons();
  const handleSfxToggle = () => {
    const on = SoundFX.toggle();
    syncSfxButtons();
    if (on) SoundFX.pop();
  };
  document.getElementById('sfx-toggle-btn')?.addEventListener('click', handleSfxToggle);
  document.getElementById('mob-sfx-icon')?.addEventListener('click', handleSfxToggle);

  // Filters (with tap SFX & re-reveal)
  document.querySelectorAll('.sector-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      SoundFX.tap();
      document.querySelectorAll('.sector-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMapNodes(tab.dataset.sector, selectedNodeId);
    });
  });
  document.querySelectorAll('.skill-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      SoundFX.tap();
      document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderSkills(tab.dataset.scat);
    });
  });
  document.querySelectorAll('.v-filter').forEach(tab => {
    tab.addEventListener('click', () => {
      SoundFX.tap();
      document.querySelectorAll('.v-filter').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderVideos(tab.dataset.vcat);
    });
  });

  // Photo lightbox
  document.querySelectorAll('[data-photo]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal('FIELD PHOTOGRAPH', 'Field Documentation', `
        <img src="${btn.dataset.photo}" alt="${btn.dataset.caption}" class="lightbox-img" />
        <p style="font-size:0.9rem; color:var(--ink-muted);">${btn.dataset.caption}</p>
      `);
    });
  });

  // Play subtle sparkle SFX and close drawers when Resume PDF download is clicked
  document.getElementById('open-cv-btn')?.addEventListener('click', () => SoundFX.sparkle());
  document.getElementById('mob-cv-btn')?.addEventListener('click', () => { SoundFX.sparkle(); closeMob(); });
  document.getElementById('sd-cv-btn')?.addEventListener('click', () => { SoundFX.sparkle(); closeDrawer(); });
  document.getElementById('ask-guide-btn')?.addEventListener('click', openChatModal);

  function closeDrawer() {
    const d = document.getElementById('skill-drawer');
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('[data-close-drawer]').forEach(el => el.addEventListener('click', closeDrawer));
  document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDrawer(); closeMob(); } });

  const mob = document.getElementById('mobile-drawer');
  function closeMob() { mob.classList.remove('is-open'); mob.setAttribute('aria-hidden', 'true'); }
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => { mob.classList.add('is-open'); mob.setAttribute('aria-hidden', 'false'); });
  document.getElementById('mobile-close-btn')?.addEventListener('click', closeMob);
  document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMob));

  // Copy buttons
  const toast = document.getElementById('copy-toast');
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        SoundFX.sparkle();
        toast.textContent = `Copied: ${btn.dataset.copy}`;
        toast.classList.add('is-visible');
        setTimeout(() => toast.classList.remove('is-visible'), 2000);
      } catch {}
    });
  });

  // Contact form
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const n = document.getElementById('f-name').value.trim();
    const t = document.getElementById('f-topic').value;
    const m = document.getElementById('f-msg').value.trim();
    window.location.href = `mailto:sumedhvimalkhillare@gmail.com?subject=${encodeURIComponent(`[Portfolio Inquiry] ${t} — ${n}`)}&body=${encodeURIComponent(`Hi Sumedh,\n\nName/Organisation: ${n}\nFocus: ${t}\n\n${m}\n`)}`;
  });
}
