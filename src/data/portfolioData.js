export const VARIANT_PROFILE = {
  fullName: 'Angeeth Pavithran',
  shortName: 'ANGEETH',
  timelineId: 'EARTH-2508',
  variantCode: 'V-2508-AP',
  classification: 'Software Developer',
  roleLine: 'MCA Student',
  location: 'Valpoi, Goa, India',
  email: 'angeeth616@gmail.com',
  phone: '+91 77982 46143',
  phoneHref: '+917798246143',
  github: 'https://github.com/Angeeth',
  linkedin: 'https://www.linkedin.com/in/angeeth-pavithran-2181b9365',
  resumeUrl: '/assets/docs/Angeeth_Pavithran_Resume.pdf',
  profileImage: '/assets/images/profile.jpeg',
  summary:
    'Computer Science graduate currently pursuing MCA, with a strong foundation in programming, problem-solving and software development. Motivated to build a strong technical career and continuously improve skills through practical projects and learning opportunities.',
  extendedBio:
    'Interests: Data Science, Artificial Intelligence, Cyber Security.',
};


export const PROJECTS = [
  {
    id: 'rfid-attendance',
    branchId: 'BR-01',
    name: 'RFID Attendance & Access Control System',
    shortName: 'RFID Access + Android',
    category: 'Mobile & IoT',
    categories: ['Mobile App'],
    year: 'Dec 2024',
    createdAt: '2024-12-23',
    tagline:
      'Built an RFID-based attendance and access control system with real-time logging, reducing manual record-keeping.',
    description:
      'Built an RFID-based attendance and access control system with real-time logging, reducing manual record-keeping. Developed an Android application for students and teachers to view attendance records and share academic notes through a centralized database.',
    features: [
      'Built an RFID-based attendance and access control system with real-time logging, reducing manual record-keeping.',
      'Developed an Android application for students and teachers to view attendance records and share academic notes through a centralized database.',
    ],
    technologies: ['Android Studio', 'Java', 'MySQL', 'XAMPP'],
    github: 'https://github.com/AyushVerekar/RFID_Attendance_And_Access_Control',
    liveDemo: null,
    schematic: 'rfid',
    accent: '#f5a623',
  },
  {
    id: 'survival-game',
    branchId: 'BR-02',
    name: '2D Survival Game',
    shortName: 'Java 2D Survival',
    category: 'Games',
    categories: ['Game'],
    year: 'Oct 2025',
    createdAt: '2025-10-17',
    tagline:
      'Java-based 2D action survival game where players battle enemies, earn points, and survive as long as possible.',
    description:
      'Java-based 2D action survival game where players battle enemies, earn points, and survive as long as possible.',
    features: [
      'Java-based 2D action survival game where players battle enemies, earn points, and survive as long as possible.',
    ],
    technologies: ['Java'],
    github: 'https://github.com/Angeeth/2D_Survival_Game',
    liveDemo: null,
    schematic: 'game',
    accent: '#c9a66b',
  },
  {
    id: 'movie-recommender',
    branchId: 'BR-03',
    name: 'Movie Recommendation System (Content-Based)',
    shortName: 'Movie Recommender AI',
    category: 'AI / ML',
    categories: ['Web App', 'AI / ML'],
    year: 'Dec 2025',
    createdAt: '2025-12-31',
    tagline:
      'Built a content-based recommendation engine using genres, cast, crew, keywords, and descriptions with Cosine Similarity.',
    description:
      'Built a content-based recommendation engine using genres, cast, crew, keywords, and descriptions with Cosine Similarity. Integrated the TMDB API for real-time poster retrieval and deployed an interactive UI with Streamlit.',
    features: [
      'Built a content-based recommendation engine using genres, cast, crew, keywords, and descriptions with Cosine Similarity.',
      'Integrated the TMDB API for real-time poster retrieval and deployed an interactive UI with Streamlit.',
    ],
    technologies: ['Python', 'Streamlit', 'TMDB API'],
    github: 'https://github.com/Angeeth/Movie_Recommendation_System_Content_Based',
    liveDemo: null,
    schematic: 'movie',
    accent: '#d9621a',
  },
  {
    id: 'food-nutrition',
    branchId: 'BR-04',
    name: 'Food Recognition & Nutrition Analyzer',
    shortName: 'Food Vision ML',
    category: 'AI / ML',
    categories: ['AI / ML'],
    year: 'Apr 2026',
    createdAt: '2026-04-17',
    tagline:
      'ML application using MobileNetV2, EfficientNet, and OpenCV to identify food items from images and estimate nutritional values.',
    description:
      'ML application using MobileNetV2, EfficientNet, and OpenCV to identify food items from images and estimate nutritional values.',
    features: [
      'ML application using MobileNetV2, EfficientNet, and OpenCV to identify food items from images and estimate nutritional values.',
    ],
    technologies: ['MobileNetV2', 'EfficientNet', 'OpenCV'],
    github: 'https://github.com/Angeeth/Food-Recognition-Nutrition-Analyzer',
    liveDemo: null,
    schematic: 'food',
    accent: '#d9621a',
  },
  {
    id: 'realtime-chat',
    branchId: 'BR-05',
    name: 'Realtime Chat Webapp',
    shortName: 'Secure LAN Chat',
    category: 'Web & Security',
    categories: ['Web App'],
    year: 'May 2026',
    createdAt: '2026-05-07',
    tagline:
      'Secure LAN-based chat platform with group chat, private messaging, encrypted local storage, and automatic message expiration.',
    description:
      'Secure LAN-based chat platform with group chat, private messaging, encrypted local storage, and automatic message expiration.',
    features: [
      'Secure LAN-based chat platform with group chat, private messaging, encrypted local storage, and automatic message expiration.',
    ],
    technologies: [],
    github: 'https://github.com/Angeeth/Realtime-Chat-Webapp',
    liveDemo: null,
    schematic: 'chat',
    accent: '#f5a623',
  },
  {
    id: 'ecommerce-system',
    branchId: 'BR-06',
    name: 'E-Commerce Management System',
    shortName: 'E-Commerce ML Platform',
    category: 'Full-Stack & AI',
    categories: ['Web App', 'AI / ML'],
    year: 'May 2026',
    createdAt: '2026-05-23',
    tagline:
      'Built a full-stack multi-vendor e-commerce platform enabling customers, sellers, and admins to manage online shopping operations end-to-end.',
    description:
      'Built a full-stack multi-vendor e-commerce platform enabling customers, sellers, and admins to manage online shopping operations end-to-end. Integrated machine learning models for product recommendations, sentiment-aware review analysis, and fraud detection. Implemented order tracking, return management, and seller analytics dashboards.',
    features: [
      'Built a full-stack multi-vendor e-commerce platform enabling customers, sellers, and admins to manage online shopping operations end-to-end.',
      'Integrated machine learning models for product recommendations, sentiment-aware review analysis, and fraud detection.',
      'Implemented order tracking, return management, and seller analytics dashboards.',
    ],
    technologies: ['React.js', 'FastAPI', 'MySQL', 'Scikit-Learn', 'PyTorch'],
    github: 'https://github.com/Angeeth/Ecommerce-Management-System',
    liveDemo: null,
    schematic: 'ecommerce',
    accent: '#f5a623',
  },
  {
    id: 'cloud-ide',
    branchId: 'BR-07',
    name: 'Mirage IDE — Collaborative Cloud IDE',
    shortName: 'Mirage Cloud IDE',
    category: 'Full-Stack & Cloud',
    categories: ['Web App'],
    year: 'Aug 2026',
    createdAt: '2026-08-06',
    tagline:
      'Full-stack collaborative cloud IDE with Monaco Editor, isolated Docker code execution, WebSocket live sync, and real-time WebSocket chat (with Redis Pub/Sub).',
    description:
      'A full-stack collaborative cloud development environment built with React.js, FastAPI, Monaco Editor, Docker, WebSockets, and Redis. Developers can create projects, clone public GitHub repos, import local folders/zip archives, execute code in isolated Docker sandboxes, and collaborate in real time.',
    features: [
      'JWT authentication, role-based access control (OWNER, EDITOR, VIEWER), and collaborator invites',
      'Monaco code editor with multi-tab editing, autocomplete, auto-save, GitHub cloning, and folder/zip import',
      'Real-time collaboration via WebSockets, live member presence, and Redis Pub/Sub project chat',
      'Isolated Docker execution sandboxes (Python, JavaScript, Java, C, C++) with integrated terminal and snapshot versioning',
    ],
    technologies: ['React.js', 'FastAPI', 'Monaco Editor', 'Docker', 'WebSockets', 'Redis'],
    github: 'https://github.com/Angeeth/cloud-ide',
    liveDemo: null,
    schematic: 'cloudide',
    accent: '#f5a623',
  },
];

