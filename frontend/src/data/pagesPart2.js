export const RESEARCH_TABS = [
  'Research Policy',
  'Article/Paper Publication',
  'Patents',
  'Domains',
  'Book Publication',
  'Sponsored Projects',
  'Faculty Awards',
];

export const RESEARCH_DATA = {
  head: {
    name: 'Dr G. Vijay Kumar',
    role: 'Dean & Head of Research & Development (R&D)',
    bio: 'Over 27 years of progressive teaching experience across reputed institutions — from KBN College to KL Deemed University and Amrita Sai Institute — reflects deep pedagogical commitment and subject mastery in Computer Science & Engineering. 50+ publications with 28 Scopus-indexed papers, 6 Web of Science, and 2 SCI/SCIE journals consistently publishing academic work meeting research expectations. An h-index of 8 and 199 citations in Google Scholar and 128 citations in Scopus indicate that his research is actively referenced by the academic community. Successfully organised the AICTE ATAL FDP (₹3.50 Lakhs) over six days enhancing faculty research capabilities, and established & manages the AICTE IdeaLab (₹90 Lakhs) to promote innovation and prototyping, bringing significant institutional value beyond the classroom.',
    experience: '27+ Years Teaching & Research',
    publications: '50+ Publications',
    hIndex: 'h-index: 8',
    patentsCount: '11 Patents',
    projectsCount: '02 Sponsored Projects',
    phone: '+91-9247411556',
    email: 'g.vijaykumar@amritasai.org.in',
  },
  docPages: {
    'Research Policy': {
      pill: 'Institutional Research Framework',
      heading: 'Seed Grants, Publication Incentives & Ethics Guidelines',
      lead: 'The ASIST Research Policy establishes clear support for faculty and student researchers through seed funding grants, Scopus/SCI journal incentives, IPR & patent filing assistance, consultancy revenue sharing, and ethical research conduct.',
      slotId: 'research-policy-banner',
      slotLabel: 'Research Policy & Innovation Cell Photo',
      defaultImage: '/images/dept/dept-aiml-photo.webp',
      pdfTitle: 'ASIST-Research-and-Innovation-Policy.pdf',
      pdfSubtitle: 'Upload or preview the official Research Policy & Seed Grant Document',
    },
    'Article/Paper Publication': {
      pill: 'Indexed Research Output (2024–2026)',
      heading: 'Peer-Reviewed Journal & Conference Publications',
      lead: 'Faculty across CSE, ECE, EEE, AI & ML, and Core Engineering actively publish high-impact research in SCI/SCIE, Scopus, Web of Science, and IEEE journals — including recent 2026 papers on ML-assisted channel estimation and medical image segmentation.',
      slotId: 'research-preview-articles',
      slotLabel: 'Faculty Paper Publication & Journal Showcase Photo',
      defaultImage: '/images/dept/dept-cse.webp',
      pdfTitle: 'Year-2024-26-Publications.pdf',
      pdfSubtitle: 'Upload or preview the complete Paper Publications Registry PDF',
      highlights: [
        'B. Ramarao — "ML-Assisted Channel Estimation for OFDM Systems Using Deep Learning Models" (IJERST, Vol. 22, Issue 1, April 2026, ISSN 2319-5991)',
        'Automated Kidney MRI Segmentation Using Unsupervised Learning Techniques (Vol. 12, Issue 04, 2026)',
        '50+ Total Publications including 28 Scopus, 6 Web of Science, and 2 SCI/SCIE indexed articles',
      ],
    },
    Patents: {
      pill: 'Intellectual Property & Innovation',
      heading: 'Patents Published & Granted',
      lead: 'Amrita Sai encourages applied invention, hardware prototyping, and patent prosecution across 6G communications, wearable IoT healthcare devices, AI automation, and embedded engineering systems.',
      slotId: 'research-preview-patents',
      slotLabel: 'Patent Prototyping & Hardware Lab Photo',
      defaultImage: '/images/dept/dept-ece-photo.webp',
      pdfTitle: 'Patents-Published-Website.pdf',
      pdfSubtitle: 'Upload or preview the complete Patents Published / Granted Registry PDF',
      highlights: [
        'Patent No. 202541121638 A — "AI-Enabled Spectrum Allocation System for 6G Networks" (Dr. D. Hema, Published 02-01-2026)',
        'Patent No. 202541121631 A — "Wearable Health Monitoring Device with Real-Time ECG and IoT Integration" (G. Latha, Published 02-01-2026)',
        '11+ Institutional Patents filed and published in emerging technology domains',
      ],
    },
    Domains: {
      pill: 'Interdisciplinary Research Clusters',
      heading: 'Department Research Domains & Group Leads',
      lead: 'Dedicated faculty research groups in Computer Science, Electronics & Communication, and Electrical Engineering lead focused student-faculty cohorts, funded projects, and peer-reviewed publications.',
      slotId: 'research-preview-domains',
      slotLabel: 'Department Research Labs & Domain Group Photo',
      defaultImage: '/images/dept/dept-obe-photo.webp',
      pdfTitle: 'Domains-1.pdf',
      pdfSubtitle: 'Upload or preview the complete Research Domains Directory PDF',
      domainGroups: [
        { dept: 'Computer Science and Engineering', group: 'Artificial Intelligence and Machine Learning', lead: 'Dr P. Chiranjeevi', phone: '9490794017' },
        { dept: 'Computer Science and Engineering', group: 'Ethical Hacking and Cyber Security', lead: 'Dr. M. Sreedevi', phone: '9247150014' },
        { dept: 'Computer Science and Engineering', group: 'Data Science', lead: 'Dr. G. Vijay Kumar', phone: '9247411556' },
        { dept: 'Electronics and Communications', group: 'VLSI', lead: 'Mr. B. Rama Rao', phone: '9912029333' },
        { dept: 'Electronics and Communications', group: 'Signal Processing', lead: 'Dr A. Vijayalakshmi', phone: '9490273188' },
        { dept: 'Electronics and Communications', group: 'ES & IoT', lead: 'Dr D. Dayakar', phone: '9666869564' },
        { dept: 'Electrical and Electronics', group: 'Power Electronics', lead: 'Dr. P. H. K. Prasad', phone: '8106875577' },
        { dept: 'Electrical and Electronics', group: 'Power and Energy Systems', lead: 'Dr V. Kotesh', phone: '9490331360' },
        { dept: 'Electrical and Electronics', group: 'Renewable Energy Sources', lead: 'Ch. Chinna Veeraiah', phone: '9912676555' },
      ],
    },
    'Book Publication': {
      pill: 'Scholarly Books & Chapters',
      heading: 'Faculty Authored Books & Edited Chapters',
      lead: 'Faculty members author engineering textbooks, laboratory manuals, and peer-reviewed book chapters with reputed national and international publishers to strengthen classroom reference and domain scholarship.',
      slotId: 'research-preview-books',
      slotLabel: 'Published Textbooks, Monographs & Chapters Photo',
      defaultImage: '/images/campus-hero-2.webp',
      pdfTitle: 'Book-Chapters.pdf',
      pdfSubtitle: 'Upload or preview the Book & Chapter Publications Registry PDF',
      highlights: [
        'Authored engineering textbooks aligned with JNTUK & Autonomous R-23 curricula',
        'Contributed ISBN book chapters across AI, Machine Learning, VLSI, and Power Systems',
        'Open access upload below for annual book & chapter compendium updates',
      ],
    },
    'Faculty Awards': {
      pill: 'Academic Distinctions & Honours',
      heading: 'Faculty Awards, Fellowships & Recognitions',
      lead: 'Celebrating faculty researchers honoured with Best Paper awards, NPTEL discipline star recognitions, state teaching excellence awards, and national professional society fellowships.',
      slotId: 'research-preview-awards',
      slotLabel: 'Faculty Award Ceremony & Recognition Photo',
      defaultImage: '/images/campus-hero-3.webp',
      pdfTitle: 'ASIST-Faculty-Awards-and-Honours.pdf',
      pdfSubtitle: 'Upload or preview the Faculty Awards & Honours PDF',
      highlights: [
        'Best Research Paper and Innovation Awards at IEEE & Springer conferences',
        'Faculty fellowships, MISTE/FIE recognitions, and funded FDP leadership honours',
        'Attach and preview updated award certificates directly in the PDF slot below',
      ],
    },
  },
  sponsoredProjects: [
    {
      slNo: '01',
      fileNumber: '1717576445/AICTE/ATAL/2023-24',
      title: 'Building Applications of Data Analytics using Cloud',
      agency: 'AICTE ATAL FDP',
      amount: '₹3,50,000/-',
      sanctionDate: '2024 – 2025',
    },
    {
      slNo: '02',
      fileNumber: 'IDEA2024000265',
      title: 'AICTE IDEA LAB Scheme 2024-25',
      agency: 'AICTE',
      amount: '₹90,00,000/-',
      sanctionDate: '2025 – 2026',
    },
  ],
};

