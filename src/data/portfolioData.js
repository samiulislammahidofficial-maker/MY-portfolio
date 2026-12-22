export const PERSONAL_INFO = {
  monogram: 'SI',
  greeting: 'Hi, I am',
  name: 'Md. Samiul Islam',
  subtitle:
    'Student | Industrial & Production Engineering (BUET) | CSWA | Event & Project Leader',
  heroPortrait: '/picture/front_page.png',
  email: 'samiulislammahid.official@gmail.com',
  phone: '+880 1799-624541',
  location: 'Dhanmondi, Dhaka, Bangladesh',
  cvUrl: '/cv.pdf', // Place your CV PDF at public/cv.pdf to enable direct download
  socials: {
    email: 'mailto:samiulislammahid.official@gmail.com',
    linkedin: 'https://www.linkedin.com/in/md-samiul-islam-cswa-464b08360',
    facebook: 'https://www.facebook.com/samiul.islam.mahid',
    instagram: 'https://www.instagram.com/samiul_mahid_2.0/',
    whatsapp: 'https://wa.me/8801799624541',
  },
};

export const EXECUTIVE_SUMMARY = {
  title: 'ENGINEER. STRATEGIST. COMMUNITY BUILDER.',
  bio: 'Dynamic Industrial & Production Engineering undergraduate at BUET and Certified SOLIDWORKS Associate (CSWA) with hands-on experience in strategic planning, project management, corporate sponsorship, and organizational leadership. Driven to build impactful community initiatives and lead multidisciplinary teams under pressure.',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Achievements', href: '#achievements' },
];

export const CORE_PILLARS = [
  {
    id: 'engineering',
    title: 'Engineering & Design',
    description:
      'Combining IPE fundamentals at BUET with CSWA-certified SOLIDWORKS and AutoCAD proficiency to solve real-world systems and product challenges.',
    icon: 'Compass',
  },
  {
    id: 'leadership',
    title: 'Project & Event Leadership',
    description:
      'Planning and executing large-scale campus activations, seminars, webinars, and national competitions while managing corporate sponsorships.',
    icon: 'Briefcase',
  },
  {
    id: 'impact',
    title: 'Journalism & Youth Impact',
    description:
      'Reporting campus and community developments for The Business Standard and leading grassroots social and youth-development initiatives.',
    icon: 'Megaphone',
  },
];