// Technical skills 
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    code: 'SPEC-01',
    title: 'Languages',
    status: 'LISTED',
    items: [
      { name: 'Java', tag: 'LANG' },
      { name: 'Python', tag: 'LANG' },
      { name: 'JavaScript', tag: 'LANG' },
      { name: 'C', tag: 'LANG' },
      { name: 'SQL', tag: 'LANG' },
      { name: 'HTML', tag: 'LANG' },
      { name: 'CSS', tag: 'LANG' },
    ],
  },
  {
    id: 'tools',
    code: 'SPEC-02',
    title: 'Tools / Technologies',
    status: 'LISTED',
    items: [
      { name: 'VS Code', tag: 'TOOL' },
      { name: 'Google Colab', tag: 'TOOL' },
      { name: 'Git', tag: 'TOOL' },
      { name: 'GitHub', tag: 'TOOL' },
      { name: 'Docker', tag: 'TOOL' },
      { name: 'Google Cloud Platform', tag: 'TOOL' },
      { name: 'XAMPP', tag: 'TOOL' },
      { name: 'Android Studio', tag: 'TOOL' },
    ],
  },
  {
    id: 'databases',
    code: 'SPEC-03',
    title: 'Databases',
    status: 'LISTED',
    items: [
      { name: 'MySQL', tag: 'DB' },
      { name: 'MongoDB', tag: 'DB' },
    ],
  },
  {
    id: 'concepts',
    code: 'SPEC-04',
    title: 'Core Concepts',
    status: 'LISTED',
    items: [
      { name: 'Data Structures & Algorithms', tag: 'CORE' },
      { name: 'Object-Oriented Programming', tag: 'CORE' },
      { name: 'DBMS', tag: 'CORE' },
      { name: 'IoT Integration', tag: 'CORE' },
      { name: 'Machine Learning', tag: 'CORE' },
    ],
  },
];