export const FACILITIES_TABS = [
  'Overview',
  'Library',
  'Hostels',
  'Transport',
  'Sports & Gym',
  'Wi-Fi / Internet',
  'Cafeteria',
];

export const FACILITIES_DATA = {
  overview: {
    heading: 'Infrastructure Overview',
    subheading: 'Built for Learning. Designed for Experience.',
    description:
      'Spanning a 10.39-acre green campus within the CRDA limits of Andhra Pradesh, Amrita Sai provides modern academic blocks, digital libraries, smart classrooms, research laboratories, residential hostels, dedicated transport fleets, sports grounds, high-speed campus Wi-Fi, and a hygienic student cafeteria.',
  },
  library: {
    heading: 'Central Library',
    subheading: 'Supporting learning, research, and reference',
    intro:
      'The Central Library at Amrita Sai Institute of Science and Technology functions as a core academic facility that supports teaching, learning, and research across programmes. It is designed to accommodate individual study, reference work, and structured access to print and digital resources, ensuring an organised academic environment.',
    infrastructureRows: [
      { label: 'Library Type', value: 'Central and Digital' },
      { label: 'Total Library Space', value: '430 Sqm (45 × 24)' },
      { label: 'Seating Capacity', value: '200' },
      { label: 'Working Hours', value: '9:00 AM to 6:30 PM' },
      { label: 'Reference Section', value: '1200 Sqft' },
      { label: 'Reprography Facility', value: 'Available' },
      { label: 'Internet Browsing Facility', value: 'Available' },
      { label: 'Audio-Visual Learning Section', value: 'Available' },
    ],
    infrastructureNote:
      'The library layout is structured to support academic focus across engineering and management programmes.',
    resourceRows: [
      { label: 'Total Book Titles', value: '5025' },
      { label: 'Total Book Volumes', value: '35733' },
      { label: 'E-Resources / E-Books', value: '3100+' },
      { label: 'Print Books (Reference)', value: '3400' },
      { label: 'National Journals', value: '42' },
      { label: 'Journals & Magazines', value: '18' },
      { label: 'DELNET E-Journals', value: '3100' },
      { label: 'NPTEL Video Lectures', value: '1048' },
    ],
    resourceNote:
      'Resource counts reflect print and digital holdings available to students and faculty.',
    digitalCards: [
      {
        title: 'Digital Systems',
        detail: '20 dedicated computer terminals with high-speed internet and e-resource access.',
      },
      {
        title: 'System Configuration',
        detail: 'Intel Core i5 workstations equipped for digital journals, NPTEL, and research access.',
      },
      {
        title: 'E-Resource Access',
        detail: 'Seamless access to IEEE, DELNET, NPTEL, and National Digital Library repositories.',
      },
      {
        title: 'Automation Software',
        detail: 'Fully automated issue, return, cataloguing, and OPAC search operations.',
      },
    ],
    digitalNote:
      'Library operations including issue, return, cataloguing, and user search are fully automated.',
    layoutBullets: [
      'Book circulation and reference',
      'Digital library and e-learning resource centre',
      'Reading halls and quiet study zones',
      'Reprography and printing facilities',
      'E-learning and browsing terminals',
      'Departmental access and automated cataloguing system',
    ],
    supportInitiatives: [
      'The library actively supports seminar work and project literature searches',
      'Guides students and researchers on IEEE, DELNET, and NPTEL resources',
      'Organises periodic user orientation and e-library training programmes',
      'Monitors print usage, journal utilization, and annual accession planning',
      'Dedicated reference shelf for GATE and competitive examination preparation',
    ],
  },
  hostels: {
    heading: 'Student Hostels',
    subheading: 'Residential facilities supporting safety, discipline, and academic continuity',
    intro:
      'Amrita Sai Institute of Science and Technology offers on-campus and supervised hostels for boys and girls within a calm campus environment. The hostels are structured to support safety, comfort, academic discipline, and balanced daily routines, fostering healthy student living alongside campus learning.',
    environmentText:
      'Hostel residential blocks combine furnished living rooms, clean dining halls, dedicated reading spaces, and round-the-clock warden supervision to create a supportive academic ecosystem on campus.',
    amenities: [
      { title: 'Furnished Rooms', detail: '3-bedded and 4-bedded well-ventilated rooms with individual study desks.' },
      { title: 'Hygienic Dining', detail: 'Nutritious vegetarian and non-vegetarian meals prepared in an audited mess.' },
      { title: 'Internet Access', detail: 'High-speed Wi-Fi connectivity across residential blocks for academic work.' },
      { title: '24×7 Security', detail: 'Gated entry logging, CCTV monitoring, and trained residential wardens.' },
      { title: 'RO Drinking Water', detail: 'Purified chilled and normal drinking water dispensers on every floor.' },
      { title: 'Solar Hot Water & Backup', detail: 'Uninterrupted power backup with solar-heated water supply.' },
      { title: 'Reading & Study Zones', detail: 'Dedicated quiet study hours and common reading spaces.' },
      { title: 'Medical Support', detail: 'On-call medical assistance and quick transport access to nearby hospitals.' },
      { title: 'Indoor Recreation', detail: 'Common TV hall and indoor recreation facilities for relaxation.' },
      { title: 'Laundry Support', detail: 'Regular laundry and housekeeping support for students.' },
      { title: 'Generator Power Backup', detail: 'Dedicated DG backup supporting lighting, fans, and study equipment.' },
      { title: 'Lift & Safety Access', detail: 'Convenient floor access with maintained lifts and fire-safety equipment.' },
    ],
    timingsRules: [
      'Entry and movement are monitored and regulated by hostel wardens for student safety.',
      'Designated evening study hours maintain a calm academic atmosphere across blocks.',
      'Formal prior permission is required for weekend outings and leave approvals.',
    ],
    admissionProcess: [
      'Students confirm hostel allotment at the time of college admission or semester registration.',
      'Room configuration (3-bedded, 4-bedded, attached washroom, or AC) is allotted as per availability.',
      'Hostel confirmation is finalised upon advance fee payment and parent guardian undertaking.',
    ],
    feeRows: [
      { room: '3 Bedded Room', fee: '₹75,000' },
      { room: '4 Bedded Room', fee: '₹65,000' },
      { room: '3 Bedded Room (Attached Washroom)', fee: '₹85,000' },
      { room: '4 Bedded AC Room (Attached Washroom)', fee: '₹95,000' },
    ],
    polytechnicFeeRows: [
      { room: 'General Hostel', fee: '₹50,000' },
      { room: '2 Bedded Room', fee: '₹60,000' },
    ],
    adminCards: [
      {
        title: 'Girls Hostel',
        address: 'Amrita Sai Nagar, Paritala, Vijayawada – 521180',
        phone: '+91-9490797539',
        email: 'info@amritasai.org.in',
      },
      {
        title: 'Boys Hostel',
        address: 'Amrita Sai Nagar, Paritala, Vijayawada – 521180',
        phone: '+91-8678277777',
        email: 'info@amritasai.org.in',
      },
    ],
    committeeRoles: [
      'Chairman',
      'Convenor',
      'Chief Warden',
      'Wardens & Supervisors',
      'Student Representatives',
    ],
  },
  transport: {
    heading: 'Transport Facilities',
    subheading: 'Supporting safe and reliable daily commute',
    intro:
      'Amrita Sai Institute of Science and Technology provides organised transport facilities to support students commuting from surrounding regions. The transport system is structured to ensure safety, punctuality, and accessibility, enabling students to reach campus without disruption to academic schedules. Routes are planned based on demand and reviewed periodically to align with student requirements.',
    serviceHighlights: [
      'Fixed pick-up and drop schedules aligned with academic timings',
      'Designated routes covering Vijayawada, Guntur, Ibrahimpatnam, and nearby towns',
      'Trained drivers and regulated operational procedures',
      'Periodic vehicle maintenance and safety checks',
    ],
    feeCards: [
      {
        title: 'Transport Fee',
        detail: 'Calculated route-wise as per institutional norms and boarding point.',
      },
      {
        title: 'Annual Hike',
        detail: 'Standard 5% annual revision applicable as per operational policy.',
      },
      {
        title: 'Payment Mode',
        detail: 'Collected annually along with academic fee registration.',
      },
    ],
    adminRows: [
      { slNo: '01', name: 'Transport In-Charge', role: 'Fleet Operations & Route Scheduling', phone: '9490797539' },
      { slNo: '02', name: 'Campus Transport Desk', role: 'Bus Passes & Route Support', phone: '8678277777' },
    ],
  },
  sports: {
    heading: 'Sports & Gym',
    subheading: 'Physical development as part of campus life',
    intro:
      'Sports and fitness activities at Amrita Sai Institute of Science and Technology are integrated into campus life to support physical health, discipline, and co-curricular engagement beyond academics. The institute provides dedicated facilities for sports and fitness that encourage regular participation, teamwork, and individual well-being while maintaining academic focus.',
    outdoorSports: [
      'Cricket ground, football field, and athletics track',
      'Volleyball, basketball, throwball, and kabaddi courts',
      'Annual inter-departmental and inter-collegiate tournaments',
    ],
    indoorSports: [
      'Table tennis, chess, carrom, and indoor recreation spaces',
      'Dedicated practice schedules overseen by Physical Directors',
      'Preparation and selection support for university-level competitions',
    ],
    gymCards: [
      {
        title: 'Strength & Conditioning Equipment',
        detail: 'Equipped multi-station gym, free weights, benches, and cardio units.',
      },
      {
        title: 'Supervised Training Hours',
        detail: 'Guided workout schedules aligned with college morning and evening hours.',
      },
      {
        title: 'Structured Access Norms',
        detail: 'Separate allotted timings and slots for students to promote fitness safely.',
      },
    ],
    eventsBullets: [
      'Annual sports meets and inter-branch competitions',
      'Inter-collegiate athletic and tournament participation',
      'Opportunities to represent the institute at university-level events',
      'Physical fitness fostering teamwork, endurance, and personal discipline',
    ],
  },
  wifi: {
    heading: 'Wi-Fi & Internet',
    subheading: 'Digital access supporting academic work',
    intro:
      'Amrita Sai Institute of Science and Technology provides structured internet connectivity across the campus to support academic delivery, learning resources, and institutional operations. Internet access is treated as an academic utility, enabling students and faculty to engage with digital content, coursework, research material, and institutional platforms without interruption.',
    connectivityCards: [
      {
        title: 'Academic Blocks & Hostels',
        detail: 'High-speed Wi-Fi coverage spanning classrooms, seminar halls, library, and hostels.',
      },
      {
        title: 'Networked Computer Labs',
        detail: 'Managed wired LAN connectivity supporting coding labs, R&D clusters, and exams.',
      },
      {
        title: 'Controlled Academic Access',
        detail: 'Firewall-protected network aligned with institutional security and usage policies.',
      },
    ],
    bandwidthStats: [
      { value: '1000 Mbps', label: 'Internet Bandwidth' },
      { value: 'Full Campus', label: 'Academic Buildings, Library, Hostels & Common Areas' },
      { value: 'LAN + Wi-Fi', label: 'High-Speed Systems in All Laboratories & Offices' },
    ],
    academicUseCards: [
      {
        title: 'E-Journals & Learning Portals',
        detail: 'Uninterrupted access to IEEE, DELNET, NPTEL, and institutional LMS platforms.',
      },
      {
        title: 'Digital Tools & Lab Work',
        detail: 'Supports cloud labs, AI/ML datasets, Git workflows, and project collaboration.',
      },
      {
        title: 'Online Assessments & Research',
        detail: 'Reliable bandwidth for online exams, webinars, and technical certifications.',
      },
    ],
  },
  cafeteria: {
    heading: 'CAFETERIA',
    subheading: 'Hygienic Dining & Student Refreshment Center',
    intro:
      'The spacious on-campus cafeteria serves freshly prepared meals, tiffin items, healthy snacks, and beverages in a clean, student-friendly environment for students, faculty, and campus visitors.',
  },
};

