export interface TimelineItem {
  id: string
  year: string
  period: string
  role: string
  org: string
  employmentType: string
  color: string
  badgeColor?: string
  logoText: string
  shortSummary: string
  story: string
  highlights: string[]
  tags: string[]
  link?: string
  lane?: number
  topYearOffset?: number
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  period: string
  org: string
  tagline: string
  story: string
  bannerGradient: string
  thumbnails: { title: string; color: string; caption: string }[]
  highlights: string[]
  stats?: { label: string; value: string }[]
  tags: string[]
  link?: string
}

export const profile = {
  name: 'Aania Sayida Mir',
  roleTitle: 'High School Researcher & Builder',
  tagline:
    "I'm curious about how systems — digital, ecological, political — earn or lose people's trust, and I like building the small, stubborn projects that test that.",
  bio: "I'm a Grade 11 student at GD Goenka Public School in New Delhi, working at the intersection of research, technology, and public interest. I founded a digital archive on Kashmir, co-founded a project on data privacy, and spend the rest of my time between debate rounds, a tennis court, and a piano.",
  location: 'New Delhi, India',
  email: 'aaniasayidamir.official@gmail.com',
  phone: '+91 98705 77668',
  grade: 'Grade 11, CBSE',
  school: 'GD Goenka Public School, Vasant Kunj',
  birthDate: '2008-03-15T00:00:00', // for dynamic decimal age counter
  socials: {
    x: 'https://x.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  meta: [
    { label: 'Role', value: 'High School Researcher & Builder' },
    { label: 'Focus', value: 'Digital Archiving, Data Privacy, Systems & Policy' },
    { label: 'Stack', value: 'Python, Linux, HTML/CSS, Java, C++, Arduino, React' },
    { label: 'School', value: 'GD Goenka Public School, Vasant Kunj (Grade 11)' },
    { label: 'Experience', value: 'Founder @ Safar Dar Watan, Co-Founder @ DataScope' },
    { label: 'Superpower', value: 'Connecting qualitative community research with technical tools' },
    { label: 'Location', value: 'New Delhi, India (Vasant Kunj)' },
  ],
}

