export const TOP_UTILITY_LINKS = [
  { label: 'NAAC', href: '#naac', description: 'NAAC Accreditation & Self-Study Reports' },
  { label: 'NIRF', href: '#nirf', description: 'National Institutional Ranking Framework Data' },
  { label: 'Fee Structure', href: '#fee-structure', description: 'B.Tech, M.Tech, MBA & Diploma Fee Details' },
  { label: 'ERP', href: '#erp', description: 'Student & Faculty Campus ERP Portal' },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', hasHomeIcon: true, iconOnly: true },
  {
    id: 'about',
    label: 'About Us',
    subItems: [
      { label: 'Vision & Mission' },
      { label: 'Leadership' },
      { label: 'Campus', hasChevron: true, children: ['Layout'] },
      { label: 'Organization Chart' },
      { label: "Principal's Message" },
      { label: 'Strategic Plan' },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    subItems: [
      {
        label: 'CSE Department',
        children: [
          'CSE – IOT & Cyber Security',
          'CSE – AI & ML',
          'CSE – Big Data Analytics',
          'CSE – Data Science',
        ],
      },
      { label: 'Artificial Intelligence & Machine Learning' },
      { label: 'Artificial Intelligence & Data Science' },
      { label: 'Quantum Computing' },
      { label: 'ECE Department' },
      { label: 'EEE Department' },
      { label: 'Civil Department' },
      { label: 'Mechanical Department' },
      { label: 'Management' },
      { label: 'MCA' },
      { label: 'Outcome-Based Education' },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    subItems: [
      { label: 'Admission Process' },
      { label: 'Eligibility Criteria' },
      { label: 'Important Dates' },
      { label: 'Fee Structure' },
      { label: 'Scholarship' },
      { label: 'FAQs' },
    ],
  },
  {
    id: 'examinations',
    label: 'Examinations',
    subItems: [
      {
        label: 'Autonomous Section',
        children: ['COE', 'Academic Calendar', 'Examination Rules'],
      },
    ],
  },
  {
    id: 'placements',
    label: 'Placements',
    subItems: [
      { label: 'Training & Placement Cell' },
      { label: 'Internship / Placements' },
      { label: 'Recruiters / Industry Tie-Ups' },
      { label: 'Skill Development Initiatives' },
    ],
  },
  {
    id: 'research',
    label: 'R&D',
    subItems: [
      { label: 'Research Policy' },
      { label: 'Article/Paper Publication' },
      { label: 'Patents' },
      { label: 'Domains' },
      { label: 'Book Publication' },
      { label: 'Sponsored Projects' },
      { label: 'Faculty Awards' },
    ],
  },
  {
    id: 'facilities',
    label: 'Facilities',
    subItems: [
      { label: 'Library' },
      { label: 'Hostels' },
      { label: 'Transport' },
      { label: 'Sports & Gym' },
      { label: 'Wi-Fi / Internet' },
      { label: 'Cafeteria' },
    ],
  },
  {
    id: 'accreditation',
    label: 'Accreditation',
    subItems: [
      { label: 'NAAC', hasChevron: true, children: ['NAAC SSR', 'DVV', 'AQAR Reports'] },
      { label: 'NBA' },
      { label: 'NIRF' },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    alignRight: true,
    subItems: [
      { label: 'Student Activities' },
      { label: 'Project Expo' },
      { label: 'Clubs & Societies' },
      { label: 'NCC / NSS' },
      { label: 'Sports & Events' },
    ],
  },
  {
    id: 'cells',
    label: 'Cells',
    alignRight: true,
    subItems: [
      { label: 'IQAC' },
      { label: 'ICC Cell' },
      { label: 'SC/ST Cell' },
      { label: 'Grievance Committee' },
      { label: 'Anti-Ragging Cell' },
      { label: 'Mandatory Disclosure' },
      { label: 'IIC' },
      { label: 'Entrepreneurship And Start-up support' },
    ],
  },
  {
    id: 'contact',
    label: 'Contact Us',
    alignRight: true,
  },
];

export const HERO_SLIDES = [
  {
    id: 0,
    eyebrow: 'WELCOME TO AMRITA SAI',
    titleLine1: 'Find your future',
    titleLine2: 'at Amrita Sai.',
    subtitle:
      'Explore engineering and technology programs, and get to know campus life in Paritala.',
    ctaLabel: 'Explore Programs',
    ctaTarget: 'academics',
    image: '/images/campus-hero-1.jpg',
    imagePosition: 'center 42%',
    badge: 'Amrita Sai campus, Paritala',
  },
  {
    id: 1,
    eyebrow: 'PARITALA CAMPUS',
    titleLine1: 'Modern spaces',
    titleLine2: 'for learning.',
    subtitle:
      'NAAC-accredited B.Tech, M.Tech, MBA, and MCA programs set in a green campus environment.',
    ctaLabel: 'Explore Admissions',
    ctaTarget: 'admissions',
    image: '/images/campus-hero-2.jpg',
    imagePosition: 'center center',
    badge: 'Academic Block & Gardens',
  },
  {
    id: 2,
    eyebrow: 'STUDENT ACHIEVEMENT',
    titleLine1: 'Celebrating talent',
    titleLine2: 'and innovation.',
    subtitle:
      'National hackathons, cyber fests, and academic recognition empowering every student.',
    ctaLabel: 'View Campus Life',
    ctaTarget: 'campus-life',
    image: '/images/campus-hero-3.jpg',
    imagePosition: 'center 22%',
    badge: 'ASIST Autonomous Events',
  },
  {
    id: 3,
    eyebrow: 'GRADUATION & CONVOCATION',
    titleLine1: 'Honoring excellence',
    titleLine2: 'and achievements.',
    subtitle:
      'Recognizing top scholars and graduates ready to lead in engineering, research, and management.',
    ctaLabel: 'Explore Placements',
    ctaTarget: 'placements',
    image: '/images/campus-hero-4.jpg',
    imagePosition: 'center 20%',
    badge: 'Annual Convocation Ceremony',
  },
  {
    id: 4,
    eyebrow: 'HANDS-ON LABORATORIES',
    titleLine1: 'Practical learning',
    titleLine2: 'with expert faculty.',
    subtitle:
      'Dedicated science and engineering laboratories fostering analytical thinking and technical skill.',
    ctaLabel: 'Explore Facilities',
    ctaTarget: 'facilities',
    image: '/images/campus-hero-5.jpg',
    imagePosition: 'center 25%',
    badge: 'Applied Science & Tech Labs',
  },
];

export const SPOTLIGHT_ITEMS = [
  {
    id: 'cyber-resilience-symposium',
    title: 'Digital Security & Cyber Resilience: Are We Future-Ready?',
    description:
      'Keynote lecture and panel discussion on privacy engineering, cloud security, and quantum-safe cryptography across modern enterprise infrastructure. Hosted by the Department of Computer Science & Engineering.',
    meta: 'Monday, 14 December, 10:30am',
    image: '/images/spotlight-1.jpg',
    imageAlt: 'Illuminated cybersecurity microprocessor and circuit pathways',
  },
  {
    id: 'innovate-amrita-expo',
    title: 'Innovate Amrita: Student Project & Prototype Expo',
    description:
      'Annual showcase of working software systems, AI assistants, and hardware prototypes built by undergraduate teams across all engineering branches at Amrita Sai Institute of Science and Technology.',
    meta: 'Thursday, 17 December, 2:00pm',
    image: '/images/spotlight-2.jpg',
    imageAlt: 'Innovate Amrita Student Project Expo minimal poster artwork',
  },
  {
    id: 'gen-ai-workshop',
    title: 'Hands-On Workshop on Generative AI & Applied Machine Learning',
    description:
      'Three-day intensive lab workshop covering transformer architectures, retrieval-augmented generation, and model deployment pipelines led by faculty researchers and visiting AI engineers.',
    meta: 'Saturday, 19 December, 9:30am',
    image: '/images/spotlight-3.jpg',
    imageAlt: 'Engineering students collaborating in the AI and Data Science lab',
  },
  {
    id: 'placement-conclave',
    title: 'Campus Placement Drive & Industry Readiness Conclave',
    description:
      'Interactive corporate connect bringing HR leaders and technical recruiters to Paritala for pre-placement talks, mock technical interviews, and full-time engineering hiring drives.',
    meta: 'Tuesday, 22 December, 11:00am',
    image: '/images/spotlight-4.jpg',
    imageAlt: 'Placement seminar and speaker presentation in university auditorium',
  },
  {
    id: 'vlsi-robotics-challenge',
    title: 'VLSI, Embedded Systems & Autonomous Robotics Challenge',
    description:
      'Departmental design sprint inviting ECE, EEE, and Mechanical teams to build sensor-driven microcontrollers, FPGA prototypes, and autonomous line-following rovers.',
    meta: 'Monday, 28 December, 10:00am',
    image: '/images/spotlight-5.jpg',
    imageAlt: 'Electronics workbench with oscilloscope and robotics prototype',
  },
  {
    id: 'sankalp-cultural-fest',
    title: 'Sankalp 2026: Annual Techno-Cultural Festival at Paritala',
    description:
      'Two-day campus celebration uniting coding marathons, paper presentations, music, dance, and student club showcases across the green lawns of Amrita Sai.',
    meta: 'Friday, 8 January, 4:30pm',
    image: '/images/spotlight-6.jpg',
    imageAlt: 'Outdoor university cultural and technical festival stage at dusk',
  },
];

export const SEARCHABLE_PAGES = [
  { title: 'B.Tech Engineering Programs', category: 'Academics', target: 'academics' },
  { title: 'Admissions & How to Apply', category: 'Admissions', target: 'admissions' },
  { title: 'Examinations & Results', category: 'Examinations', target: 'examinations' },
  { title: 'NAAC Accreditation Details', category: 'Accreditation', target: 'naac' },
  { title: 'NIRF Ranking Reports', category: 'Accreditation', target: 'nirf' },
  { title: 'Fee Structure 2026-27', category: 'Admissions', target: 'fee-structure' },
  { title: 'Campus ERP Portal', category: 'Student Services', target: 'erp' },
  { title: 'Placements & Recruiters', category: 'Placements', target: 'placements' },
  { title: 'R&D and Innovation', category: 'R&D', target: 'research' },
  { title: 'Facilities & Transport', category: 'Facilities', target: 'facilities' },
  { title: 'Campus Life, Hostels & Clubs', category: 'Campus Life', target: 'campus-life' },
  { title: 'Statutory Cells', category: 'Cells', target: 'cells' },
  { title: 'Contact Us', category: 'Contact', target: 'contact' },
  { title: 'Campus Live Location & Google Map', category: 'Location', target: 'location-map' },
];

export const PAGE_TITLES = {
  about: 'About Us',
  academics: 'Academics',
  admissions: 'Admissions',
  examinations: 'Examinations',
  placements: 'Placements',
  research: 'R&D',
  facilities: 'Facilities',
  accreditation: 'Accreditation',
  'campus-life': 'Campus Life',
  cells: 'Cells',
  contact: 'Contact Us',
  'campus-tour': 'Campus Tour',
  apply: 'Apply Now',
  naac: 'NAAC',
  nirf: 'NIRF',
  'fee-structure': 'Fee Structure',
  erp: 'Campus ERP',
  'location-map': 'Live Campus Location — Paritala, Andhra Pradesh',
};
