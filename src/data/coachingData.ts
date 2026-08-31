export interface Course {
  id: string;
  classLevel: 'Class 9' | 'Class 11' | 'Class 12';
  title: string;
  badge: string;
  description: string;
  duration: string;
  batchType: string;
  subjects: string[];
  features: string[];
  topics: string[];
  target: string;
  popular?: boolean;
}

export interface AcademicTopic {
  id: string;
  title: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics' | 'Science';
  category: 'Physics' | 'Chemistry' | 'Physical' | 'Organic' | 'Inorganic' | 'Mechanics' | 'Electrodynamics';
  classLevel: 'Class 9' | 'Class 11' | 'Class 12' | 'All';
  icon: string;
  description: string;
  keyConcepts: string[];
  boardWeightage: string;
  sampleFormula: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  school: string;
  score: string;
  year: string;
  comment: string;
  rating: number;
  avatar: string;
  tag: string;
}

export interface Topper {
  id: string;
  name: string;
  score: string;
  percentile?: string;
  school: string;
  board: 'CBSE' | 'ICSE';
  year: string;
  avatar: string;
  quote: string;
  isDemo?: boolean;
}

export interface StudyResource {
  id: string;
  title: string;
  subject: string;
  classLevel: 'Class 9' | 'Class 11' | 'Class 12' | 'All';
  category: 'Notes' | 'Worksheets' | 'Practice Sheets' | 'Question Bank' | 'Numericals' | 'Previous Year Questions' | 'Revision Maps' | 'Formula Sheets' | 'NCERT Solutions' | string;
  fileSize: string;
  pages: number;
  downloadCount: string;
  description: string;
  keyPoints: string[];
  isFeatured?: boolean;
}

export const INSTITUTE_INFO = {
  name: 'Rahul Coaching Classes',
  shortName: 'RCC Agra',
  tagline: 'Pioneer In Quality Education',
  founder: 'Rahul Sir',
  founderTitle: 'Senior Academic Mentor',
  founderSubtitle: '30+ Years of Inspiring Academic Excellence',
  phone: '7060000077',
  displayPhone: '+91 7060000077',
  whatsappNumber: '917060000077',
  email: 'admissions@rahulchemistryagra.com',
  address: '75 Laxmi Palace Phase-1, Deori Road, Agra – 282001',
  city: 'Agra',
  state: 'Uttar Pradesh',
  pincode: '282001',
  mapsDirectionUrl: "https://www.google.com/maps/search/Rahul's%20Coaching%20Classes/@27.1372013092041,78.02045440673828,17z?hl=en",
  googleRating: '4.9',
  reviewCount: '580+',
  timings: 'Monday – Saturday: 5:00 AM – 9:00 PM | Sunday: 8:00 AM – 1:00 PM',
  timingsWeekdays: '5:00 AM – 9:00 PM',
  timingsSunday: '8:00 AM – 1:00 PM',
  stats: {
    studentsTaught: '5,000+',
    boardSuccess: '98%',
    topPerformers: '100+',
    yearsExperience: '30+',
    avgScore: '92.4%',
  },
  statsNumeric: {
    studentsTaught: 5000,
    boardSuccess: 98,
    topPerformers: 100,
    yearsExperience: 30,
  },
  defaultWhatsAppMessage: 'Hello Rahul Sir, I want admission inquiry and course details for Class 9/11/12.',
};

export const WHY_RCC_POINTS = [
  {
    id: 'exp',
    title: '30+ Years of Proven Excellence',
    desc: 'Unmatched pedagogical expertise in Agra, transforming thousands of learners into top academic and board performers.',
    icon: 'Award',
    accent: '#0B3D91',
  },
  {
    id: 'faculty',
    title: 'Best Expert Faculty',
    desc: 'Mentorship directly under Rahul Sir and senior subject experts revered across Agra for crystal-clear teaching.',
    icon: 'GraduationCap',
    accent: '#00C2A8',
  },
  {
    id: 'concept',
    title: 'Concept-Based Teaching',
    desc: 'Say goodbye to rote memorization. Master scientific principles, numerical derivations, and core formulas intuitively.',
    icon: 'Atom',
    accent: '#FFC107',
  },
  {
    id: 'batch',
    title: 'Small & Focused Batch Sizes',
    desc: 'Strictly limited student batches guaranteeing individual monitoring, personal feedback, and interactive discussions.',
    icon: 'Users',
    accent: '#0B3D91',
  },
  {
    id: 'tests',
    title: 'Regular Chapter & Mock Tests',
    desc: 'Weekly rigorous board-pattern assessments, detailed answer-sheet evaluations, and rank benchmarking.',
    icon: 'FileSpreadsheet',
    accent: '#00C2A8',
  },
  {
    id: 'doubts',
    title: 'Daily 1-on-1 Doubt Sessions',
    desc: 'Dedicated daily doubt clinics where no student leaves with an unsolved question or conceptual gap.',
    icon: 'HelpCircle',
    accent: '#FFC107',
  },
  {
    id: 'board-prep',
    title: 'NCERT & Board Exam Precision',
    desc: 'Comprehensive syllabus coverage, NCERT line-by-line decoding, numerical drills, and answer presentation techniques.',
    icon: 'BookOpenCheck',
    accent: '#0B3D91',
  },
  {
    id: 'results',
    title: 'Outstanding Result Track Record',
    desc: 'Consistent 90%+ and 95%+ scorers in CBSE & ICSE boards year after year from top Agra schools.',
    icon: 'TrendingUp',
    accent: '#00C2A8',
  },
];

