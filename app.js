// ==================== DEVELOPMENT MAP NODES (11 VERIFIED REGIONS) ====================
const MAP_NODES = [
  {
    id: 'nagpur',
    name: 'Nagpur (Central Hub)',
    x: 255, y: 336,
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
    metrics: [
      ['35', 'Nagpur Colleges Reached'],
      ['Rs. 80,000', 'Deekshabhoomi Crowdfunding']
    ]
  },
  {
    id: 'dharni',
    name: 'Dharni / Melghat',
    x: 210, y: 325,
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
    metrics: [
      ['60', 'Class 12 Tribal Students'],
      ['12', 'Ashram Schools Covered']
    ]
  },
  {
    id: 'amravati',
    name: 'Amravati & Pandharkawada',
    x: 230, y: 344,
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
    metrics: [
      ['3 Locations', 'Pandharkawada • Amravati • Dharni'],
      ['56', 'First-Gen Learners (Volunteer)']
    ]
  },
  {
    id: 'yavatmal',
    name: 'Yavatmal & Pusad',
    x: 242, y: 365,
    coords: '20.39° N, 78.13° E',
    sector: 'community',
    sectorLabel: 'GRASSROOTS & RURAL',
    color: '#D9532F',
    badgeClass: 'sector-badge--terracotta',
    org: 'Lokmitra Trust for Human Development • Polytech Pusad',
    desc: 'Full-time Community Mobilizer (Nov 2022 – Dec 2023) working closely with marginalised Pardhi Pod families, plus Diploma (84.64% Distinction).',
    bullets: [
      'Led women’s enhancement initiatives with Pardhi Pod community and distributed 500+ grocery kits.',
      'Facilitated primary education for children aged 8–14 so learners could read, write, and take school exams.',
      'Earned Diploma in Electrical Engineering with 84.64% Distinction at Dr. N. P. Hirani Institute, Pusad.'
    ],
    metrics: [
      ['500+', 'Relief Grocery Kits'],
      ['84.64%', 'Diploma Distinction']
    ]
  },
  {
    id: 'pune',
    name: 'Pune',
    x: 158, y: 374,
    coords: '18.52° N, 73.86° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'sector-badge--cobalt',
    org: 'The Association of People with Disability (APD)',
    desc: 'State In-Charge (Maharashtra Livelihoods) establishing accessible skilling infrastructure and placement pipelines for Persons with Disabilities.',
    bullets: [
      'Operationalised inclusive skill centres in Pune & Nashik with accessible infrastructure.',
      'Coordinated CSR donors, trainers, and employer partners; facilitated 90+ PwD placements.',
      'Co-hosted Eklavya Global Scholars Felicitation Ceremony outreach in Pune.'
    ],
    metrics: [
      ['90+', 'PwD Placements Facilitated'],
      ['60+', 'Candidates Mobilised']
    ]
  },
  {
    id: 'nashik',
    name: 'Nashik',
    x: 154, y: 344,
    coords: '19.99° N, 73.79° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'sector-badge--cobalt',
    org: 'The Association of People with Disability (APD)',
    desc: 'Skill development centre setup, trainer coordination, and Gunjan MIS monitoring for Maharashtra livelihood cohorts.',
    bullets: [
      'Established and operationalised skill centre operations across Pune & Nashik (3 centres total).',
      'Managed Gunjan MIS for enrolment, retention, and placement compliance reporting.'
    ],
    metrics: [
      ['3', 'Skill Centres Operationalised'],
      ['Gunjan MIS', 'Enrolment & Retention Tracking']
    ]
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru (APD HQ & IIHS)',
    x: 215, y: 500,
    coords: '12.97° N, 77.59° E',
    sector: 'livelihood',
    sectorLabel: 'PwD LIVELIHOODS & MIS',
    color: '#2563EB',
    badgeClass: 'sector-badge--cobalt',
    org: 'APD India HQ & Eklavya × IIHS PG Bootcamp',
    desc: 'Headquarters coordination with APD Bengaluru leadership & CSR compliance teams, plus Eklavya × IIHS 3-Day PG Bootcamp.',
    bullets: [
      'Aligned Maharashtra state livelihood operations with APD Bengaluru HQ and donor reporting standards.',
      'Supported Eklavya × IIHS Bengaluru Post-Graduation Bootcamp (9–11 Oct 2026).'
    ],
    metrics: [
      ['State In-Charge', 'Maharashtra Livelihoods'],
      ['IIHS', 'PG Bootcamp Partner']
    ]
  },
  {
    id: 'gonda',
    name: 'Gonda, Uttar Pradesh',
    x: 332, y: 215,
    coords: '27.13° N, 81.96° E',
    sector: 'community',
    sectorLabel: 'GRASSROOTS & RURAL',
    color: '#D9532F',
    badgeClass: 'sector-badge--terracotta',
    org: 'ISDM 15-Day Rural Immersion (PLC-4 × Educate Girls)',
    desc: 'Intensive 14–15 day ‘Realising India’ rural immersion co-creating grassroots education & development insights with rural youth.',
    bullets: [
      'Field immersion in Gonda, UP supported by Educate Girls with ISDM Class of 2025 (Batch 8).',
      'Applied Participatory Rural Appraisal (PRA) and situation analysis directly in rural communities.'
    ],
    metrics: [
      ['15 Days', 'Rural Immersion Fieldwork'],
      ['PLC-4', 'ISDM Cohort Immersion']
    ]
  },
  {
    id: 'noida',
    name: 'Noida / Delhi NCR',
    x: 230, y: 175,
    coords: '28.53° N, 77.39° E',
    sector: 'policy',
    sectorLabel: 'POLICY, TRAINING & IP',
    color: '#D97706',
    badgeClass: 'sector-badge--amber',
    org: 'Indian School of Development Management (ISDM)',
    desc: 'Post Graduate Programme in Development Management (8th Cohort, 2024–25) — 142 hours of rigorous sector & systems leadership training.',
    bullets: [
      'Completed 8 core modules: Systems Thinking, Situation Analysis, Radical Transformational Leadership & Participatory Methods.',
      'Participated in ISDM’s Dialogue on Development Management (#DoDM2024) & PRIA India PRA workshops.'
    ],
    metrics: [
      ['142 Hours', '8 Core Management Modules'],
      ['8th Cohort', 'ISDM PGP-DM Alum']
    ]
  },
  {
    id: 'bihar-cg',
    name: 'Dantewada (CG) & Bihar',
    x: 348, y: 295,
    coords: '18.89° N, 81.35° E',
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
    metrics: [
      ['3 States', 'MH • Chhattisgarh • Bihar'],
      ['258–300+', 'Mentorship Cohort']
    ]
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad (MANUU)',
    x: 245, y: 416,
    coords: '17.42° N, 78.36° E',
    sector: 'policy',
    sectorLabel: 'POLICY, TRAINING & IP',
    color: '#D97706',
    badgeClass: 'sector-badge--amber',
    org: 'MANUU & National Institute of Social Defence (GoI)',
    desc: 'Three-Day National Workshop on Social Defence Issues for Social Work Educators (28–30 October 2026).',
    bullets: [
      'Focused on Social Defence, Drug Abuse Prevention & Treatment, and Transgender Rights & Legal Welfare.',
      'Explored rehabilitation frameworks for persons engaged in begging and senior citizen welfare policies.'
    ],
    metrics: [
      ['Oct 2026', '3-Day National Workshop'],
      ['GoI / NISD', 'Ministry of Social Justice']
    ]
  }
];

