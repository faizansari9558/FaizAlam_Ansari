export const SITE_META = {
  brandMark: 'FA',
  name: 'Faiz Alam Ansari',
  firstLine: 'Faiz Alam',
  lastLine: 'Ansari.',
  role: 'Junior Software Developer',
  subRole: 'Full-Stack & Backend Development',
  availability: 'Open to internships & entry-level roles',
  location: 'Pune, India',
  universityBadge: 'M.Sc. CS · MIT-WPU',
  heroLede:
    'I build dependable web applications around structured data and practical workflows. Currently pursuing an M.Sc. in Computer Science at MIT World Peace University in Pune.',
  email: 'faizansari9558@gmail.com',
  githubUrl: 'https://github.com/faizansari9558',
  linkedinUrl: 'https://www.linkedin.com/in/faizalam-ansari-817775214/',
  resumeUrl: '/assets/Faiz_Resume.pdf',
  copyright: '© 2026 Faiz Alam Ansari',
};

export const PAGE_METADATA = {
  home: {
    title: 'Faiz Alam Ansari | Full-Stack & Backend Developer',
    description:
      'Faiz Alam Ansari, an M.Sc. Computer Science student at MIT-WPU in Pune focused on full-stack and backend development. Explore selected projects, technical skills, education, and campus leadership.',
  },
  projects: {
    title: 'Project Case Studies | Faiz Alam Ansari',
    description:
      'Detailed project case studies by Faiz Alam Ansari: EduPredict, EduVault, Railway Ticket Booking, and VERIFY — covering problem statements, implemented features, individual contributions, and technical stacks.',
  },
};