export const COURSES: Course[] = [
  {
    id: 'class-9',
    classLevel: 'Class 9',
    title: 'Class 9 Foundation Program',
    badge: 'Foundation & Core Concepts',
    description: 'Build a rock-solid academic foundation in English, Mathematics, and Science with conceptual clarity, NCERT-focused preparation, regular tests, and homework support.',
    duration: '1-Year Full Curriculum (Weekly Structured Sessions)',
    batchType: 'Dedicated Morning & Evening Batches',
    target: 'CBSE & ICSE Class 9 Students',
    subjects: ['English', 'Mathematics', 'Science'],
    popular: false,
    features: [
      'Strong conceptual learning & NCERT-based preparation',
      'English: Grammar mastery, writing skills & reading comprehension',
      'Mathematics: Step-by-step problem solving & geometric proofs',
      'Science: Comprehensive Physics, Chemistry & Biology fundamentals',
      'Regular class tests & detailed answer evaluation',
      'Homework support & daily doubt-solving sessions',
      'Strong foundation for higher classes (10th, 11th & 12th)',
      'Personal attention with small batch sizes',
    ],
    topics: [
      'Mathematics: Number Systems, Polynomials & Coordinate Geometry',
      'Mathematics: Linear Equations in Two Variables & Lines/Angles',
      'Mathematics: Triangles, Quadrilaterals, Circles & Heron\'s Formula',
      'Mathematics: Surface Areas, Volumes & Statistics',
      'Science: Matter in Our Surroundings & Is Matter Around Us Pure',
      'Science: Atoms and Molecules & Structure of the Atom',
      'Science: Fundamental Unit of Life (Cell) & Tissues',
      'Science: Motion, Force, Laws of Motion, Gravitation & Work/Energy',
      'English: Tenses, Modals, Voice, Subject-Verb Agreement, Letter & Essay Writing',
    ],
  },
  {
    id: 'class-11',
    classLevel: 'Class 11',
    title: 'Class 11 Physics & Chemistry Mastery',
    badge: 'Core Concepts & Numericals',
    description: 'Master the fundamental concepts of Physics and Chemistry with intensive numerical practice, board-oriented preparation, and weekly assessments.',
    duration: '1-Year Full Curriculum (Weekly 4-5 Sessions)',
    batchType: 'Morning & Evening Batches Available',
    target: 'CBSE & ICSE Class 11 Students',
    subjects: ['Physics', 'Chemistry'],
    popular: false,
    features: [
      'Physics: Conceptual derivations, kinematics, thermodynamics & mechanics',
      'Chemistry: Physical, Organic & Inorganic Chemistry foundations',
      'Extensive numerical practice and step-by-step problem solving',
      'Board-oriented preparation strictly aligned with latest syllabus',
      'Concept-based learning eliminating rote memorization',
      'Weekly assessments and analytical progress reports',
    ],
    topics: [
      'Physics: Units, Measurements & Motion in a Straight Line/Plane',
      'Physics: Laws of Motion, Work, Energy & Power, System of Particles',
      'Physics: Gravitation, Mechanical Properties of Solids/Fluids & Thermodynamics',
      'Physics: Kinetic Theory, Oscillations & Waves',
      'Chemistry: Some Basic Concepts of Chemistry (Mole Concept)',
      'Chemistry: Structure of Atom, Periodicity & Chemical Bonding',
      'Chemistry: Chemical Thermodynamics & Equilibrium (Chemical/Ionic)',
      'Chemistry: Redox Reactions, Organic Principles & Hydrocarbons',
    ],
  },
  {
    id: 'class-12',
    classLevel: 'Class 12',
    title: 'Class 12 Board Excellence Program',
    badge: 'Most Popular • Target 95%+',
    description: 'Agra\'s premier board-oriented program for Class 12 Physics and Chemistry featuring practical-based learning, exhaustive PYQ practice, and revision sessions.',
    duration: 'Full Academic Year + Fast-Track Revision + Pre-Board Camps',
    batchType: 'Prime Slots (Evening & Weekend Special Batches)',
    target: 'CBSE & ICSE Class 12 Board Aspirants',
    subjects: ['Physics', 'Chemistry'],
    popular: true,
    features: [
      'Advanced Physics: Electrostatics, Magnetism, Optics & Modern Physics',
      'Advanced Chemistry: Reaction Mechanisms, Roadmaps, Kinetics & Coordination',
      'Rigorous Board exam preparation with line-by-line NCERT decoding',
      'Practical-based learning and conceptual experiment applications',
      'Previous year questions (PYQ) practice covering 10+ years',
      'Intensive revision sessions and full pre-board simulation tests',
    ],
    topics: [
      'Physics: Electrostatics, Capacitance & Current Electricity',
      'Physics: Moving Charges, Magnetism, EMI & Alternating Current',
      'Physics: Electromagnetic Waves, Ray Optics & Wave Optics',
      'Physics: Dual Nature of Radiation, Atoms, Nuclei & Semiconductor Electronics',
      'Chemistry: Solutions, Electrochemistry & Chemical Kinetics',
      'Chemistry: d- and f-Block Elements & Coordination Compounds',
      'Chemistry: Haloalkanes, Alcohols, Aldehydes, Ketones, Carboxylic Acids & Amines',
      'Chemistry: Biomolecules & Board Practical Exam Preparations',
    ],
  },
];