export const timelineItems: TimelineItem[] = [
  {
    id: 'safar-dar-watan',
    year: '2024',
    period: 'Oct 2024 — Present',
    role: 'Founder & Lead Researcher',
    org: 'Safar Dar Watan',
    employmentType: 'INITIATIVE • OCT 24 – PRESENT',
    color: '#34d399',
    badgeColor: '#10b981',
    logoText: 'SW',
    shortSummary: 'Digital Archive, Research Paper & Multimedia Podcast on Kashmir',
    story:
      'Founded and led Safar Dar Watan, an open-access digital archive and research platform documenting the architectural heritage, cultural memory, and lived oral histories of Kashmir. Built on Omeka.net with custom metadata schemas, the archive houses documentary short films, photographic catalogs, and recorded interviews.',
    highlights: [
      'Architected and deployed a multi-platform digital archive on Omeka.net hosting multimedia collections spanning architectural photo-series, video documentaries, and podcast interviews.',
      'Authored and published the research paper: "What is worth preserving in digital archiving? An exploration of community, consent and the psychology of exploration."',
      'Directed community outreach reaching 25,000+ individuals across 5+ countries, establishing partnerships with local preservationists.',
      'Organized and conducted recorded oral history interviews with community elders, artists, and historians.',
    ],
    tags: ['Digital Archiving', 'Omeka.net', 'Oral History', 'Research Publishing', 'Cultural Preservation'],
    lane: 0,
    topYearOffset: 2024,
  },
  {
    id: 'datascope',
    year: '2024',
    period: 'Aug 2024 — Present',
    role: 'Co-Founder',
    org: 'DataScope',
    employmentType: 'CO-FOUNDER • AUG 24 – PRESENT',
    color: '#60a5fa',
    badgeColor: '#3b82f6',
    logoText: 'DS',
    shortSummary: 'Tracking Transparency & Youth Data Privacy Awareness',
    story:
      'Co-founded DataScope to investigate and demystify covert online tracking, cookies, and data brokerage targeting minors. Developed educational interactive tools and conducted empirical survey research to benchmark digital hygiene across high school demographics.',
    highlights: [
      'Launched an active youth data privacy advocacy project examining the mechanics of commercial telemetry and tracker networks.',
      'Designed and executed a structured empirical survey of 118 respondents measuring tracking awareness and security posture.',
      'Published visual teardowns explaining cookie consent dark patterns and digital footprint minimization strategies.',
      'Created interactive educational toolkits adopted by high school student peer groups.',
    ],
    tags: ['Data Privacy', 'Survey Analysis', 'Web Telemetry', 'Consumer Protection', 'Public Interest Tech'],
    lane: 1,
    topYearOffset: 2024,
  },
  {
    id: 'wolfram-summer',
    year: '2026',
    period: 'Jul 2026',
    role: 'Research Fellow',
    org: 'Wolfram Summer Program',
    employmentType: 'RESEARCH FELLOWSHIP • JUL 2026',
    color: '#f87171',
    badgeColor: '#ef4444',
    logoText: 'W',
    shortSummary: 'Game Theory, Computational Heuristics & Cognitive Bias Modeling',
    story:
      'Selected for the prestigious Wolfram Summer Program, conducting advanced computational modeling on strategic decision-making, game theory, and cognitive heuristic failures in multi-agent environments.',
    highlights: [
      'Formulated computational models analyzing Nash Equilibria under bounded rationality constraints.',
      'Explored systemic deviations from Bayes’s rule, the Gambler’s Fallacy, and Kahneman’s dual-system cognitive framework.',
      'Implemented simulations in Wolfram Language dissecting probabilistic paradoxes including the Monty Hall problem.',
    ],
    tags: ['Game Theory', 'Computational Modeling', 'Wolfram Language', 'Cognitive Science', 'Nash Equilibrium'],
    lane: 0,
    topYearOffset: 2026,
  },
  {
    id: 'student-marshal',
    year: '2024',
    period: 'Apr 2024 — Mar 2025',
    role: 'Student Marshal',
    org: 'GD Goenka (Grade 9)',
    employmentType: 'LEADERSHIP • APR 24 – MAR 25',
    color: '#fbbf24',
    badgeColor: '#f59e0b',
    logoText: 'SM',
    shortSummary: 'Student Council Leadership & Grade Coordination',
    story:
      'Appointed Student Marshal for Grade 9 at GD Goenka Public School. Oversaw peer discipline, institutional protocol, school-wide assembly logistics, and inter-grade student advocacy.',
    highlights: [
      'Elected to represent the Grade 9 cohort across student council deliberations and administrative planning.',
      'Coordinated logistics and student delegations for inter-school symposiums, academic debates, and morning assemblies.',
      'Facilitated student welfare initiatives and conflict resolution alongside faculty heads.',
    ],
    tags: ['Student Council', 'Leadership', 'Public Speaking', 'Event Coordination'],
    lane: 0,
    topYearOffset: 2024,
  },
  {
    id: 'house-captain-middle',
    year: '2023',
    period: 'Apr 2023 — Mar 2024',
    role: 'House Captain',
    org: 'Radhakrishnan House (Middle School)',
    employmentType: 'HOUSE CAPTAIN • APR 23 – MAR 24',
    color: '#a78bfa',
    badgeColor: '#8b5cf6',
    logoText: 'RK',
    shortSummary: 'Middle School House Leadership & Competitions',
    story:
      'Elected House Captain for Radhakrishnan House across the middle school division. Mentored junior house members, selected competition teams, and led the house to podium finishes across cultural and athletic meets.',
    highlights: [
      'Led 120+ students across intra-school sports tournaments, debating leagues, and cultural festivals.',
      'Organized weekly house assemblies, morale sessions, and performance rehearsals.',
      'Spearheaded Radhakrishnan House to top finishes in the annual school points trophy.',
    ],
    tags: ['House Leadership', 'Mentorship', 'Team Management', 'Athletics'],
    lane: 1,
    topYearOffset: 2023,
  },
  {
    id: 'junior-house-captain',
    year: '2021',
    period: 'Apr 2021 — Mar 2022',
    role: 'Junior House Captain',
    org: 'Radhakrishnan House (Primary School)',
    employmentType: 'LEADERSHIP • APR 21 – MAR 22',
    color: '#f472b6',
    badgeColor: '#ec4899',
    logoText: 'JR',
    shortSummary: 'Primary School House Representative',
    story:
      'Served as Junior House Captain for Radhakrishnan House in Primary School, organizing young student cohorts and fostering team spirit in inter-house events.',
    highlights: [
      'Elected junior representative for house council and peer support activities.',
      'Encouraged participation in reading clubs, science fairs, and track-and-field events.',
    ],
    tags: ['Early Leadership', 'School Spirit', 'Organization'],
    lane: 0,
    topYearOffset: 2021,
  },
  {
    id: 'talent-intern',
    year: '2019',
    period: 'Jun — Jul 2019',
    role: 'Summer Research Intern',
    org: 'Executive Search & Talent Module',
    employmentType: 'INTERNSHIP • JUN 19 – JUL 19',
    color: '#38bdf8',
    badgeColor: '#0ea5e9',
    logoText: 'IN',
    shortSummary: 'Domain Research & Legal Sector Market Analysis',
    story:
      'Completed a summer internship assisting talent scouting modules and conducting market intelligence across legal and corporate recruitment sectors.',
    highlights: [
      'Conducted comparative market research into emerging corporate law and regulatory affairs talent pools.',
      'Assisted in data cleansing, structured profile taxonomy creation, and automated screening workflows.',
    ],
    tags: ['Market Research', 'Data Analysis', 'Talent Search', 'Legal Tech'],
    lane: 1,
    topYearOffset: 2019,
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'safar-dar-watan-proj',
    title: 'Safar Dar Watan: Digital Archive',
    category: 'Digital Humanities & Research',
    period: 'October 2024 – Present',
    org: 'Safar Dar Watan',
    tagline: 'An open-access multimedia archive preserving Kashmiri heritage and oral histories.',
    story:
      'Safar Dar Watan was conceived out of a critical recognition: historical memory in conflict-affected and rapidly modernizing regions is exceptionally fragile. Using Omeka.net, cloud storage, and oral history interview methodology, this initiative establishes a durable, community-consented digital repository of traditional architecture, folk practices, and personal memories from across Jammu & Kashmir.',
    bannerGradient: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)',
    thumbnails: [
      { title: 'Omeka Archive', color: '#047857', caption: 'Omeka Schema' },
      { title: 'Docu-Series', color: '#0f766e', caption: 'Architecture Film' },
      { title: 'Oral Podcast', color: '#115e59', caption: 'Audio Series' },
      { title: 'Paper Draft', color: '#134e4a', caption: 'Published Paper' },
    ],
    highlights: [
      'Structured standardized Dublin Core metadata schemas for cataloging 100+ architectural assets, shrines, and vernacular crafts.',
      'Authored the theoretical paper "What is worth preserving in digital archiving? An exploration of community, consent and the psychology of exploration."',
      'Conducted in-depth audio and video interviews with local craftsmen, historians, and Kashmiri residents.',
      'Achieved global reach with 25,000+ views and citations across cultural study circles in 5+ countries.',
    ],
    stats: [
      { label: 'Global Reach', value: '25,000+' },
      { label: 'Countries', value: '5+' },
      { label: 'Platform', value: 'Omeka.net' },
      { label: 'Published Papers', value: '1' },
    ],
    tags: ['Digital Archiving', 'Omeka', 'Dublin Core', 'Ethnography', 'Cultural Heritage'],
  },
  {
    id: 'datascope-proj',
    title: 'DataScope: Tracking Transparency',
    category: 'Public Interest Technology',
    period: 'August 2024 – Present',
    org: 'DataScope Initiative',
    tagline: 'Empowering youth with transparency into online tracker networks and telemetry.',
    story:
      'Modern web apps and ad networks deploy hundreds of telemetry endpoints, third-party pixel beacons, and fingerprinting scripts that teenagers encounter without informed consent. DataScope investigates tracking mechanisms, surveys user comprehension, and delivers actionable guides to protect digital sovereignty.',
    bannerGradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)',
    thumbnails: [
      { title: 'Telemetry Map', color: '#1d4ed8', caption: 'Tracker Map' },
      { title: '118 Survey', color: '#2563eb', caption: 'Survey Insights' },
      { title: 'Fingerprint UI', color: '#3b82f6', caption: 'Telemetry Teardown' },
      { title: 'Youth Toolkit', color: '#60a5fa', caption: 'Action Guide' },
    ],
    highlights: [
      'Analyzed commercial tracker payloads across popular student platforms, social media apps, and educational portals.',
      'Ran a comprehensive 118-respondent survey examining youth privacy perceptions, tracker awareness, and consent fatigue.',
      'Developed accessible infographics and browser privacy configuration guides for high school students.',
      'Promoted transparency and accountability in minors’ data governance through peer workshops.',
    ],
    stats: [
      { label: 'Survey Size', value: '118' },
      { label: 'Focus', value: 'Under-18 Privacy' },
      { label: 'Toolkits', value: '3 Released' },
    ],
    tags: ['Privacy Engineering', 'Data Tracking', 'Empirical Survey', 'Cybersecurity', 'Web Standards'],
  },
  {
    id: 'wolfram-game-theory',
    title: 'Wolfram Research: Heuristics & Game Theory',
    category: 'Computational Science',
    period: 'July 2026',
    org: 'Wolfram Summer Program',
    tagline: 'Algorithmic models of bounded rationality, cognitive bias, and Nash Equilibrium.',
    story:
      'A deep dive into mathematical game theory, decision heuristics, and agent-based simulation. The project explored how human cognitive shortcuts conflict with strict Bayesian rationality in stochastic choice problems.',
    bannerGradient: 'linear-gradient(135deg, #831843 0%, #9d174d 50%, #be185d 100%)',
    thumbnails: [
      { title: 'Nash Grid', color: '#9d174d', caption: 'Equilibrium Sim' },
      { title: 'Monty Hall', color: '#be185d', caption: 'Bayesian Model' },
      { title: 'Dual System', color: '#db2777', caption: 'Cognitive Engine' },
      { title: 'Agent Graph', color: '#ec4899', caption: 'Graph Analytics' },
    ],
    highlights: [
      'Modeled non-cooperative games and multi-player equilibria under incomplete information in Wolfram Language.',
      'Simulated behavioral divergences from rational choice theory (Monty Hall paradox, Gambler’s fallacy, overconfidence).',
      'Demonstrated algorithmic scenarios where heuristic shortcuts outperform classical optimization under resource limits.',
    ],
    stats: [
      { label: 'Language', value: 'Wolfram Mathematica' },
      { label: 'Framework', value: 'Nash & Bayes' },
      { label: 'Simulations', value: '5+ Models' },
    ],
    tags: ['Wolfram Language', 'Game Theory', 'Computational Logic', 'Bayesian Inference'],
  },
  {
    id: 'eco-climate-club',
    title: 'Aero-Bin Ecological Monitoring',
    category: 'Environmental Tech & Policy',
    period: 'April 2024 – Present',
    org: 'GD Goenka Ecology Club',
    tagline: 'On-campus organic composting automation and air quality awareness.',
    story:
      'Represented the Ecology Club during the installation, monitoring, and sensor-based measurement of high-efficiency Aero-bins for decentralized organic waste conversion on the school campus.',
    bannerGradient: 'linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)',
    thumbnails: [
      { title: 'Aero-Bin Tech', color: '#166534', caption: 'Aerobic Chamber' },
      { title: 'Sensor Logs', color: '#15803d', caption: 'Temp/Moisture' },
      { title: 'Air Quality', color: '#22c55e', caption: 'Delhi AQI Study' },
      { title: 'Action Plan', color: '#4ade80', caption: 'Campus Policy' },
    ],
    highlights: [
      'Monitored decomposition cycles and microbial respiration rates in campus Aero-bin composting units.',
      'Delivered keynote presentations to school-wide assemblies on vehicular emissions, stubble burning, and particulate matter mitigation.',
      'Spearheaded waste segregation protocol across classrooms and dining halls.',
    ],
    stats: [
      { label: 'Waste Diverted', value: '500+ kg' },
      { label: 'Audience', value: '1,200+ Students' },
      { label: 'System', value: 'Aero-bins' },
    ],
    tags: ['Ecology', 'Composting Tech', 'Air Quality', 'Youth Action', 'Sustainability'],
  },
]