// ==================== LINKEDIN VIDEOS & FIELD DISPATCHES ====================
const VIDEOS_DATA = [
  {
    id: 'every-dream',
    cat: 'eklavya',
    type: 'YOUTUBE SHORT FILM',
    date: 'NOV 2026',
    source: 'Eklavya India Foundation (Reposted)',
    title: 'Every Dream Deserves a Chance',
    desc: 'Short film highlighting Eklavya’s mission to make higher education accessible and unlock life-changing opportunities for first-generation learners.',
    youtubeId: 'yQWKj63GwrA',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7521189850373550080/'
  },
  {
    id: 'pg-bootcamp-glimpse',
    cat: 'eklavya',
    type: 'LINKEDIN VIDEO',
    date: 'OCT 2026',
    source: 'Eklavya India Foundation (Reposted)',
    title: '3-Day PG Bootcamp Glimpse',
    desc: 'Recap video capturing honest conversations, peer friendships, and higher-education exploration from the 3-day Post-Graduation Bootcamp.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7512544365924405248/'
  },
  {
    id: 'iihs-pg-promo',
    cat: 'eklavya',
    type: 'LINKEDIN VIDEO',
    date: 'SEP 2026',
    source: 'Eklavya × IIHS Bengaluru',
    title: 'Eklavya × IIHS PG Bootcamp Student Story',
    desc: 'Student story featuring Muskan on navigating post-graduation clarity and mentorship during the 3-day residential bootcamp at IIHS Bengaluru.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7501200131422322688/'
  },
  {
    id: 'melghat-iim',
    cat: 'eklavya',
    type: 'ITDP FIELD REPORT',
    date: 'NOV 2026',
    source: 'ITDP Melghat × IIM Nagpur',
    title: '60 Class 12 Tribal Students Visit IIM Nagpur',
    desc: 'Exposure trip for 60 Class 12 students across 12 Ashram schools in Dharni block, Melghat — expanding career and management aspirations.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7519690911908413441/'
  },
  {
    id: 'teachers-day',
    cat: 'eklavya',
    type: 'LINKEDIN VIDEO',
    date: 'SEP 2026',
    source: 'Eklavya India Foundation (Reposted)',
    title: 'Teacher’s Day Mentorship Tribute',
    desc: 'Gratitude film honouring educators and mentors guiding first-generation youth beyond classroom walls.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7501918782701993985/'
  },
  {
    id: 'nagpur-8mo',
    cat: 'eklavya',
    type: 'LINKEDIN VIDEO',
    date: '2024',
    source: 'Eklavya PNRI Nagpur Center',
    title: 'Eklavya Nagpur Center — 8-Month Journey',
    desc: 'Impact reel documenting students securing admits and scholarships at Azim Premji University, Ashoka University, IITs, and Delhi University.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7193249186660675584/'
  },
  {
    id: 'mission-shikhar',
    cat: 'eklavya',
    type: 'FIELD OUTREACH REPORT',
    date: 'NOV 2026',
    source: 'Mission Shikhar × APU',
    title: 'Mission Shikhar — Campus & Hostel Outreach',
    desc: 'Azim Premji University awareness session and Nagpur hostel outreach connecting aspiring postgraduate applicants.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7520788527207301120/'
  },
  {
    id: 'lokmitra-hope',
    cat: 'lokmitra',
    type: 'LINKEDIN VIDEO',
    date: '2025',
    source: 'Lokmitra Trust (@LOKMITRA_TRUST)',
    title: '“Give the Gift of Hope” — Ashegav Devi Centre',
    desc: 'Grassroots classroom reel from Lokmitra Trust’s Education Centre at Ashegav Devi showcasing children learning with community support.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7307970336686305280/'
  },
  {
    id: 'lokmitra-manasrang',
    cat: 'lokmitra',
    type: 'LINKEDIN VIDEO',
    date: '2024',
    source: 'Lokmitra Trust × MHI / Birla Foundation',
    title: 'Mental Health & Addiction Recovery Session',
    desc: 'Community awareness video on mental health and psychosocial rehabilitation featuring Manasrang Centre, Yavatmal.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7271098473381298178/'
  },
  {
    id: 'isdm-gonda',
    cat: 'isdm',
    type: 'LINKEDIN VIDEO (TAGGED)',
    date: '2024',
    source: 'ISDM PLC-4 × Educate Girls',
    title: '‘Realising India’ Rural Immersion — Gonda, UP',
    desc: '14-day rural immersion documentary featuring Sumedh and the PLC-4 cohort studying local education and development ecosystems in Gonda.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7262797065104031746/'
  },
  {
    id: 'isdm-dodm',
    cat: 'isdm',
    type: 'LINKEDIN VIDEO',
    date: '2024',
    source: 'ISDM #DoDM2024 · CNN-News18',
    title: 'Aamir Khan (Paani Foundation) at #DoDM2024',
    desc: 'Dialogue on Development Management highlight on mobilising youth for drought mitigation and community-led water conservation in Maharashtra.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7267127996061237248/'
  }
];