export const EDUCATION = [
  {
    id: 'buet',
    institution: 'Bangladesh University of Engineering & Technology (BUET)',
    shortName: 'BUET',
    degree: 'B.Sc. in Industrial & Production Engineering',
    period: 'Apr 2025 – Present',
    grade: 'CGPA: 3.60 / 4.00',
    logo: '/picture/logo-buet.jpg',
    logoAlt: 'BUET Official Crest',
    darkLogo: true,
    aboutTitle: 'About the Institution',
    aboutText:
      "Bangladesh University of Engineering and Technology (BUET) is Bangladesh's premier public engineering and technological university. Renowned for rigorous analytical training, pioneering research, and a legacy of national engineering leadership, BUET cultivates problem-solvers who drive industrial, technological, and economic progress.",
    myPlaceTitle: 'My Place in the Department',
    myPlaceBadge: "Department of Industrial & Production Engineering (IPE, Batch '24)",
    myPlaceText:
      "As an undergraduate student in the Department of Industrial & Production Engineering (Batch '24 | Apr 2025 – Present), my academic focus bridges engineering design, industrial systems, operations optimization, and supply chain management. Alongside classroom rigor, I actively translate engineering discipline into campus leadership—coordinating flagship activations, corporate sponsorships, and national competitions across BUET's leading student organizations.",
    highlights: [
      { label: 'Academic Standing', value: 'CGPA: 3.60 / 4.00' },
      { label: 'Technical Credential', value: 'CSWA — Certified SOLIDWORKS Associate (Dassault Systèmes)' },
      {
        label: 'Campus Leadership at BUET',
        value: 'AIPE, BUET Career Club, BUET EDC, IEOM BUET Students Chapter',
      },
    ],
    media: [
      {
        src: '/picture/logo-buet.jpg',
        caption: 'Bangladesh University of Engineering & Technology (BUET)',
        darkBg: true,
      },
      {
        src: '/picture/logo-aipe.jpg',
        caption: 'Department of Industrial & Production Engineering (AIPE, BUET)',
        darkBg: false,
      },
    ],
  },
  {
    id: 'st-joseph',
    institution: 'St. Joseph Higher Secondary School',
    shortName: 'St. Joseph',
    degree: 'Higher Secondary Certificate (Science)',
    period: 'Jan 2023 – 2024',
    grade: 'GPA: 5.00 / 5.00',
    logo: '/picture/logo-st-joseph.jpg',
    logoAlt: 'St. Joseph Higher Secondary School Official Crest',
    darkLogo: true,
    aboutTitle: 'About the Institution',
    aboutText:
      'St. Joseph Higher Secondary School is one of Dhaka’s most distinguished academic institutions, celebrated for decades of academic excellence, structured discipline, and holistic character building under its motto "Advancing in Wisdom and Virtue."',
    myPlaceTitle: 'My Academic Standing & Journey',
    myPlaceBadge: 'Higher Secondary Certificate (Science | Jan 2023 – 2024)',
    myPlaceText:
      'Completing my Higher Secondary Certificate in Science at St. Joseph built the analytical foundation, time-management discipline, and collaborative mindset that prepared me for BUET. During these years, I balanced top academic performance with grassroots community initiatives and leadership.',
    highlights: [
      { label: 'Academic Result', value: 'GPA: 5.00 / 5.00 (HSC Science)' },
      { label: 'Study Period', value: 'Jan 2023 – 2024' },
      {
        label: 'Foundational Impact',
        value: 'Built strong STEM fundamentals and launched community outreach through Dui Takar Bondhutto',
      },
    ],
    media: [
      {
        src: '/picture/logo-st-joseph.jpg',
        caption: 'St. Joseph Higher Secondary School — Advancing in Wisdom and Virtue',
        darkBg: true,
      },
    ],
  },
];

export const CERTIFICATION = {
  title: 'CSWA — Certified SOLIDWORKS Associate',
  issuer: 'Dassault Systèmes',
  badge: 'VERIFIED CREDENTIAL',
  description:
    'Demonstrated proficiency in 3D CAD parametric modeling, assemblies, and engineering drawings.',
};

export const SKILLS = {
  technical: [
    { name: 'SOLIDWORKS (CSWA)', icon: 'Box' },
    { name: 'AutoCAD', icon: 'Ruler' },
    { name: 'C++', icon: 'Code2' },
    { name: 'HTML5', icon: 'FileCode' },
    { name: 'Figma', icon: 'Figma' },
    { name: 'Canva', icon: 'Palette' },
    { name: 'MS Office', icon: 'FileSpreadsheet' },
  ],
  competencies: [
    { name: 'Project Management', icon: 'Kanban' },
    { name: 'Strategic Planning', icon: 'Target' },
    { name: 'Leadership', icon: 'Users' },
    { name: 'Corporate Sponsorship & Relations', icon: 'Handshake' },
    { name: 'Event Management', icon: 'CalendarCheck' },
    { name: 'Presentation & Public Speaking', icon: 'Mic' },
    { name: 'Communication', icon: 'MessageSquare' },
  ],
};

export const EXPERIENCE_CATEGORIES = ['All', 'Work', 'University Clubs', 'External & Social'];