export const ACADEMIC_TOPICS: AcademicTopic[] = [
  {
    id: 'physics-optics',
    title: 'Ray Optics & Wave Optics',
    subject: 'Physics',
    category: 'Physics',
    classLevel: 'Class 12',
    icon: 'Zap',
    description: 'Total internal reflection, lens maker formula, prism dispersion, Young\'s double slit experiment derivations, and diffraction patterns.',
    keyConcepts: ['Lens Maker Formula', 'Prism Refraction', 'YDSE Fringe Width', 'Brewster Law & Polarization'],
    boardWeightage: '14 Marks (Optics Unit)',
    sampleFormula: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) \\quad \\& \\quad \\beta = \\frac{\\lambda D}{d}',
  },
  {
    id: 'physics-electro',
    title: 'Electrostatics & Current Electricity',
    subject: 'Physics',
    category: 'Physics',
    classLevel: 'Class 12',
    icon: 'Flame',
    description: 'Gauss law applications, electric potential, capacitor dielectrics, Kirchhoff laws, Wheatstone bridge, and drift velocity derivations.',
    keyConcepts: ['Gauss Theorem', 'Capacitance with Dielectric', 'Kirchhoff Voltage Law', 'Potentiometer/Meter Bridge'],
    boardWeightage: '16 Marks',
    sampleFormula: '\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0} \\quad \\& \\quad I = n A e v_d',
  },
  {
    id: 'chem-organic',
    title: 'Organic Reaction Mechanisms',
    subject: 'Chemistry',
    category: 'Organic',
    classLevel: 'Class 12',
    icon: 'Layers',
    description: 'SN1/SN2 mechanisms, electrophilic aromatic substitution, Aldol condensation, Cannizzaro reaction, Diazotization, and chemical distinguishing tests.',
    keyConcepts: ['SN1 vs SN2 Kinetics', 'Markovnikov Addition', 'Aldol & Cross Aldol', 'Iodoform & Lucas Tests'],
    boardWeightage: '28-33 Marks',
    sampleFormula: 'R-X + OH^- \\xrightarrow{\\text{SN2}} R-OH + X^- \\quad (\\text{Walden Inversion})',
  },
  {
    id: 'chem-physical',
    title: 'Electrochemistry & Chemical Kinetics',
    subject: 'Chemistry',
    category: 'Physical',
    classLevel: 'Class 12',
    icon: 'Timer',
    description: 'Nernst equation calculations, Kohlrausch law, Faraday electrolysis, zero and first order rate laws, and Arrhenius activation energy.',
    keyConcepts: ['Nernst Equation', 'Kohlrausch Law', '1st Order Integrated Rate Law', 'Arrhenius Eq (k = A e^{-E_a/RT})'],
    boardWeightage: '16-17 Marks',
    sampleFormula: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n} \\log Q \\quad \\& \\quad t_{1/2} = \\frac{0.693}{k}',
  },
  {
    id: 'physics-mechanics',
    title: 'Laws of Motion & Work-Energy',
    subject: 'Physics',
    category: 'Physics',
    classLevel: 'Class 11',
    icon: 'Compass',
    description: 'Free body diagrams, friction coefficients, conservation of momentum, work-energy theorem, and circular banking of roads.',
    keyConcepts: ['Newton Second Law (F=dp/dt)', 'Work-Energy Theorem', 'Conservation of Momentum', 'Banking of Roads'],
    boardWeightage: '10-12 Marks',
    sampleFormula: 'W_{\\text{net}} = \\Delta K = \\frac{1}{2} m v^2 - \\frac{1}{2} m u^2 \\quad \\& \\quad v_{\\text{max}} = \\sqrt{r g \\tan\\theta}',
  },
  {
    id: 'chem-bonding',
    title: 'Chemical Bonding & Hybridization',
    subject: 'Chemistry',
    category: 'Inorganic',
    classLevel: 'Class 11',
    icon: 'Network',
    description: 'VSEPR molecular shapes, MOT energy level diagrams, hybridization shortcuts (sp, sp², sp³, sp³d), and hydrogen bonding.',
    keyConcepts: ['VSEPR Shapes', 'Hybridization Shortcut', 'Bond Order & MOT', 'Dipole Moments'],
    boardWeightage: '8-9 Marks',
    sampleFormula: 'H = \\frac{1}{2}[V + M - C + A] \\quad \\& \\quad \\text{Bond Order} = \\frac{N_b - N_a}{2}',
  },
  {
    id: 'chem-mole',
    title: 'Mole Concept & Stoichiometry',
    subject: 'Chemistry',
    category: 'Physical',
    classLevel: 'Class 11',
    icon: 'Scale',
    description: 'Gram molecular mass, limiting reagent determination, molarity, molality, and volumetric titration numerical techniques.',
    keyConcepts: ['Avogadro Law', 'Limiting Reagent Calculation', 'Molarity & Molality', 'Empirical Formula'],
    boardWeightage: '7-8 Marks',
    sampleFormula: 'n = \\frac{\\text{Mass}}{\\text{Molar Mass}} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}',
  },
  {
    id: 'chem-inorganic',
    title: 'Coordination Compounds & d-Block',
    subject: 'Chemistry',
    category: 'Inorganic',
    classLevel: 'Class 12',
    icon: 'Dna',
    description: 'IUPAC naming of coordination complexes, Crystal Field Splitting (CFT), magnetic moments, and transition elements properties.',
    keyConcepts: ['Crystal Field Splitting (\\Delta_o)', 'Spectrochemical Series', 'Inner/Outer Orbital Complexes', 'Lanthanoid Contraction'],
    boardWeightage: '14 Marks',
    sampleFormula: '\\mu = \\sqrt{n(n+2)} \\text{ BM} \\quad \\& \\quad \\text{CFSE} = (-0.4 n_{t_{2g}} + 0.6 n_{e_g}) \\Delta_o',
  },
];

