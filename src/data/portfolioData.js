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
    slug: 'tbs',
    category: 'Work',
    role: 'Campus Delegate',
    organization: 'The Business Standard',
    period: 'Oct 2026 – Present',
    logo: '/picture/logo-tbs.jpg',
    logoAlt: 'The Business Standard Logo',
    darkLogo: true,
    about:
      'The Business Standard (TBS) is one of Bangladesh’s leading English-language daily newspapers and digital newsrooms, covering business, economy, technology, education, and national developments.',
    bullets: [
      'Covered and reported campus events, student initiatives, and local developments from BUET and the surrounding area for national publication.',
    ],
    events: [
      {
        id: 'tbs-campus-reporting',
        title: 'BUET Campus & Student Innovation Coverage',
        date: 'Oct 2026 – Present',
        venue: 'BUET & Dhaka',
        summary:
          'Field reporting and feature coverage of flagship BUET student competitions, seminars, and community developments for national readership.',
        images: ['/picture/events/tbs/campus-reporting.jpg'],
      },
    ],
  },
  {
    id: 'pb-academia',
    slug: 'pb-academia',
    category: 'Work',
    role: 'Physics Mentor & Board Member',
    organization: 'PB Academia',
    period: 'Jan 2026 – Dec 2026',
    logo: '/picture/logo-pb-academia.jpg',
    logoAlt: 'PB Academia Logo',
    darkLogo: true,
    about:
      'PB Academia is a student-focused academic mentoring platform dedicated to strengthening STEM fundamentals, analytical problem-solving, and university admission readiness.',
    bullets: [
      'Mentored students in physics, strengthening analytical problem-solving and critical thinking.',
    ],
    events: [
      {
        id: 'pb-physics-mentorship',
        title: 'Physics Mentorship & Problem-Solving Cohorts',
        date: 'Jan – Dec 2026',
        venue: 'PB Academia',
        summary:
          'Guided HSC and university-admission students through mechanics, electromagnetism, and analytical exam strategies.',
        images: ['/picture/events/pb-academia/mentorship.jpg'],
      },
    ],
  },
  // University Clubs & Societies
  {
    id: 'aipe',
    slug: 'aipe',
    category: 'University Clubs',
    role: 'Event Coordinator',
    organization: 'AIPE (Association of Industrial & Production Engineering, BUET)',
    period: 'Jul 2026 – Present',
    logo: '/picture/logo-aipe.jpg',
    logoAlt: 'AIPE BUET Logo',
    about:
      'The Association of Industrial & Production Engineering (AIPE) is the official departmental society of IPE, BUET — uniting students, alumni, and industry leaders through national competitions, seminars, and corporate collaborations.',
    bullets: [
      'Coordinated flagship campus activations including ISCEA, The BizzSeminar, and La Casa De IPE.',
      'Managed corporate sponsorships with PRAN-RFL Group, Nestlé, Mbrella, and Concord Group.',
    ],
    events: [
      {
        id: 'ipe-fiesta-2026',
        title: 'IPE Fiesta 2026',
        date: 'Jan 14–26, 2026',
        venue: 'BUET Campus (Title Sponsor: BSRM)',
        summary:
          'Multi-day inter-university flagship festival featuring Lean Sprint 3.0, CAD Crosshairs 3.0, Innovatia 2.0, Excelsior 1.0, Corporate Connect, and Cultural Night.',
        images: [
          '/picture/events/aipe/ipe-fiesta-2026.jpg',
          '/picture/gallery/photo-37.webp',
          '/picture/gallery/photo-46.webp',
        ],
      },
      {
        id: 'bizzseminar-2026',
        title: 'The BizzSeminar & Case Competition',
        date: 'Jul 2026',
        venue: 'BUET Auditorium & IPE Seminar Room',
        summary:
          'Flagship business seminar paired with a two-round business case competition bridging engineering students with corporate strategy.',
        images: [
          '/picture/gallery/photo-54.webp',
          '/picture/gallery/photo-58.webp',
        ],
      },
      {
        id: 'la-casa-de-ipe',
        title: 'La Casa De IPE',
        date: 'Jul–Aug 2026',
        venue: 'Dept. of IPE, BUET',
        summary:
          'Signature themed departmental reception and interactive campus activation celebrating departmental culture and community.',
        images: [
          '/picture/gallery/photo-55.webp',
          '/picture/gallery/photo-52.webp',
          '/picture/gallery/photo-60.webp',
          '/picture/gallery/photo-62.webp',
        ],
      },
      {
        id: 'iscea-corporate-activations',
        title: 'ISCEA & Corporate Sponsorship Activations',
        date: '2026',
        venue: 'BUET',
        summary:
          'Supply chain sessions and corporate collaborations managed with PRAN-RFL Group, Nestlé, Mbrella, and Concord Group.',
        images: [
          '/picture/gallery/photo-49.webp',
          '/picture/gallery/photo-57.webp',
          '/picture/gallery/photo-61.webp',
        ],
      },
    ],
  },
  {
    id: 'bcc',
    slug: 'bcc',
    category: 'University Clubs',
    role: 'Executive of Event Management',
    organization: 'BUET Career Club',
    period: 'Aug 2026 – Present',
    logo: '/picture/logo-bcc.jpg',
    logoAlt: 'BUET Career Club Logo',
    about:
      'BUET Career Club is BUET’s premier career-readiness and corporate-engagement organization, empowering undergraduates through seminars, webinars, and flagship national competitions.',
    bullets: [
      'Coordinated campus activations across 11 seminars and 3 webinars.',
    ],
    events: [
      {
        id: 'bcc-seminars',
        title: 'On-Campus Career Seminar Series (11 Seminars)',
        date: '2026',
        venue: 'BUET Campus',
        summary:
          'Interactive sessions on corporate readiness, CV/interview mastery, and industry leadership for BUET undergraduates.',
        images: [
          '/picture/gallery/photo-47.webp',
          '/picture/gallery/photo-51.webp',
          '/picture/gallery/photo-63.webp',
        ],
      },
      {
        id: 'bcc-webinars',
        title: 'Virtual Career Webinars (3 Webinars)',
        date: '2026',
        venue: 'Online',
        summary:
          'Live interactive panels bridging BUET students directly with corporate mentors and global alumni.',
        images: ['/picture/gallery/photo-64.webp'],
      },
      {
        id: 'bcc-hult-prize',
        title: 'Hult Prize at BUET & Flagship Activations',
        date: '2026',
        venue: 'BUET',
        summary:
          'Campus-wide social entrepreneurship and career development showcases uniting student innovators.',
        images: [
          '/picture/gallery/photo-31.webp',
          '/picture/gallery/photo-29.webp',
          '/picture/gallery/photo-33.webp',
          '/picture/gallery/photo-27.webp',
        ],
      },
    ],
  },
  {
    id: 'edc',
    slug: 'edc',
    category: 'University Clubs',
    role: 'Executive Member',
    organization: 'BUET Entrepreneurship Development Club (EDC)',
    period: 'Dec 2026 – Present',
    logo: '/picture/logo-edc.jpg',
    logoAlt: 'BUET EDC Logo',
    about:
      'BUET Entrepreneurship Development Club (BUET EDC) fosters startup culture, business acumen, and venture creation across BUET’s 330+ active club members and 1,000+ alumni and founder network.',
    bullets: [
      'Part of the core coordinating team for flagship events including EDC Talk and entrepreneurship seminars.',
    ],
    events: [
      {
        id: 'edc-talk',
        title: 'EDC Talk & Founder Seminars',
        date: '2026',
        venue: 'BUET',
        summary:
          'Speaker sessions connecting BUET’s 330+ active club members and 1,000+ network directly with startup founders and business leaders.',
        images: [
          '/picture/gallery/photo-44.webp',
          '/picture/gallery/photo-65.webp',
          '/picture/gallery/photo-66.webp',
        ],
      },
      {
        id: 'innovista-2026',
        title: 'Innovista 2026',
        date: 'Jan 2026',
        venue: 'BUET',
        summary:
          'Inter-university innovation and ideation challenge fostering scalable, impact-driven ventures.',
        images: ['/picture/gallery/photo-05.webp', '/picture/gallery/photo-07.webp'],
      },
      {
        id: 'pioneros',
        title: 'Pioneros',
        date: 'Flagship Series',
        venue: 'BUET',
        summary:
          'BUET EDC’s signature inter-university industry-based business case competition.',
        images: ['/picture/events/edc/pioneros.jpg'],
      },
    ],
  },
  {
    id: 'ieom',
    slug: 'ieom',
    category: 'University Clubs',
    role: 'Associate of Sponsorship',
    organization: 'IEOM BUET Students Chapter',
    period: 'Jul 2026 – Present',
    logo: '/picture/logo-ieom.jpg',
    logoAlt: 'IEOM BUET Student Chapter Logo',
    about:
      'The Industrial Engineering and Operations Management (IEOM) BUET Students Chapter advances engineering research, operations excellence, and technical skill-building.',
    bullets: [
      'Coordinated sponsorships and activations for academic events including "Research Spark".',
    ],
    events: [
      {
        id: 'research-spark-2026',
        title: 'Research Spark: 3-Minute Thesis (3MT) 2026',
        date: 'Apr 3, 2026',
        venue: 'BUET Auditorium Seminar Room',
        summary:
          'Inter-university rapid research pitch competition (3 minutes, 1 static slide) celebrating impactful engineering research.',
        images: ['/picture/events/ieom/research-spark-2026.jpg'],
      },
      {
        id: 'ieom-workshops',
        title: 'Technical Workshops & Industry Webinars',
        date: '2026',
        venue: 'BUET',
        summary:
          'Hands-on sessions covering CAD, operations management, ergonomics, and supply chain systems.',
        images: [
          '/picture/gallery/photo-09.webp',
          '/picture/gallery/photo-11.webp',
          '/picture/gallery/photo-56.webp',
        ],
      },
    ],
  },
  // External & Social Impact
  {
    id: 'biin',
    slug: 'biin',
    category: 'External & Social',
    role: 'Campus Ambassador',
    organization: 'Bangladesh ICT & Innovation Network (BIIN)',
    period: 'Jan 2026 – Present',
    logo: '/picture/logo-biin.jpg',
    logoAlt: 'BIIN Logo',
    about:
      'Bangladesh ICT & Innovation Network (BIIN) is a national platform recognizing and accelerating technology innovators, startups, and student builders across Bangladesh.',
    bullets: [
      'Led the Facebook Group Project and coordinated campus activations with student clubs.',
    ],
    events: [
      {
        id: 'biin-awards',
        title: 'Bangladesh ICT & Innovation Awards (2025 & 2026)',
        date: '2025 & 2026',
        venue: 'National Platform',
        summary:
          'Prestigious nationwide platform recognizing tech innovators across Student, Industrial, Consumer, Business, and Public Sector categories.',
        images: ['/picture/events/biin/ict-innovation-awards.jpg'],
      },
      {
        id: 'biin-campus-activations',
        title: 'Campus Activations & Facebook Group Project',
        date: '2026',
        venue: 'Nationwide',
        summary:
          'Coordinated student club partnerships and digital community engagement across universities.',
        images: ['/picture/events/biin/campus-activations.jpg'],
      },
    ],
  },
  {
    id: 'aspire',
    slug: 'aspire',
    category: 'External & Social',
    role: 'Development Executive – Joint Convener',
    organization: 'Aspire Bangladesh',
    period: 'Dec 2026 – Present',
    logo: '/picture/logo-aspire.jpg',
    logoAlt: 'Aspire Bangladesh Logo',
    darkLogo: true,
    about:
      'Aspire Bangladesh is a youth-led development organization operating across 66 partner universities to nurture leadership, civic innovation, and social welfare.',
    bullets: [
      'Assisting and running youth development operations under Team Buriganga.',
    ],
    events: [
      {
        id: 'aspire-team-buriganga',
        title: 'Team Buriganga Youth Operations',
        date: '2026',
        venue: 'Dhaka',
        summary:
          'Regional youth engagement, operational execution, and community impact drives across Dhaka.',
        images: ['/picture/events/aspire/team-buriganga.jpg'],
      },
      {
        id: 'aspire-innovation-challenge',
        title: 'National Youth Innovation Challenge & Civic Hackathon',
        date: 'Youth Development Wing',
        venue: '66 Partner Universities',
        summary:
          'Team-based innovation competitions solving real-world civic and sustainability challenges across 66 partner universities.',
        images: ['/picture/events/aspire/youth-programs.jpg'],
      },
      {
        id: 'aspire-axiom-marathon',
        title: 'Axiom Leadership Camp & Aspire Youth Marathon',
        date: 'Youth Development & Social Welfare Wings',
        venue: 'Bangladesh',
        summary:
          'Leadership capacity-building camps and youth community initiatives.',
        images: ['/picture/events/aspire/axiom-leadership-camp.jpg'],
      },
    ],
  },
  {
    id: 'dt-bondhutto',
    slug: 'dui-takar-bondhutto',
    category: 'External & Social',
    role: 'Founder & President',
    organization: 'Dui Takar Bondhutto',
    period: 'Mar 2022 – Mar 2026',
    logo: '/picture/logo-dui-takar-bondhutto.jpg',
    logoAlt: 'Dui Takar Bondhutto Logo',
    about:
      'Dui Takar Bondhutto is a grassroots student-led social welfare initiative built on the belief that small collective contributions create meaningful community impact.',
    bullets: [
      'Organized 4 food donation drives in Dhaka and multiple community outreach programs in Pabna.',
    ],
    events: [
      {
        id: 'dtb-dhaka-drives',
        title: 'Dhaka Food Donation Drives (4 Programs)',
        date: '2022–2026',
        venue: 'Dhaka',
        summary:
          'Student-led meal and essential food distribution programs supporting underserved communities across Dhaka.',
        images: ['/picture/events/dui-takar-bondhutto/dhaka-food-drives.jpg'],
      },
      {
        id: 'dtb-pabna-outreach',
        title: 'Pabna Community Outreach Programs',
        date: '2022–2026',
        venue: 'Pabna',
        summary:
          'Localized grassroots welfare and seasonal support initiatives serving families in Pabna.',
        images: ['/picture/events/dui-takar-bondhutto/pabna-outreach.jpg'],
      },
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