export const sideProjects = [
  {
    title: 'Earth Saviours Foundation Rehabilitation',
    caption: 'MAY 2024 — PRESENT',
    category: 'Community Service',
    icon: 'ES',
    color: '#10b981',
    detail:
      'Volunteered with Earth Saviours Foundation, an internationally recognised NGO dedicated to the shelter, medical care, and dignity of destitute and elderly individuals displaced by circumstance.',
  },
  {
    title: 'Basketball Coaching for Specially-Abled Youth',
    caption: 'SEP — NOV 2020',
    category: 'Athletics & Mentorship',
    icon: 'BC',
    color: '#f59e0b',
    detail:
      'Conducted structured weekly basketball training drills for 8 mentally and physically challenged teenagers, coaching the team to a runner-up silver finish at the SJS District Championship.',
  },
  {
    title: 'Model United Nations (MUN) Delegations',
    caption: 'MAY 2019 — PRESENT',
    category: 'Debate & International Relations',
    icon: 'UN',
    color: '#3b82f6',
    detail:
      'Active delegate across international and national circuits. Awarded "Best Delegate" at Doon School Model United Nations (DSMUN 2020), representing complex geopolitics and foreign policy mandates.',
  },
  {
    title: 'High School Band & Trinity College Classical Piano',
    caption: 'JUN 2016 — PRESENT',
    category: 'Music & Performance',
    icon: 'TR',
    color: '#8b5cf6',
    detail:
      'Keyboardist in the High School Band. Holds Grade 3 Classical Piano Certification of Distinction from Trinity College London, performing baroque, classical, and contemporary arrangements.',
  },
  {
    title: 'Varsity Tennis & Junior Varsity Baseball',
    caption: '2018 — PRESENT',
    category: 'Athletics & Sportsmanship',
    icon: 'VT',
    color: '#ec4899',
    detail:
      'Member of Varsity Tennis (MESAC Tennis Silver Medallist 2020, Deitchman Sportsmanship Award 2020). Captain of Junior Varsity Baseball (MESAC MVP 2018 & 2019, Bronze Medallist 2018).',
  },
]