export const ACCREDITATION_TABS = ['NAAC', 'NBA', 'NIRF'];

export const ACCREDITATION_DATA = {
  naacDocs: [
    'NAAC Self Study Report (SSR)',
    'DVV Clarification — Criterion I (Curricular Aspects)',
    'DVV Clarification — Criterion II (Teaching-Learning & Evaluation)',
    'DVV Clarification — Criterion III (Research, Innovations & Extension)',
    'DVV Clarification — Criterion IV (Infrastructure & Learning Resources)',
    'DVV Clarification — Criterion V (Student Support & Progression)',
    'DVV Clarification — Criterion VI (Governance, Leadership & Management)',
    'DVV Clarification — Criterion VII (Institutional Values & Best Practices)',
  ],
  aqarYears: [
    'AQAR Report 2021–2022',
    'AQAR Report 2020–2021',
    'AQAR Report 2019–2020',
    'AQAR Report 2018–2019',
    'AQAR Report 2017–2018',
    'AQAR Report 2016–2017',
  ],
  directPdfs: [
    'NAAC Accreditation Certificate.pdf',
    'RTI Statutory Declaration.pdf',
    'Institutional Best Practices.pdf',
    'Institutional Distinctiveness.pdf',
    'NBA Tier-1 Accreditation (CSE, ECE, EEE).pdf',
    'NIRF Institutional Ranking Submission.pdf',
  ],
};