export const TOPPERS: Topper[] = [
  {
    id: 'res-1',
    name: 'Rahul Sharma',
    score: '96%',
    school: 'Delhi Public School (DPS), Agra',
    board: 'CBSE',
    year: 'CBSE Board Topper',
    avatar: 'boy-topper-medal',
    quote: 'The conceptual clarity provided by Rahul Sir and regular testing helped me secure 96% in board examinations.',
    isDemo: true,
  },
  {
    id: 'res-2',
    name: 'Priya Singh',
    score: '95%',
    school: 'St. Conrad\'s Inter College, Agra',
    board: 'CBSE',
    year: 'CBSE Board Topper',
    avatar: 'girl-glasses-chem',
    quote: 'Detailed numerical practice, formula sheets, and personal attention made physics and chemistry scoring subjects for me.',
    isDemo: true,
  },
  {
    id: 'res-3',
    name: 'Aditya Verma',
    score: '94%',
    school: 'St. Peter\'s College, Agra',
    board: 'ICSE',
    year: 'ISC Board Topper',
    avatar: 'boy-lab-coat',
    quote: 'Daily doubt-clearing sessions and mock exams simulated real exam conditions perfectly. Scored 94% with confidence.',
    isDemo: true,
  },
  {
    id: 'res-4',
    name: 'Sneha Gupta',
    score: '93%',
    school: 'Army Public School, Agra',
    board: 'CBSE',
    year: 'CBSE Board Merit',
    avatar: 'girl-star-student',
    quote: 'The step-by-step teaching methodology and structured notes simplified even the toughest derivations and equations.',
    isDemo: true,
  },
  {
    id: 'res-5',
    name: 'Ankit Kumar',
    score: '92%',
    school: 'St. Francis Convent, Agra',
    board: 'CBSE',
    year: 'CBSE Board Merit',
    avatar: 'student-winner',
    quote: 'Small batch size ensured sir monitored my progress weekly. The test series was instrumental in achieving 92%.',
    isDemo: true,
  },
  {
    id: 'res-6',
    name: 'Muskan Sharma',
    score: '91%',
    school: 'Queen Victoria Girls Inter College, Agra',
    board: 'CBSE',
    year: 'CBSE Board Merit',
    avatar: 'girl-glasses-chem',
    quote: 'Constant motivation, thorough NCERT coverage, and chapter-wise revision helped me excel in my examinations.',
    isDemo: true,
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Kavya Singhal',
    role: 'Class 12 CBSE Topper (98/100)',
    school: 'St. Conrad\'s Inter College, Agra',
    score: '98/100',
    year: 'Board Topper',
    comment: 'Rahul Coaching Classes completely changed my understanding of science and mathematics. The way concepts and numerical derivations are taught with easy memory hooks is unbelievable!',
    rating: 5,
    avatar: 'girl-glasses-chem',
    tag: 'Board 98%',
  },
  {
    id: 'rev-2',
    name: 'Devansh Khandelwal',
    role: 'Class 12 ICSE Student',
    school: 'St. Peter\'s College, Agra',
    score: '96/100',
    year: 'ISC Merit',
    comment: 'Best coaching in Agra. Concepts become crystal clear from the very first lecture. Sir pays personal attention to every single student during daily doubt sessions.',
    rating: 5,
    avatar: 'boy-topper-medal',
    tag: 'ISC 96%',
  },
  {
    id: 'rev-3',
    name: 'Ananya Bansal',
    role: 'Class 12 CBSE Student',
    school: 'DPS Agra',
    score: '97/100',
    year: 'CBSE 97%',
    comment: 'I scored 97 because of continuous faculty guidance, structured test series, and crisp formula sheets. RCC is the top place in Agra for disciplined academic growth.',
    rating: 5,
    avatar: 'girl-star-student',
    tag: 'CBSE 97%',
  },
  {
    id: 'rev-4',
    name: 'Dr. S. K. Gupta (Parent)',
    role: 'Father of Aryan Gupta (Class 12)',
    school: 'Parent Testimonial',
    score: '95/100',
    year: 'Parent Feedback',
    comment: 'As an educated parent, I observed how Rahul Sir mentors children. His discipline, weekly progress reporting, and sincere dedication to each student\'s academic growth is exemplary.',
    rating: 5,
    avatar: 'parent-gentleman',
    tag: 'Parent Review',
  },
  {
    id: 'rev-5',
    name: 'Tanmay Saxena',
    role: 'Class 11 Student',
    school: 'St. Francis Convent, Agra',
    score: 'Class Topper',
    year: 'Current Student',
    comment: 'Subjects felt overwhelming initially at school, but after attending RCC classes, Physics and Chemistry became my strongest scoring areas!',
    rating: 5,
    avatar: 'student-winner',
    tag: 'Class 11',
  },
];