export const PROJECTS = [
  {
    id: 'edupredict',
    featured: true,
    eyebrow: 'Academic team project · 2026',
    title: 'EduPredict',
    subtitle: 'Smart Student Academic & Placement Prediction System',
    summary:
      'Brings academic records, student portfolios, faculty document verification, assessment insights, and a placement-readiness prototype into one unified platform.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Python', 'FastAPI'],
    image: {
      src: '/assets/edupredict.webp',
      srcSet: '/assets/edupredict-640w.webp 640w, /assets/edupredict.webp 1150w',
      sizes: '(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 560px',
      width: 1150,
      height: 548,
      alt: 'EduPredict public landing page introducing its student academic portals and placement-readiness features',
      caption: 'EduPredict public landing page from the academic project report',
    },
    caseStudy: {
      problem:
        'Student academic records, supporting verification documents, portfolio entries, and assessment results are frequently scattered across separate systems, making holistic tracking difficult for students, faculty, and administrators.',
      features: [
        'Unified role-based portals tailored for students, faculty reviewers, and administrators.',
        'Secure student registration and login workflows using college/university email or User ID verification.',
        'Centralized academic records, student portfolio submissions, faculty document review queues, assessment records, and analytical summaries.',
        'A placement-readiness prototype trained on generated data to explore early readiness indicators — explicitly noted as a prototype that still requires validation against institutional outcomes.',
      ],
      contribution:
        'I led the academic project team and contributed directly to system architecture, relational database design, and frontend planning to ensure consistent data flow across portals.',
      prototypeNote:
        'Prototype notice: The placement-readiness module was trained on generated data for academic demonstration and still requires institutional validation before real-world deployment.',
    },
    prd: {
      title: 'EduPredict — Detailed Project Report & PRD',
      pages: '50 pages · PDF',
      url: '/assets/docs/EduPredict_PRD.pdf',
      downloadName: 'EduPredict_PRD.pdf',
    },
  },
  {
    id: 'eduvault',
    featured: false,
    eyebrow: 'Digital learning · 2025',
    title: 'EduVault',
    subtitle: 'Smart E-Library with Student Progress Tracking System',
    summary:
      'A centralized smart e-library platform for organizing educational materials and helping students monitor their learning progress and resource usage.',
    stack: ['ASP.NET Core', 'ASP.NET', 'SQL Server'],
    image: {
      src: '/assets/eduvault.jpg',
      width: 1024,
      height: 486,
      alt: 'EduVault landing page showing Smarter Learning Starts with EduVault, Digital Library, Smart Progress Tracking, and Quiz Based Learning features',
      caption: 'EduVault web interface showcasing digital library access, progress tracking, and quiz-based learning',
    },
    caseStudy: {
      problem:
        'Students often lack a single structured repository for course materials paired with visibility into what they have studied and how their learning is progressing.',
      features: [
        'Centralized e-library repository for secure, organized storage and retrieval of educational resources.',
        'Student progress tracking to monitor resource usage and individual learning journeys.',
        'Role-aware content management backed by a structured relational schema.',
      ],
      contribution:
        'I developed the resource storage, access, and management features, integrated student progress tracking, and designed both the student-facing interface and structured backend.',
    },
    prd: {
      title: 'EduVault — Project Report & System Specification (PRD)',
      pages: '76 pages · PDF',
      url: '/assets/docs/EduVault_PRD.pdf',
      downloadName: 'EduVault_PRD.pdf',
    },
  },
  {
    id: 'railway',
    featured: false,
    eyebrow: 'Reservation system · 2024',
    title: 'Railway Ticket Booking',
    subtitle: 'Online Railway Train Ticket Booking System',
    summary:
      'A web application for finding trains, checking real-time seat availability, booking tickets, and managing cancellations through a clean booking flow.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    image: {
      src: '/assets/railway.jpg',
      width: 735,
      height: 548,
      alt: 'Online Railway Ticket Reservation booking interface showing station search, travel date, quota selection, and train class availability',
      caption: 'Online Railway Ticket Reservation train search and class availability booking interface',
    },
    caseStudy: {
      problem:
        'Passengers need a straightforward, dependable workflow to search available trains, check seat capacity, book reservations, and cancel tickets without manual record errors.',
      features: [
        'User registration and account workflow for managing personal bookings.',
        'Train schedule discovery and seat availability lookup.',
        'End-to-end ticket booking and cancellation updates synchronized with relational records.',
      ],
      contribution:
        'I implemented the user registration, train search, booking, and cancellation workflows, and built the MySQL relational database managing train schedules, seat availability, and user details.',
    },
    prd: {
      title: 'Online Railway Ticket Reservation System — Project Report & PRD',
      pages: '55 pages · PDF',
      url: '/assets/docs/Railway_Ticket_Reservation_PRD.pdf',
      downloadName: 'Railway_Ticket_Reservation_PRD.pdf',
    },
  },
  {
    id: 'verify',
    featured: false,
    caseStudyOnly: true,
    eyebrow: 'Research-based project · 2026',
    title: 'VERIFY',
    subtitle: 'Blockchain-Based Verification System for Digital Content Authenticity and Deepfake Detection',
    summary:
      'An image and video verification prototype combining forensic screening, SHA-256 and 64-bit DCT perceptual fingerprints, a local canonical hash-chained ledger, and Ethereum-compatible smart-contract anchoring.',
    stack: [
      'Digital Forensics',
      'SHA-256',
      '64-bit DCT pHash',
      'Canonical Ledger',
      'Smart Contracts',
      'Ganache',
    ],
    image: {
      src: '/assets/verify.jpg',
      width: 1024,
      height: 448,
      alt: 'VERIFY web interface showing media upload, SHA-256 exact match lookup, Ganache blockchain anchor status, and PDF certificate download',
      caption: 'VERIFY lookup and verification interface showing exact SHA-256 match, Ganache anchor status, and downloadable PDF certificate',
    },
    caseStudy: {
      problem:
        'Images and videos are routinely recompressed, edited, or AI-generated across social platforms, stripping metadata and shifting statistical signals. Reviewers need an interpretable workflow to inspect forensic cues, check exact or visually similar prior records, and verify audit-trail integrity.',
      features: [
        'Heuristic forensic screening across noise residuals, regional edge density, and available metadata for submitted images and sampled video frames.',
        'Dual fingerprinting using SHA-256 over raw bytes for exact copies and 64-bit DCT perceptual hashing (pHash) for visually similar candidate retrieval.',
        'Two-path workflow supporting instant lookup by file, SHA-256 digest, or Verification ID alongside new verification event registration and PDF certificate export.',
        'Tamper-evident local canonical hash-chained ledger paired with smart-contract event anchoring in the demonstrated local Ganache environment.',
      ],
      contribution:
        'Designed and implemented the integrated verification workflow, versioned canonical ledger serialization, and the three-part research evaluation protocol covering forensic screening (RQ1), fingerprint stability (RQ2), and ledger integrity checks (RQ3).',
      prototypeNote:
        'Research prototype notice: Evaluated in a local Ganache development environment with planned benchmark datasets pending; sampled-frame video analysis excludes audio sync and C2PA signed capture provenance.',
    },
    prd: {
      title: 'VERIFY — Research Paper Synopsis & Evaluation Protocol',
      pages: '18 pages · PDF',
      url: '/assets/docs/VERIFY_Research_Synopsis.pdf',
      downloadName: 'VERIFY_Research_Synopsis.pdf',
    },
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About me',
  heading: 'From structured data to working software',
  paragraphs: [
    'My B.Sc. in Information Technology gave me a grounded foundation in programming, relational databases, and web development. At MIT World Peace University in Pune, I am building on that foundation through postgraduate computer science coursework and collaborative engineering projects such as EduPredict.',
    'I enjoy working on the parts of a product that make it dependable — from schema design and backend API logic to clear, accessible interfaces that help people finish real tasks smoothly. Leading student teams and campus initiatives taught me how to coordinate work, communicate clearly, and take ownership of shared outcomes.',
  ],
  secondaryPhoto: {
    src: '/assets/alternate-portrait.jpeg',
    srcSet: '/assets/alternate-portrait-600w.webp 600w, /assets/alternate-portrait.webp 1200w',
    sizes: '(max-width: 768px) 90vw, 340px',
    width: 1200,
    height: 1600,
    alt: 'Faiz Alam Ansari wearing dark blazer and sunglasses outdoors',
  },
};