// ==================== DETAILED CREDENTIALS & CERTIFICATES ====================
const CREDENTIALS_DATA = [
  {
    id: 'copyright',
    badge: 'GOVT. OF INDIA IP',
    badgeClass: 'sector-badge--amber',
    date: 'ISSUED 21 AUG 2023',
    title: 'Copyright Registration — “The Ultra Violet Rays Disinfection System”',
    issuer: 'Registrar of Copyrights, Intellectual Property Office, Government of India (Reg. No. L-132157/2023)',
    what: 'Official legal Copyright Ownership (Literary/Dramatic Technical Work, Diary No. 8435/2023-CO/L) protecting a low-cost UV-C & UV-B radiation bacterial disinfection and sanitization system co-authored by Sumedh S. Khillare and 6 engineering collaborators.',
    modules: ['Reg. L-132157/2023', 'Diary 8435/2023-CO/L', 'UV-C & UV-B Sanitization', 'Owner & Co-Author'],
    pdfUrl: 'assets/Copyright_Certificate_L132157_2023.pdf'
  },
  {
    id: 'aspire',
    badge: '31 HOURS • 3 MODULES',
    badgeClass: 'sector-badge--cobalt',
    date: 'JAN – APR 2024',
    title: 'Aspire Leaders Program (All 3 Modules Completed)',
    issuer: 'Aspire Institute (Founded by Harvard University Faculty)',
    what: 'Intensive global leadership development certification covering communication, strategic decision-making, team dynamics, LinkedIn/resume positioning, and a regional development research proposal.',
    modules: ['Module 1: Personal & Professional Dev (15 hrs)', 'Module 2: Educator Masterclasses (5 hrs)', 'Module 3: Aspire Horizons Course (11 hrs)', 'Regional Dev Research Proposal']
  },
  {
    id: 'isdm',
    badge: '142 HOURS • 8 MODULES',
    badgeClass: '',
    date: '2024 – 2025',
    title: 'ISDM Development Management Core Curriculum',
    issuer: 'Indian School of Development Management (ISDM) — 8th Cohort PGP-DM',
    what: 'Comprehensive 142-hour postgraduate training across 8 core social-sector management modules, paired with a 15-day Rural Immersion in Gonda (UP) and Participatory Rural Appraisal (PRA) with PRIA India.',
    modules: ['Radical Transformational Leadership 1 & 2', 'Group Dynamics', 'Participatory Methods', 'Situation Analysis', 'Systems Thinking', 'Networks & Alliances', 'Understanding Organisations & Work']
  },
  {
    id: 'harvard-mm',
    badge: '5 MANAGEMENT MODULES',
    badgeClass: 'sector-badge--terracotta',
    date: 'CERTIFIED',
    title: 'Harvard ManageMentor Leadership & Operations Suite',
    issuer: 'Harvard Business Publishing / Harvard ManageMentor',
    what: 'Applied management certification equipping programme coordinators with structured financial budgeting, operational business planning, team performance appraisal, and decision-making frameworks.',
    modules: ['Business Plan Development', 'Budgeting', 'Meeting Management', 'Performance Appraisal', 'Decision Making']
  },
  {
    id: 'manuu',
    badge: 'NATIONAL WORKSHOP',
    badgeClass: 'sector-badge--amber',
    date: '28 – 30 OCT 2026',
    title: 'National Workshop on Social Defence Issues for Social Work Educators',
    issuer: 'Dept. of Social Work, MANUU Hyderabad & National Institute of Social Defence (Ministry of Social Justice & Empowerment, GoI)',
    what: 'Three-day national policy and practice workshop examining statutory frameworks, rehabilitation programmes, and social work interventions across five high-priority vulnerable populations.',
    modules: ['Social Defence Frameworks', 'Drug Abuse Prevention & Treatment', 'Transgender Rights & Legal Welfare', 'Rehabilitation in Begging', 'Senior Citizen Policies']
  }
];