export const education = {
  school: {
    name: 'GD Goenka Public School, Vasant Kunj',
    period: '2019 – Present',
    detail: 'Grade 11, CBSE Curriculum',
    coursework:
      'Mathematics, Physics, Chemistry, Computer Science, English Language & Literature',
  },
  toefl: 'TOEFL Score — 107',
  courses: [
    {
      title: 'Eureka Junior — IIT Bombay',
      detail: 'Entrepreneurship & Technology Skill-Building Competition and Course',
    },
    {
      title: 'IIT Delhi Rancho Labs',
      detail: 'Young Innovators Advanced Applied Technology Program',
    },
    {
      title: 'Public Policy Workshop',
      detail: 'Centre for Civil Society (CCS) Governance and Policy Frameworks',
    },
    {
      title: 'Financial Markets Introduction',
      detail: 'National Stock Exchange (NSE) Academy & CBSE Certification',
    },
    {
      title: 'DELF A2 Certification',
      detail: 'French Ministry of Education & Alliance Française de Delhi',
    },
  ],
}

export const skills = {
  coding: {
    master: ['Python', 'Linux', 'HTML', 'CSS'],
    proficient: ['Java', 'C', 'C++', 'JavaScript', 'React (Basics)', 'Git'],
  },
  specialties: [
    'Digital Archiving (Omeka)',
    'Robotics & Arduino',
    'Intro AWS',
    'Audio & Video Editing',
    'Empirical Survey Design',
    'Qualitative Interviewing',
    'Competitive Debate',
    'Game Theory Modeling',
  ],
  tools: ['VS Code', 'Omeka.net', 'Clipchamp', 'Podcastle', 'Figma', 'Wolfram Mathematica'],
  languagesSpoken: [
    { name: 'English', level: 'Fluent / Native Proficiency' },
    { name: 'Hindi', level: 'Fluent / Native Proficiency' },
    { name: 'French', level: 'DELF A2 Certified (96% National Olympiad)' },
  ],
}