export const EXPERIENCES = [
  // Work Experience
  {
    id: 'tbs',
    category: 'Work',
    role: 'Campus Delegate',
    organization: 'The Business Standard',
    period: 'Oct 2026 – Present',
    logo: '/picture/logo-tbs.jpg',
    logoAlt: 'The Business Standard Logo',
    darkLogo: true,
    bullets: [
      'Covered and reported campus events, student initiatives, and local developments from BUET and the surrounding area for national publication.',
    ],
  },
  {
    id: 'pb-academia',
    category: 'Work',
    role: 'Physics Mentor & Board Member',
    organization: 'PB Academia',
    period: 'Jan 2026 – Dec 2026',
    logo: '/picture/logo-pb-academia.jpg',
    logoAlt: 'PB Academia Logo',
    darkLogo: true,
    bullets: [
      'Mentored students in physics, strengthening analytical problem-solving and critical thinking.',
    ],
  },
  // University Clubs & Societies
  {
    id: 'aipe',
    category: 'University Clubs',
    role: 'Event Coordinator',
    organization: 'AIPE (Association of Industrial & Production Engineering, BUET)',
    period: 'Jul 2026 – Present',
    logo: '/picture/logo-aipe.jpg',
    logoAlt: 'AIPE BUET Logo',
    bullets: [
      'Coordinated flagship campus activations including ISCEA, The BizzSeminar, and La Casa De IPE.',
      'Managed corporate sponsorships with PRAN-RFL Group, Nestlé, Mbrella, and Concord Group.',
    ],
  },
  {
    id: 'bcc',
    category: 'University Clubs',
    role: 'Executive of Event Management',
    organization: 'BUET Career Club',
    period: 'Aug 2026 – Present',
    logo: '/picture/logo-bcc.jpg',
    logoAlt: 'BUET Career Club Logo',
    bullets: [
      'Coordinated campus activations across 11 seminars and 3 webinars.',
    ],
  },
  {
    id: 'edc',
    category: 'University Clubs',
    role: 'Executive Member',
    organization: 'BUET Entrepreneurship Development Club (EDC)',
    period: 'Dec 2026 – Present',
    logo: '/picture/logo-edc.jpg',
    logoAlt: 'BUET EDC Logo',
    bullets: [
      'Part of the core coordinating team for flagship events including EDC Talk and entrepreneurship seminars.',
    ],
  },
  {
    id: 'ieom',
    category: 'University Clubs',
    role: 'Associate of Sponsorship',
    organization: 'IEOM BUET Students Chapter',
    period: 'Jul 2026 – Present',
    logo: '/picture/logo-ieom.jpg',
    logoAlt: 'IEOM BUET Student Chapter Logo',
    bullets: [
      'Coordinated sponsorships and activations for academic events including "Research Spark".',
    ],
  },
  // External & Social Impact
  {
    id: 'biin',
    category: 'External & Social',
    role: 'Campus Ambassador',
    organization: 'Bangladesh ICT & Innovation Network (BIIN)',
    period: 'Jan 2026 – Present',
    logo: '/picture/logo-biin.jpg',
    logoAlt: 'BIIN Logo',
    bullets: [
      'Led the Facebook Group Project and coordinated campus activations with student clubs.',
    ],
  },
  {
    id: 'aspire',
    category: 'External & Social',
    role: 'Development Executive – Joint Convener',
    organization: 'Aspire Bangladesh',
    period: 'Dec 2026 – Present',
    logo: '/picture/logo-aspire.jpg',
    logoAlt: 'Aspire Bangladesh Logo',
    darkLogo: true,
    bullets: [
      'Assisting and running youth development operations under Team Buriganga.',
    ],
  },
  {
    id: 'dt-bondhutto',
    category: 'External & Social',
    role: 'Founder & President',
    organization: 'Dui Takar Bondhutto',
    period: 'Mar 2022 – Mar 2026',
    logo: '/picture/logo-dui-takar-bondhutto.jpg',
    logoAlt: 'Dui Takar Bondhutto Logo',
    bullets: [
      'Organized 4 food donation drives in Dhaka and multiple community outreach programs in Pabna.',
    ],
  },
];