// ==================== EXPERIENCE TIMELINE ====================
const EXPERIENCE_DATA = [
  {
    role: 'Senior Coordinator, ITDP (Promoted from Project Coordinator, MH – Education)',
    org: 'Eklavya India Foundation • Nagpur, Maharashtra (Full-Time)',
    dates: 'JUL 2026 – PRESENT',
    bullets: [
      'Lead delivery of the Integrated Tribal Development Project (ITDP) across Pandharkawada, Amravati, and Dharni, coordinating field teams, partner organisations, and local stakeholders.',
      'Manage end-to-end delivery of the Post-Graduation (PG) Programme and residential bootcamps across Nagpur, Dantewada, and Bihar covering logistics, resource persons, and participant cohorts.',
      'Conducted outreach and training sessions across 35 colleges in Nagpur, supporting enrolment of 258–300+ students in the mentorship programme.',
      'Conceptualised a crowdfunding drive and led the 3-day Deekshabhoomi stall in Nagpur, raising Rs. 80,000 while maintaining full programme documentation and outcome reports.'
    ]
  },
  {
    role: 'Program Coordinator, MH (State In-Charge, Livelihood)',
    org: 'The Association of People with Disability (APD, India) • Pune & Nashik / HQ: Bengaluru',
    dates: 'JUL 2025 – FEB 2026',
    bullets: [
      'Established and operationalised 3 skill development centres in Pune and Nashik for Persons with Disabilities (PwDs) with accessible infrastructure and inclusive training delivery.',
      'Mobilised 60+ candidates through community outreach and partner engagement; facilitated 90+ placements for sustainable livelihoods.',
      'Managed the Gunjan MIS system for accurate data entry, monitoring, and reporting across enrolment, retention, and placement indicators.',
      'Coordinated trainers, partner organisations, and CSR donors on schedules, compliance, and donor impact reporting.'
    ]
  },
  {
    role: 'Volunteer (Higher Education & Community Support)',
    org: 'Eklavya India Foundation • Maharashtra',
    dates: 'OCT 2023 – APR 2024',
    bullets: [
      'Provided educational mentorship to 56 first-generation learners (30 girls, 26 boys) from marginalised communities.',
      'Organised 2 workshops on foundational skills and confidence, connecting families directly with higher-education institutions.'
    ]
  },
  {
    role: 'Community Mobilizer',
    org: 'Lokmitra Trust for Human Development • Yavatmal, Maharashtra',
    dates: 'NOV 2022 – DEC 2023',
    bullets: [
      'Led women’s empowerment initiatives with marginalised communities—including the Pardhi Pod community—and distributed 500+ grocery kits during the COVID-19 pandemic.',
      'Facilitated primary education for children aged 8–14, helping learners read, write their names, and confidently appear for school examinations.'
    ]
  }
];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  renderMap('all', 'nagpur');
  renderVideos('all');
  renderCredentials();
  renderExperience();
  initNavigationAndModals();
});