export const awards = [
  {
    year: '2024',
    title: 'School Academic Excellence Award',
    detail:
      'Awarded Full 15 Points for three consecutive years of top-tier academic excellence (2019–2023 performance record).',
  },
  {
    year: '2025',
    title: 'National Level French Olympiad',
    detail: 'Achieved 96% score at the National Level French Olympiad (Grade 9).',
  },
  {
    year: '2024',
    title: 'DELF A2 French Certification',
    detail: 'Official language proficiency diploma awarded by Alliance Française / France Education International.',
  },
  {
    year: '2023',
    title: 'International English Olympiad & French Olympiad',
    detail: 'Gold Medal at International English Olympiad (Grade 8); qualified National Finals in French Olympiad.',
  },
  {
    year: '2022',
    title: 'National Science Olympiad',
    detail: 'Gold Medal at the National Science Olympiad (Grade 7).',
  },
  {
    year: '2019',
    title: 'Maths & English Olympiad Double Distinction',
    detail: 'Bronze Medal in International Maths Olympiad; Gold Medal in International English Olympiad (Grade 4).',
  },
  {
    year: '2020',
    title: 'Best Delegate — Doon School MUN (DSMUN)',
    detail: 'Recognized with highest individual delegation honor for diplomatic negotiation and resolution drafting.',
  },
  {
    year: '2020',
    title: 'MESAC Sportsmanship & Tennis Silver',
    detail: 'Awarded the Deitchman Sportsmanship Award and Silver Medal at the MESAC International Tennis Championships.',
  },
]