import pranRflLogo from '../assets/sponsors/pran-rfl.png';
import nestleLogo from '../assets/sponsors/nestle.svg';
import mbrellaLogo from '../assets/sponsors/mbrella.png';
import concordLogo from '../assets/sponsors/concord.png';
import mercantileBankLogo from '../assets/sponsors/mercantile-bank.png';
import mithaiLogo from '../assets/sponsors/mithai.png';
import ashatoruLogo from '../assets/sponsors/ashatoru.webp';
import spikestoryLogo from '../assets/sponsors/spikestory.webp';
import infogramLogo from '../assets/sponsors/infogram.svg';
import udvashLogo from '../assets/sponsors/udvash.webp';

export const CORPORATE_SPONSORS = [
  { id: 'pran-rfl', name: 'PRAN-RFL Group', monogram: 'PRAN-RFL', logo: pranRflLogo },
  { id: 'nestle', name: 'Nestlé', monogram: 'NESTLÉ', logo: nestleLogo },
  { id: 'mbrella', name: 'Mbrella', monogram: 'MBRELLA', logo: mbrellaLogo },
  { id: 'concord', name: 'Concord Group', monogram: 'CONCORD', logo: concordLogo },
  { id: 'wellasia', name: 'Wellasia', monogram: 'WELLASIA', logo: '/sponsors/wellasia.png' },
  { id: 'mercantile-bank', name: 'Mercantile Bank', monogram: 'MBL', logo: mercantileBankLogo },
  { id: 'mithai', name: 'Mithai', monogram: 'MITHAI', logo: mithaiLogo },
  { id: 'ashatoru', name: 'Ashatoru', monogram: 'ASHATORU', logo: ashatoruLogo },
  { id: 'spikestory', name: 'SpikeStory', monogram: 'SPIKESTORY', logo: spikestoryLogo },
  { id: 'infogram', name: 'InfoGram', monogram: 'INFOGRAM', logo: infogramLogo },
  { id: 'udvash', name: 'Udvash', monogram: 'UDVASH', logo: udvashLogo },
];

export const GALLERY_ITEMS = [
  {
    id: 'pitch-front',
    src: '/picture/action-pitch-front.jpg',
    title: 'Competition Presentation & Q&A',
    category: 'Public Speaking',
    caption: 'Presenting strategic solutions and engaging with judges during a national case competition.',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
    objectPosition: 'object-top',
  },
  {
    id: 'candid-outdoor',
    src: '/picture/action-candid-outdoor.jpg',
    title: 'Campus & Community Moments',
    category: 'Leadership',
    caption: 'Connecting with peers and collaborators across campus and community initiatives.',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5] md:aspect-auto md:h-full',
    objectPosition: 'object-top',
  },
  {
    id: 'pitch-side',
    src: '/picture/action-pitch-side.jpg',
    title: 'Delivering Pitch & Team Coordination',
    category: 'Competition',
    caption: 'Leading the team pitch on stage during quarterfinalist rounds.',
    span: 'md:col-span-12',
    aspect: 'aspect-[16/9] md:aspect-[21/9]',
    objectPosition: 'object-[50%_20%]',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'manufactura',
    award: 'Champion',
    event: 'Manufactura 1.0',
    category: 'Engineering & Manufacturing Case',
    tier: 'gold',
  },
  {
    id: 'three-zero',
    award: '1st Runner-Up',
    event: 'Three Zero Hackathon',
    category: 'Innovation & Sustainability Hackathon',
    tier: 'silver',
  },
  {
    id: 'lean-sprint',
    award: '1st Runner-Up',
    event: 'Lean Sprint 3.0',
    category: 'Operations & Lean Management',
    tier: 'silver',
  },
  {
    id: 'hult-prize',
    award: 'Finalist',
    event: 'Hult Prize BUET',
    category: 'Social Entrepreneurship',
    tier: 'finalist',
  },
  {
    id: 'bizbattle',
    award: 'Finalist',
    event: 'BizBattle',
    category: 'National Business Case Competition',
    tier: 'finalist',
  },
];