// ==================== INTERACTIVE MAP LOGIC ====================
let selectedNodeId = 'nagpur';
let currentSector = 'all';

function renderMap(sector, activeId) {
  currentSector = sector;
  const arcsGroup = document.getElementById('map-arcs');
  const nodesGroup = document.getElementById('map-nodes');
  const quickPills = document.getElementById('map-quick-pills');

  const visibleNodes = sector === 'all' ? MAP_NODES : MAP_NODES.filter(n => n.sector === sector);
  document.getElementById('map-active-count').textContent = `${visibleNodes.length} ACTIVE NODE${visibleNodes.length === 1 ? '' : 'S'}`;

  if (!visibleNodes.some(n => n.id === activeId)) {
    activeId = visibleNodes[0]?.id || 'nagpur';
  }
  selectedNodeId = activeId;

  const hub = MAP_NODES[0]; // Nagpur hub
  arcsGroup.innerHTML = visibleNodes
    .filter(n => n.id !== hub.id)
    .map(n => {
      const mx = (hub.x + n.x) / 2;
      const my = Math.min(hub.y, n.y) - 34;
      return `<path d="M ${hub.x},${hub.y} Q ${mx},${my} ${n.x},${n.y}" fill="none" stroke="${n.color}" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.55"/>`;
    })
    .join('');

  nodesGroup.innerHTML = MAP_NODES.map(n => {
    const isMatch = sector === 'all' || n.sector === sector;
    const isSelected = n.id === selectedNodeId;
    const labelCfg = {
      nagpur:   { dx: 12,  dy: -6, anchor: 'start', short: 'Nagpur' },
      dharni:   { dx: -12, dy: -8, anchor: 'end',   short: 'Melghat' },
      amravati: { dx: -12, dy: 14, anchor: 'end',   short: 'Amravati' },
      yavatmal: { dx: 12,  dy: 14, anchor: 'start', short: 'Yavatmal' },
      nashik:   { dx: -12, dy: -4, anchor: 'end',   short: 'Nashik' },
      pune:     { dx: -12, dy: 12, anchor: 'end',   short: 'Pune' }
    }[n.id] || { dx: 12, dy: 4, anchor: 'start', short: n.name.split(' (')[0].split(',')[0] };

    return `
      <g class="map-node-group ${isMatch ? '' : 'is-dimmed'}" data-node-id="${n.id}" tabindex="0" role="button" aria-label="${n.name}">
        <circle cx="${n.x}" cy="${n.y}" r="20" fill="rgba(0,0,0,0.001)"></circle>
        ${isSelected ? `<circle cx="${n.x}" cy="${n.y}" r="18" fill="${n.color}" opacity="0.22" pointer-events="none"></circle>` : ''}
        <circle cx="${n.x}" cy="${n.y}" r="${isSelected ? 9 : 6.5}" fill="${n.color}" stroke="#FFFFFF" stroke-width="2.5"></circle>
        <text x="${n.x + labelCfg.dx}" y="${n.y + labelCfg.dy}" text-anchor="${labelCfg.anchor}" class="map-node-label">${labelCfg.short}</text>
      </g>
    `;
  }).join('');

  quickPills.innerHTML = visibleNodes.map(n => `
    <button type="button" class="quick-city-pill ${n.id === selectedNodeId ? 'active' : ''}" data-node-id="${n.id}">
      ${n.name.split(' (')[0]}
    </button>
  `).join('');

  document.querySelectorAll('[data-node-id]').forEach(el => {
    el.addEventListener('click', () => {
      renderMap(currentSector, el.dataset.nodeId);
    });
  });

  updateMapDossier(selectedNodeId);
}