export const STUDY_RESOURCES: StudyResource[] = [
  // Class 9 Resources
  {
    id: 'res-c9-eng-notes',
    title: 'Class 9 English Notes',
    subject: 'English',
    classLevel: 'Class 9',
    category: 'Notes',
    fileSize: '3.4 MB',
    pages: 18,
    downloadCount: '1,420+',
    isFeatured: true,
    description: 'Comprehensive chapter summaries, literary device analysis, character sketches, and key question-answers for Class 9 English.',
    keyPoints: ['Chapter-wise detailed summary', 'Poetic devices and themes', 'Important textbook & reference questions'],
  },
  {
    id: 'res-c9-eng-ws',
    title: 'Class 9 English Worksheets',
    subject: 'English',
    classLevel: 'Class 9',
    category: 'Worksheets',
    fileSize: '2.6 MB',
    pages: 14,
    downloadCount: '1,180+',
    isFeatured: false,
    description: 'Grammar practice worksheets (Tenses, Modals, Voice, Subject-Verb Agreement) and creative writing templates.',
    keyPoints: ['Grammar rule drills with answer keys', 'Formal letter & descriptive paragraph templates', 'Reading comprehension passages'],
  },
  {
    id: 'res-c9-math-notes',
    title: 'Class 9 Mathematics Notes',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    category: 'Notes',
    fileSize: '4.8 MB',
    pages: 26,
    downloadCount: '2,350+',
    isFeatured: true,
    description: 'NCERT concept notes with step-by-step theorem proofs, formulas, and solved illustrative examples across all chapters.',
    keyPoints: ['Number Systems & Polynomials formula list', 'Geometric theorems with clear diagrams', 'Surface areas & volume shortcut formulas'],
  },
  {
    id: 'res-c9-math-ps',
    title: 'Class 9 Mathematics Practice Sheets',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    category: 'Practice Sheets',
    fileSize: '3.9 MB',
    pages: 20,
    downloadCount: '1,920+',
    isFeatured: false,
    description: 'Graded problem sets ranging from basic NCERT drills to challenging HOTS (Higher Order Thinking Skills) questions.',
    keyPoints: ['Level-1 Basic & Level-2 Advanced problems', 'Step-wise marking solution hints', 'Mock unit test papers'],
  },
  {
    id: 'res-c9-sci-notes',
    title: 'Class 9 Science Notes',
    subject: 'Science',
    classLevel: 'Class 9',
    category: 'Notes',
    fileSize: '5.2 MB',
    pages: 32,
    downloadCount: '2,680+',
    isFeatured: true,
    description: 'Color-coded handwritten notes covering Physics, Chemistry, and Biology fundamentals with labeled diagrams.',
    keyPoints: ['Matter in Our Surroundings & Atomic structure', 'Motion equations derivation & Force laws', 'Cell & Tissue structure high-res diagrams'],
  },
  {
    id: 'res-c9-sci-qb',
    title: 'Class 9 Science Question Bank',
    subject: 'Science',
    classLevel: 'Class 9',
    category: 'Question Bank',
    fileSize: '4.5 MB',
    pages: 28,
    downloadCount: '2,150+',
    isFeatured: false,
    description: 'Chapter-wise question bank with assertion-reasoning questions, case study-based questions, and numerical practice.',
    keyPoints: ['Assertion & Reason MCQs', 'Case study-based science questions', 'Solved numericals on Gravitation & Motion'],
  },

  // Class 11 Resources
  {
    id: 'res-c11-phy-notes',
    title: 'Class 11 Physics Notes',
    subject: 'Physics',
    classLevel: 'Class 11',
    category: 'Notes',
    fileSize: '5.6 MB',
    pages: 34,
    downloadCount: '2,840+',
    isFeatured: true,
    description: 'In-depth conceptual notes covering Kinematics, Laws of Motion, Work-Energy, Gravitation, and Thermodynamics.',
    keyPoints: ['Mathematical derivations with step-by-step proofs', 'Free body diagram guidelines', 'Key definitions and SI units'],
  },
  {
    id: 'res-c11-phy-num',
    title: 'Class 11 Physics Numericals',
    subject: 'Physics',
    classLevel: 'Class 11',
    category: 'Numericals',
    fileSize: '4.1 MB',
    pages: 22,
    downloadCount: '2,410+',
    isFeatured: false,
    description: 'Exhaustive collection of solved numerical problems with shortcut methods and board exam format solutions.',
    keyPoints: ['Projectile motion & relative velocity problems', 'Friction & banking of roads numericals', 'Thermodynamic work & heat cycle drills'],
  },
  {
    id: 'res-c11-chem-notes',
    title: 'Class 11 Chemistry Notes',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    category: 'Notes',
    fileSize: '5.1 MB',
    pages: 30,
    downloadCount: '3,100+',
    isFeatured: true,
    description: 'Master notes for Physical, Inorganic, and Organic Chemistry with VSEPR shapes, MOT diagrams, and reaction charts.',
    keyPoints: ['Mole concept and stoichiometry master sheet', 'Hybridization and molecular orbital diagrams', 'Hydrocarbon reactions and IUPAC rules'],
  },
  {
    id: 'res-c11-chem-pq',
    title: 'Class 11 Chemistry Practice Questions',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    category: 'Practice Sheets',
    fileSize: '3.7 MB',
    pages: 18,
    downloadCount: '2,200+',
    isFeatured: false,
    description: 'Chapter-wise practice question bank with NCERT Exemplar problems, buffer calculations, and balancing redox reactions.',
    keyPoints: ['Redox titration and oxidation state problems', 'Equilibrium constant & pH buffer numericals', 'Organic conversions practice sets'],
  },

  // Class 12 Resources
  {
    id: 'res-c12-phy-notes',
    title: 'Class 12 Physics Notes',
    subject: 'Physics',
    classLevel: 'Class 12',
    category: 'Notes',
    fileSize: '6.4 MB',
    pages: 42,
    downloadCount: '4,250+',
    isFeatured: true,
    description: 'Board-focused comprehensive theory and derivations for Electrostatics, Magnetism, Optics, and Modern Physics.',
    keyPoints: ['Gauss Law, Kirchhoff Rules & AC Circuits derivations', 'Ray Optics (Lens Maker Formula, Prism) & YDSE', 'Semiconductors & Logic Gates summary'],
  },
  {
    id: 'res-c12-phy-pyq',
    title: 'Class 12 Physics Previous Year Questions',
    subject: 'Physics',
    classLevel: 'Class 12',
    category: 'Previous Year Questions',
    fileSize: '7.8 MB',
    pages: 50,
    downloadCount: '4,620+',
    isFeatured: true,
    description: '10-Year solved CBSE and ISC board questions classified by topic with step-wise official marking schemes.',
    keyPoints: ['Topic-wise categorized questions (1, 2, 3 & 5 markers)', 'High repetition derivation alerts', 'Case study & graph interpretation questions'],
  },
  {
    id: 'res-c12-chem-notes',
    title: 'Class 12 Chemistry Notes',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    category: 'Notes',
    fileSize: '5.8 MB',
    pages: 36,
    downloadCount: '4,890+',
    isFeatured: true,
    description: 'Handwritten master notes covering Solutions, Electrochemistry, Kinetics, Coordination, and all Organic Named Reactions.',
    keyPoints: ['50+ Board organic reaction mechanisms', 'Nernst equation & Kinetics numerical formulas', 'd- & f-block reasoning summary and CFT splitting'],
  },
  {
    id: 'res-c12-chem-pyq',
    title: 'Class 12 Chemistry Previous Year Questions',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    category: 'Previous Year Questions',
    fileSize: '8.2 MB',
    pages: 52,
    downloadCount: '5,120+',
    isFeatured: true,
    description: 'Previous 10 years chapter-wise solved board questions with reaction roadmaps and organic conversion blueprints.',
    keyPoints: ['A → B → C identification series questions', 'Chemical distinguishing tests bank (Lucas, Iodoform, Tollens)', 'Solutions and Electrochemistry numerical PYQs'],
  },
];

