export type PageRoute = 'home' | 'about' | 'projects' | 'credentials' | 'contact';

export interface NavItem {
  id: PageRoute;
  label: string;
  hash: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  problemNote?: string;
  disclaimer?: string;
  technologies: string[];
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  projectUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  summary: string;
  logoSrc?: string;
  logoAlt?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  issued?: string;
  credentialId?: string;
  verificationUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', hash: '#/' },
  { id: 'about', label: 'ABOUT', hash: '#/about' },
  { id: 'projects', label: 'PROJECTS', hash: '#/projects' },
  { id: 'credentials', label: 'CREDENTIALS', hash: '#/credentials' },
  { id: 'contact', label: 'CONTACT', hash: '#/contact' },
];

export const PROFILE = {
  greeting: 'HELLO, WORLD!',
  name: 'BUMIKAA V',
  roleLine: 'Aspiring Forward Deployed Engineer | CSE Student',
  academicLine: 'B.Tech CSE | KL University',
  cgpaLine: 'CGPA: 9.55',
  university: 'KL University',
  universityLogo: asset('images/kl-university-logo.png'),
  degree: 'Bachelor of Technology (B.Tech), Computer Science Engineering',
  period: '2025–2029',
  cgpa: '9.55',
  linkedin: 'https://www.linkedin.com/in/bumikaa/',
  github: 'https://github.com/bumikaa',
  email: 'bumikaa2007@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=bumikaa2007@gmail.com',
  aboutIntro:
    'I am a Computer Science and Engineering undergraduate at KL University (2025–2029) with an interest in developing practical software solutions across web development, Java, Data Structures and Algorithms, and machine learning.',
  academicBackground:
    'Currently pursuing a Bachelor of Technology (B.Tech) in Computer Science Engineering at KL University with a CGPA of 9.55.',
  technicalInterests: [
    'Software Development',
    'Java',
    'Data Structures & Algorithms',
    'Web Development',
    'Machine Learning',
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Google Student Ambassador',
    organization: 'Google Student Ambassador Program',
    logoSrc: asset('images/google-student-ambassador.png'),
    logoAlt: 'Google Student Ambassador Program logo',
    summary:
      'Representing student developer interests on campus and sharing relevant learning resources and technology opportunities with peers.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'maternatrace-ai',
    title: 'MaternaTrace AI',
    description:
      'MaternaTrace AI is a software-based machine-learning system that uses maternal and pregnancy-related data to predict Low or Normal birth-weight categories. It trains and compares machine-learning models, identifies important contributing factors, and integrates the selected model into a Flask API with a web interface.',
    disclaimer:
      'Exploratory software machine-learning project only — not a clinically validated medical diagnostic system.',
    technologies: [
      'Python',
      'Kaggle dataset',
      'Data preprocessing and analysis',
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
      '5-fold stratified cross-validation',
      'F1 and ROC-AUC model comparison',
      'Feature-importance analysis',
      'Flask API',
      'Web-based analysis interface',
    ],
    imageSrc: asset('images/projects/maternatrace-ai.png'),
    imageAlt: 'MaternaTrace AI web application interface',
    imageFit: 'cover',
    projectUrl: 'https://github.com/bumikaa/MATERNATRACE-AI',
  },
  {
    id: 'campusconnect',
    title: 'CampusConnect',
    description:
      'CampusConnect is a campus-focused parcel-management platform that simplifies parcel tracking, delivery coordination and missed-delivery recovery for students and campus delivery teams.',
    problemNote:
      'Problem addressed: missed campus deliveries and the difficulty of recovering parcels when students are unavailable.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'SQLite'],
    imageSrc: asset('images/projects/campus-connect.png'),
    imageAlt: 'CampusConnect live web application interface showing role-based authentication portals',
    imageFit: 'cover',
    projectUrl: 'https://github.com/bumikaa/CampusConnect',
    demoUrl: 'https://bumikaa.github.io/CampusConnect/',
  },
  {
    id: 'network-log-analyser',
    title: 'Network Log Analyser',
    description:
      'Built a modular Core Java application that extracts Wi-Fi interface data from the system, analyses network activity, detects connectivity and high-usage patterns, and generates an interactive CLI report.',
    technologies: [
      'Java',
      'IntelliJ IDEA',
      'Object-Oriented Programming',
      'Collections',
      'System Networking',
      'CLI',
      'File/System I/O',
      'Modular architecture',
    ],
    imageSrc: asset('images/projects/network-log-analyser.jpg'),
    imageAlt: 'bumikaa/Log-Analyzer GitHub repository card',
    imageFit: 'contain',
    projectUrl: 'https://github.com/bumikaa/Log-Analyzer',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'freecodecamp-rwd-v8',
    title: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    issued: 'December 16, 2025',
    credentialId: '2500030593-rwd',
    verificationUrl: 'https://www.freecodecamp.org/certification/2500030593/responsive-web-design',
    imageSrc: asset('images/certificates/freecodecamp-rwd-v8.jpg'),
    imageAlt: 'freeCodeCamp Legacy Responsive Web Design V8 certificate for Bumikaa V',
  },
  {
    id: 'hp-critical-thinking-ai',
    title: 'HP Certified in Critical Thinking in AI Era',
    issuer: 'HP',
    issued: 'April 15, 2026',
    credentialId: 'e7f2ceca-e139-46be-8660-1e3fa5c8ed47',
    verificationUrl: 'https://www.life-global.org/certificate/e7f2ceca-e139-46be-8660-1e3fa5c8ed47',
    imageSrc: asset('images/certificates/hp-critical-thinking-ai.png'),
    imageAlt: 'HP LIFE Critical Thinking in the AI Era certificate for Bumikaa V',
  },
  {
    id: 'simplilearn-aspnet',
    title: 'Simplilearn Certification: Introduction to ASP.NET',
    issuer: 'Simplilearn',
    issued: 'May 19, 2026',
    credentialId: '10237722',
    verificationUrl: 'https://certificates.simplicdn.net/share/10237722_9544719_1779164339266.pdf',
    imageSrc: asset('images/certificates/simplilearn-aspnet.png'),
    imageAlt: 'Simplilearn Introduction to ASP.NET certificate for Bumikaa V',
  },
  {
    id: 'devengers-devquest-2026',
    title: 'Certificate of Excellence in Devengers DevQuest 2026 of DevQuest 2026 – Frontend, Programming',
    issuer: 'Devengers',
    issued: 'June 2026',
    credentialId: 'f08eac45-7bb2-4d72-84bd-ccaf983b3c52',
    verificationUrl: 'https://unstop.com/certificate-preview/f08eac45-7bb2-4d72-84bd-ccaf983b3c52',
    imageSrc: asset('images/certificates/devengers-devquest-2026.png'),
    imageAlt: 'Certificate of Excellence in Devengers DevQuest 2026 for Bumikaa V',
  },
  {
    id: 'tata-genai-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata Group',
    issued: 'December 10, 2026',
    credentialId: '6b0967913954c88244eb486e',
    verificationUrl:
      'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_69e38efc19505798540b26f1_1796896006762_completion_certificate.pdf',
    imageSrc: asset('images/certificates/tata-genai-analytics.png'),
    imageAlt: 'Tata Group Forage GenAI Powered Data Analytics Job Simulation certificate for Bumikaa V',
  },
  {
    id: 'pepsico-customer-centricity',
    title: 'Customer Centricity',
    issuer: 'PepsiCo',
    issued: 'December 1, 2026',
    credentialId: '6b0eaa8e1e44cea5413f1e65',
    verificationUrl:
      'https://web.certificate.wfglobal.org/en/certificate?certificateId=6b0eaa8e1e44cea5413f1e65',
    imageSrc: asset('images/certificates/pepsico-customer-centricity.png'),
    imageAlt: 'PepsiCo Customer Centricity certificate for Bumikaa V',
  },
  {
    id: 'mckinsey-forward',
    title: 'McKinsey.org Forward Program',
    issuer: 'McKinsey.org',
    verificationUrl:
      'https://www.credly.com/badges/d651af2f-52cc-436d-afd1-143757ada0b8/linked_in_profile',
    imageSrc: asset('images/certificates/mckinsey-forward.png'),
    imageAlt: 'McKinsey.org Forward Program digital badge',
  },
];