function updateMapDossier(nodeId) {
  const node = MAP_NODES.find(n => n.id === nodeId) || MAP_NODES[0];
  document.getElementById('node-coords').textContent = node.coords;
  const badge = document.getElementById('node-sector-badge');
  badge.textContent = node.sectorLabel;
  badge.className = `sector-badge ${node.badgeClass}`;
  document.getElementById('node-title').textContent = node.name;
  document.getElementById('node-org').textContent = node.org;
  document.getElementById('node-desc').textContent = node.desc;
  document.getElementById('node-bullets').innerHTML = node.bullets.map(b => `<li>${b}</li>`).join('');
  document.getElementById('node-metrics').innerHTML = node.metrics.map(([val, lbl]) => `
    <div class="nm-box"><strong>${val}</strong><span>${lbl}</span></div>
  `).join('');
}

// ==================== VIDEOS & DISPATCHES ====================
function renderVideos(cat) {
  const grid = document.getElementById('videos-grid');
  const items = cat === 'all' ? VIDEOS_DATA : VIDEOS_DATA.filter(v => v.cat === cat);

  grid.innerHTML = items.map(v => `
    <article class="video-card">
      <div>
        <div class="v-top">
          <span class="sector-badge ${v.cat === 'lokmitra' ? 'sector-badge--terracotta' : (v.cat === 'isdm' ? 'sector-badge--amber' : '')}">${v.type}</span>
          <span class="mono-tag">${v.date}</span>
        </div>
        <h4 class="v-title" style="margin-top:0.65rem;">${v.title}</h4>
        <div class="mono-tag" style="margin:0.25rem 0 0.55rem; color:#059669;">${v.source}</div>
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
        <div class="video-frame">
          <iframe src="https://www.youtube.com/embed/${btn.dataset.yt}?autoplay=1" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
        </div>
        <div>
          <a href="https://www.youtube.com/watch?v=${btn.dataset.yt}" target="_blank" rel="noopener noreferrer" class="btn-forest">Open on YouTube &#8599;</a>
        </div>
      `);
    });
  });
}