export const OFFICIAL_CBSE_RESOURCES = [
  {
    title: 'Official CBSE Senior Secondary Curriculum & Syllabus',
    url: 'https://cbseacademic.nic.in/curriculum_2026.html',
    desc: 'Download official syllabus, weightage distribution & practical guidelines.',
  },
  {
    title: 'CBSE Official Sample Question Papers & Marking Scheme',
    url: 'https://cbseacademic.nic.in/SQP_CLASSXII_2025_26.html',
    desc: 'Direct link to latest model question papers released by CBSE Board.',
  },
  {
    title: 'NCERT Official Digital Textbooks (Free e-Books)',
    url: 'https://ncert.nic.in/textbook.php',
    desc: 'Access official textbooks directly from the National Council of Educational Research & Training.',
  },
  {
    title: 'CISCE Official ISC & ICSE Curriculum & Specimen Papers',
    url: 'https://cisce.org/regulations-and-syllabuses-isc-2026/',
    desc: 'Official ICSE/ISC council syllabus, specimen papers & examination regulations.',
  },
];

export const FAQS = [
  {
    q: 'Which classes and subjects do you teach at Rahul Coaching Classes?',
    a: 'We offer specialized coaching for Class 9 (English, Mathematics & Science), Class 11 (Physics & Chemistry), and Class 12 (Physics & Chemistry) with comprehensive CBSE and ICSE syllabus coverage under expert mentorship.',
  },
  {
    q: 'What is the approach for Class 9 foundation coaching?',
    a: 'For Class 9, we focus on strong conceptual learning in English, Mathematics, and Science. Our structured program includes NCERT-based preparation, regular class tests, homework support, daily doubt sessions, and personal attention to build a firm foundation for higher classes.',
  },
  {
    q: 'Which education boards are covered in your curriculum?',
    a: 'We cater comprehensively to both CBSE and ICSE / ISC board students. Separate attention and study modules are provided matching each board\'s specific syllabus, question patterns, and marking schemes.',
  },
  {
    q: 'Do you provide printed study material, notes, and worksheets?',
    a: 'Yes! All enrolled students receive exclusive printed booklets, comprehensive colored revision notes, chapter-wise worksheets, formula sheets, and solved previous years\' question collections.',
  },
  {
    q: 'Are regular tests conducted to track student progress?',
    a: 'Absolutely. We conduct weekly chapter-end tests, regular unit tests, and rigorous full-syllabus simulation exams with detailed performance reports shared with parents.',
  },
  {
    q: 'How are doubt sessions handled if a student misses a concept?',
    a: 'Rahul Coaching Classes has dedicated daily 1-on-1 Doubt Sessions. Students can sit with faculty to resolve individual doubts, numerical difficulties, or recap missed topics freely.',
  },
  {
    q: 'What is the batch size, and are demo classes available?',
    a: 'We maintain strictly limited batch sizes to ensure personalized attention for every student. Free introductory demo sessions are available for prospective students before final enrollment.',
  },
  {
    q: 'How can I contact Rahul Coaching Classes for admissions?',
    a: 'You can directly call or WhatsApp us at 📞 7060000077, or visit our classroom center at 75 Laxmi Palace Phase-1, Deori Road, Agra – 282001. You can also fill out the online admission form on this website for an immediate callback.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Interactive Conceptual Classroom',
    category: 'Classroom',
    desc: 'Engaging lectures with active student interaction and visual learning',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-2',
    title: 'Annual Board Toppers Felicitation',
    category: 'Awards',
    desc: 'Honoring students scoring 90%+ and 95%+ in CBSE & ICSE Board exams',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-3',
    title: 'Dedicated 1-on-1 Doubt Clinic',
    category: 'Doubt Sessions',
    desc: 'Personalized attention ensuring zero conceptual ambiguity',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-4',
    title: 'Pre-Board Mock Examination Hall',
    category: 'Tests',
    desc: 'Real exam hall simulation with strict board environment',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=80',
  },
];