// Education records
export const EDUCATION_RECORDS = [
  {
    id: 'mca',
    code: 'EDU-01',
    period: '2025 – 2027',
    status: 'IN PROGRESS',
    title: 'Master of Computer Application (MCA)',
    institution: 'Goa Business School, Goa University',
    details: [],
  },
  {
    id: 'bsc',
    code: 'EDU-02',
    period: '2022 – 2025',
    status: 'COMPLETED',
    title: 'Bachelor of Science in Computer Science (BSc CS)',
    institution: 'Government College of Arts, Science and Commerce, Sankhali, Goa',
    details: [],
  },
  {
    id: 'hssc',
    code: 'EDU-03',
    period: 'Higher Secondary',
    status: 'COMPLETED',
    title: 'Higher Secondary Certificate (HSSC)',
    institution: 'Our Lady of Lourdes Higher Secondary School, Valpoi, Goa',
    details: [],
  },
  {
    id: 'ssc',
    code: 'EDU-04',
    period: 'Secondary',
    status: 'COMPLETED',
    title: 'Secondary School Certificate (SSC)',
    institution: 'Our Lady of Lourdes High School, Valpoi, Goa',
    details: [],
  },
];

// Certifications & Trainings 
export const CERTIFICATIONS = [
  {
    id: 'lenovo-ai',
    code: 'CERT-01',
    date: '22/05/2025',
    title: '“AI in Action” Workshop',
    issuer: 'Lenovo LEAP New-Gen Scholar Program',
    location: 'Digital Innovation Lab, Goa',
    description: '30-hour immersive AI workshop.',
    badge: 'WORKSHOP',
  },
  {
    id: 'ibm-python',
    code: 'CERT-02',
    date: '31/01/2025',
    title: 'Introduction to Python',
    issuer: 'IBM',
    location: '',
    description: 'Python Programming Fundamentals Course.',
    badge: 'COURSE',
  },
  {
    id: 'robotics',
    code: 'CERT-03',
    date: '10/03/2024',
    title: 'Robotics Workshop Certificate',
    issuer: '',
    location: '',
    description:
      'Actuator control, sensor integration, line-following logic, obstacle avoidance, collaborative robot prototyping.',
    badge: 'WORKSHOP',
  },
];

export const MODULES = [
  { id: 'monitor', code: '00', label: 'Overview', short: 'Overview' },
  { id: 'profile', code: '01', label: 'About Me', short: 'About' },
  { id: 'projects', code: '02', label: 'Projects', short: 'Projects' },
  { id: 'skills', code: '03', label: 'Skills', short: 'Skills' },
  { id: 'missions', code: '04', label: 'Education & Certs', short: 'Education' },
  { id: 'resume', code: '05', label: 'Resume', short: 'Resume' },
  { id: 'contact', code: '06', label: 'Contact', short: 'Contact' },
  { id: 'terminal', code: 'CLI', label: 'Terminal', short: 'CLI' },
];