// ==================== CREDENTIALS ====================
function renderCredentials() {
  const grid = document.getElementById('credentials-grid');
  grid.innerHTML = CREDENTIALS_DATA.map(c => `
    <article class="cred-card">
      <div class="cred-top">
        <span class="sector-badge ${c.badgeClass}">${c.badge}</span>
        <span class="mono-tag">${c.date}</span>
      </div>
      <h3 class="cred-title">${c.title}</h3>
      <div class="cred-issuer">${c.issuer}</div>
      <div class="cred-what"><strong>What this credential covers:</strong> ${c.what}</div>
      <div class="cred-modules">
        ${c.modules.map(m => `<span>${m}</span>`).join('')}
      </div>
      <div class="cred-foot">
        <button type="button" class="btn-forest-outline" data-cred="${c.id}">Full Breakdown &#8599;</button>
        ${c.pdfUrl ? `<a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-terracotta" style="padding:0.5rem 1rem; font-size:0.8rem;">View / Download PDF &#8599;</a>` : ''}
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-cred]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = CREDENTIALS_DATA.find(x => x.id === btn.dataset.cred);
      if (!c) return;
      openModal(`${c.badge} • ${c.date}`, c.title, `
        <div class="mono-tag" style="color:#059669;">${c.issuer}</div>
        <div class="cred-what">${c.what}</div>
        <div>
          <span class="mono-tag" style="display:block; margin-bottom:0.45rem;">VERIFIED MODULES / SCOPE</span>
          <div class="cred-modules">${c.modules.map(m => `<span>${m}</span>`).join('')}</div>
        </div>
        ${c.pdfUrl ? `<div><a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-terracotta">Open Official Copyright PDF &#8599;</a></div>` : ''}
      `);
    });
  });
}

// ==================== EXPERIENCE ====================
function renderExperience() {
  const wrap = document.getElementById('experience-timeline');
  wrap.innerHTML = EXPERIENCE_DATA.map(e => `
    <article class="exp-card">
      <div class="exp-head">
        <div>
          <h3 class="exp-role">${e.role}</h3>
          <div class="exp-org">${e.org}</div>
        </div>
        <span class="mono-tag badge-soft">${e.dates}</span>
      </div>
      <ul class="exp-bullets">
        ${e.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

// ==================== MODAL, NAV & FORM ====================
function openModal(eyebrow, title, html) {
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

function initNavigationAndModals() {
  // Sector filter tabs
  document.querySelectorAll('.sector-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sector-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMap(tab.dataset.sector, selectedNodeId);
    });
  });

  // Video filters
  document.querySelectorAll('.v-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.v-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderVideos(btn.dataset.vcat);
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

  // Summary CV modal
  function openCV() {
    openModal('ATS SUMMARY CV • PRINTABLE', 'Sumedh Khillare — Curriculum Vitae', `
      <div class="cv-sheet">
        <div style="text-align:center; margin-bottom:0.65rem;">
          <strong style="font-size:1.1rem;">SUMEDH KHILLARE</strong><br/>
          <span>Nagpur, Maharashtra, India &bull; sumedhvimalkhillare@gmail.com &bull; +91 9156101358</span>
        </div>
        <h4>Summary</h4>
        <p>Programme Coordinator with 3+ years across education access, PwD livelihoods, community mobilisation, MIS monitoring (Gunjan MIS, Power BI), and Government-registered innovation (Copyright L-132157/2023).</p>
        <h4>Experience</h4>
        <p><strong>Eklavya India Foundation</strong> — Senior Coordinator, ITDP (Jul 2026–Present) &amp; Volunteer (Oct 2023–Apr 2024)<br/>
        <strong>The Association of People with Disability (APD)</strong> — Program Coordinator, MH (Jul 2025–Feb 2026)<br/>
        <strong>Lokmitra Trust for Human Development</strong> — Community Mobilizer (Nov 2022–Dec 2023)</p>
        <h4>Education &amp; Credentials</h4>
        <p>MSW (BP National Institute of Social Work, Pursuing) &bull; PGP-DM (ISDM, 2024–25) &bull; B.E. Electrical (NIT Nagpur, 2020–23) &bull; Diploma Electrical (84.64% Distinction)<br/>
        Copyright Reg. L-132157/2023 &bull; Aspire Leaders Program (31 hrs) &bull; ISDM (142 hrs) &bull; Harvard ManageMentor (5 modules) &bull; MANUU Social Defence Workshop (Oct 2026)</p>
      </div>
      <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
        <button type="button" class="btn-forest" onclick="window.print()">Print / Save PDF</button>
        <a href="assets/Copyright_Certificate_L132157_2023.pdf" target="_blank" rel="noopener noreferrer" class="btn-terracotta">Copyright PDF &#8599;</a>
      </div>
    `);
  }

  document.getElementById('open-resume-btn')?.addEventListener('click', openCV);
  document.getElementById('mob-resume-btn')?.addEventListener('click', () => {
    closeMobileDrawer();
    openCV();
  });

  // Modal close
  document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Mobile drawer
  const drawer = document.getElementById('mobile-drawer');
  function closeMobileDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('mobile-close-btn')?.addEventListener('click', closeMobileDrawer);
  document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMobileDrawer));

  // Active nav highlight on scroll
  const sections = ['hero', 'atlas', 'fieldwork', 'credentials', 'journey', 'contact'];
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let cur = 'hero';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) cur = id;
    }
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === cur));
  }, { passive: true });

  // Copy buttons
  const toast = document.getElementById('copy-toast');
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        toast.textContent = `Copied: ${btn.dataset.copy}`;
        toast.classList.add('is-visible');
        setTimeout(() => toast.classList.remove('is-visible'), 2000);
      } catch {}
    });
  });

  // Contact form
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('f-name').value.trim();
    const t = document.getElementById('f-topic').value;
    const m = document.getElementById('f-msg').value.trim();
    const subj = encodeURIComponent(`[Portfolio Inquiry] ${t} — ${n}`);
    const body = encodeURIComponent(`Hi Sumedh,\n\nName/Organisation: ${n}\nArea: ${t}\n\n${m}\n`);
    window.location.href = `mailto:sumedhvimalkhillare@gmail.com?subject=${subj}&body=${body}`;
  });
}