export const SAMPLE_NOTE_PREVIEW = {
  title: 'Physics & Chemistry – High-Yield Concept & Derivation Sheet',
  subtitle: 'Master Notes Excerpt by Rahul Sir & Senior Faculty',
  sections: [
    {
      heading: '1. Optics – Lens Maker Formula & Refraction Derivation (Physics)',
      content: 'Refraction at single spherical surface: (μ₂/v) - (μ₁/u) = (μ₂ - μ₁)/R\nApplying for thin lens with two surfaces in air (μ₁ = 1, μ₂ = μ):\n1/f = (μ - 1) [ (1/R₁) - (1/R₂) ]\n\nKey Board Alert:\n• For double convex lens: R₁ is positive (+), R₂ is negative (-).\n• For double concave lens: R₁ is negative (-), R₂ is positive (+).',
    },
    {
      heading: '2. Electrochemistry – Nernst Equation (Chemistry)',
      content: 'For a general redox reaction: aA + bB ⇌ cC + dD (involving n moles of electrons):\nE_cell = E°_cell - (0.0591 / n) * log₁₀( [C]^c * [D]^d / [A]^a * [B]^b )\n\nTip from Rahul Sir:\n• Pure solids and pure liquids have active mass = 1 (do not include in Q expression).\n• If E_cell > 0, reaction is feasible / spontaneous under given concentrations.',
    },
    {
      heading: '3. Relationship with Gibbs Free Energy (ΔG) & Equilibrium (K_c)',
      content: '• ΔG = -n * F * E_cell  (where F = 96,500 C/mol)\n• ΔG° = -n * F * E°_cell = -2.303 * R * T * log₁₀(K_c)\n• At equilibrium: E_cell = 0, therefore log₁₀(K_c) = (n * E°_cell) / 0.0591',
    },
    {
      heading: '4. Class 9 Science & Mathematics Foundation Focus',
      content: '• Mathematics: Master step-by-step proofs for Triangles and Polynomial factorization.\n• Science: Direct NCERT concept mastery for Laws of Motion (F=ma) and Atomic Structure.\n• Daily Doubt Solving & Regular Testing guarantee strong academic confidence.',
    },
  ],
};