export const CAMPUS_LIFE_TABS = [
  'Student Activities',
  'Project Expo',
  'Clubs & Societies',
  'NCC / NSS',
  'Sports & Events',
];

export const CAMPUS_LIFE_DATA = {
  studentReports: [
    { title: 'Annual Student Activities Report (2025–26).pdf', meta: 'PDF Document' },
    { title: 'Technical Symposium & Workshop Outcomes.pdf', meta: 'PDF Document' },
    { title: 'Cultural & Arts Participation Summary.pdf', meta: 'PDF Document' },
    { title: 'Student Council & Leadership Initiatives.pdf', meta: 'PDF Document' },
    { title: 'Extension & Community Outreach Log.pdf', meta: 'PDF Document' },
    { title: 'Student Demographics & Enrollment Data.xlsx', meta: 'Excel Spreadsheet (.xlsx)' },
  ],
  nssYears: ['2025–26', '2024–25', '2023–24', '2022–23', '2021–22', '2020–21', '2019–20', '2018–19'],
};

export const CELLS_TABS = [
  'IQAC',
  'ICC Cell',
  'SC/ST Cell',
  'Grievance Committee',
  'Anti-Ragging Cell',
  'Mandatory Disclosure',
  'IIC',
  'Entrepreneurship And Start-up support',
];

export const CELLS_DATA = {
  iqacYears: ['2025–26', '2024–25', '2023–24', '2022–23', '2021–22', '2020–21'],
  committeeYears: ['2025–26', '2024–25', '2023–24', '2022–23', '2021–22', '2020–21', '2019–20'],
  antiRaggingHelplines: [
    { label: 'UGC National Anti-Ragging Helpline', value: '1800-180-5522' },
    { label: 'ASIST Campus Anti-Ragging Helpline', value: '1800-1212-369' },
    { label: 'Internal Complaint Committee (ICC)', value: '+91-9247150014' },
  ],
  mandatoryDisclosureDocs: [
    'AICTE Extension of Approval (EOA) Letters.pdf',
    'JNTUK Permanent Affiliation Certificate.pdf',
    'NAAC & NBA Tier-1 (CSE, ECE, EEE) Certificates.pdf',
    'ISO Quality Management & UGC 2(f)/12(B) Records.pdf',
    'Institutional ITR & Audited Financial Statements.pdf',
    'AISHE Institutional Data Certificate.pdf',
  ],
};

export const CONTACT_TABS = ['Contact Us'];