export const SKILL_GROUPS = [
  {
    title: 'Backend & APIs',
    items: ['Node.js', 'Express', 'ASP.NET Core', 'PHP', 'FastAPI'],
  },
  {
    title: 'Frontend & Web',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Data & Languages',
    items: ['Python', 'C#', 'SQL', 'MySQL', 'SQL Server', 'DBMS'],
  },
  {
    title: 'Tools & CS Core',
    items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'OOP', 'Data Structures & Algorithms'],
  },
];

export const EDUCATION = [
  {
    period: '2026 – 2028 (Expected)',
    degree: 'M.Sc. in Computer Science',
    institution: 'MIT World Peace University (MIT-WPU), Pune',
    detail: 'Postgraduate focus on software systems, backend engineering, and structured data.',
  },
  {
    period: '2023 – 2026',
    degree: 'B.Sc. in Information Technology',
    institution: 'BMIIT, Uka Tarsadia University',
    detail: '8.63 / 10 CGPA (7.57 Final SGPA)',
  },
  {
    period: '2020 Higher Secondary',
    degree: '12th',
    institution: 'Shree K. B. Patel English Medium Higher Secondary School, Vyara',
    detail: '78.50 Percentage',
  },
  {
    period: '2018 Secondary School',
    degree: '10th',
    institution: 'Shree K. B. Patel English Medium Higher Secondary School, Vyara',
    detail: '57.26 Percentage',
  },
];

export const LEADERSHIP = [
  {
    period: '2025 – 2026 · BMIIT',
    role: 'General Secretary',
    detail:
      'Represented the student body, coordinated across teams and faculty, and managed shared campus responsibilities.',
  },
  {
    period: '2024 – 2025 · BMIIT',
    role: 'Cultural Head & Class Representative (CR)',
    detail: 'Organized cultural programming and acted as a liaison between students and faculty.',
  },
  {
    period: 'Campus ambassadors & coordination',
    role: 'NSS Ambassador · NEP Ambassador · Campus Transportation Coordinator',
    detail:
      'Supported National Service Scheme outreach, National Education Policy initiatives, and student transportation logistics.',
  },
  {
    period: '2020 – 2023 · Bicycle Showroom',
    role: 'Salesman',
    detail:
      'Assisted customers with product selection, handled showroom sales, and managed day-to-day customer service.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'sciclone-digital-brain',
    title: 'Building a Digital Second Brain, SciClone 2K24 — Uka Tarsadia University',
    issuer: 'Chhotubhai Gopalbhai Patel Institute of Technology, UTU',
    date: '13 Sept 2024',
    image: '/assets/certificates/sciclone-2k24-digital-second-brain.jpg',
  },
  {
    id: 'udemy-oracle-dba',
    title: 'Oracle DBA 11g/12c - Database Administration for Junior DBA — Udemy',
    issuer: 'Udemy · Amarnath Reddy',
    date: '17 Sept 2025',
    image: '/assets/certificates/udemy-oracle-dba-junior-dba.jpg',
  },
  {
    id: 'tecxplore-convocraft',
    title: 'ConvoCraft (Chatbot), TecXplore 3.0 — Uka Tarsadia University',
    issuer: 'Asha M. Tarsadia Institute of Computer Science and Technology, UTU',
    date: '18–20 Feb 2026',
    image: '/assets/certificates/tecxplore-convocraft-chatbot.jpg',
  },
  {
    id: 'codechef-advanced-java',
    title: 'Advanced Java — CodeChef',
    issuer: 'CodeChef Pro',
    date: '8 Oct 2026',
    image: '/assets/certificates/codechef-advanced-java.jpg',
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity — Cisco Networking Academy',
    issuer: 'Cisco Networking Academy · EdCreate Foundation',
    date: '25 Nov 2026',
    image: '/assets/certificates/cisco-introduction-to-cybersecurity.jpg',
  },

];

export const PERSONAL_NOTE =
  'Outside coursework and software projects, I spend my free time cycling, listening to music, and travelling.';

