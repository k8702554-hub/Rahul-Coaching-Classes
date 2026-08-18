export interface Course {
  id: string;
  classLevel: 'Class 11' | 'Class 12';
  title: string;
  badge: string;
  description: string;
  duration: string;
  batchType: string;
  features: string[];
  topics: string[];
  target: string;
  popular?: boolean;
}

export interface ChemistryTopic {
  id: string;
  title: string;
  category: 'Physical' | 'Organic' | 'Inorganic';
  classLevel: '11th' | '12th' | 'Both';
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
}

export interface StudyResource {
  id: string;
  title: string;
  classLevel: 'Class 11' | 'Class 12' | 'All';
  category: 'Notes' | 'Formula Sheets' | 'PYQ Papers' | 'NCERT Solutions' | 'Revision Maps';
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
  tagline: 'Pioneer in Quality Education',
  founder: 'Rahul Sir',
  founderTitle: 'The Legend of Chemistry',
  founderSubtitle: '15+ Years of Inspiring Academic Excellence in Chemistry',
  phone: '7060000077',
  displayPhone: '+91 7060000077',
  whatsappNumber: '917060000077',
  email: 'admissions@rahulchemistryagra.com',
  address: '75, Laxmi Palace Devri Road, Phase 1, Agra, Uttar Pradesh 282001',
  city: 'Agra',
  state: 'Uttar Pradesh',
  pincode: '282001',
  mapsDirectionUrl: `https://www.google.com/maps/dir//RAHUL'S+COACHING+CLASSES+PIONEER+IN+QUALITY+EDUCATION,+75,+Laxmi+Palace+Devri+Road,+Phase+1,+Agra,+Uttar+Pradesh+282001/@27.1673225,77.9727932,13z/data=!4m17!1m8!3m7!1s0x39747152d8e6157d:0xb890dc6966da4d57!2sRAHUL'S+COACHING+CLASSES+PIONEER+IN+QUALITY+EDUCATION!8m2!3d27.137195!4d78.020503!15sChtyYWh1bCBjb2FjaGluZyBjbGFzc2VzIGFncmFaHSIbcmFodWwgY29hY2hpbmcgY2xhc3NlcyBhZ3JhkgEPY29hY2hpbmdfY2VudGVy4AEA!16s%2Fg%2F1hhl841lr!4m7!1m0!1m5!1m1!1s0x39747152d8e6157d:0xb890dc6966da4d57!2m2!1d78.020503!2d27.137195?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D`,
  googleRating: '4.9',
  reviewCount: '580+',
  timings: 'Monday – Saturday: 8:00 AM – 8:00 PM | Sunday: 9:00 AM – 2:00 PM (Doubt Clinic)',
  stats: {
    studentsTaught: '5,000+',
    boardSuccess: '98%',
    topPerformers: '100+',
    yearsExperience: '15+',
    avgScore: '92.4%',
  },
  statsNumeric: {
    studentsTaught: 5000,
    boardSuccess: 98,
    topPerformers: 100,
    yearsExperience: 15,
  },
  defaultWhatsAppMessage: 'Hello Rahul Sir, I want Class 11/12 Chemistry admission and free study material.',
};

export const WHY_RCC_POINTS = [
  {
    id: 'exp',
    title: '15+ Years of Proven Excellence',
    desc: 'Unmatched pedagogical expertise in Agra, transforming thousands of average learners into 95%+ board toppers.',
    icon: 'Award',
    accent: '#0B3D91',
  },
  {
    id: 'faculty',
    title: 'Best Chemistry Faculty',
    desc: 'Mentorship directly under Rahul Sir – widely revered across Agra for unmatched clarity and passion.',
    icon: 'GraduationCap',
    accent: '#00C2A8',
  },
  {
    id: 'concept',
    title: 'Concept-Based Teaching',
    desc: 'Say goodbye to rote memorization. Master electron shifts, 3D stereochemistry, and thermodynamic derivations intuitively.',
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
    title: 'Precision Board Exam Preparation',
    desc: 'Custom blueprint coverage, NCERT line-by-line decoding, derivation drills, and answer presentation techniques.',
    icon: 'BookOpenCheck',
    accent: '#0B3D91',
  },
  {
    id: 'results',
    title: 'Outstanding Result Track Record',
    desc: 'Consistent 95%+ scorers in CBSE & ICSE boards year after year from top Agra schools.',
    icon: 'TrendingUp',
    accent: '#00C2A8',
  },
];

export const COURSES: Course[] = [
  {
    id: 'class-11',
    classLevel: 'Class 11',
    title: 'Class 11 Comprehensive Chemistry Masterclass',
    badge: 'Foundation & Concepts',
    description: 'Build an invincible foundation in Physical, Organic, and Inorganic Chemistry tailored for CBSE, ICSE, and competitive foundations.',
    duration: '1-Year Full Curriculum (Weekly 4-5 Sessions)',
    batchType: 'Morning & Evening Batches Available',
    target: 'CBSE & ICSE Class 11 Students',
    popular: false,
    features: [
      '100% Comprehensive NCERT & ICSE Syllabus Coverage',
      'Physical Chemistry: In-depth numerical problem workshops',
      'Organic Chemistry: Fundamental reaction mechanisms & IUPAC nomenclature',
      'Inorganic Chemistry: Periodic trends, bonding & molecular structures',
      'Weekly Chapter-wise Unit Tests with Analytical Reports',
      'Exclusive Handwritten Colored Chemistry Revision Notes',
      'Regular Doubt Clearing Sessions with Rahul Sir',
    ],
    topics: [
      'Some Basic Concepts of Chemistry (Mole Concept)',
      'Structure of Atom & Quantum Mechanics',
      'Classification of Elements & Periodicity',
      'Chemical Bonding & Molecular Structure',
      'Chemical Thermodynamics & Energetics',
      'Equilibrium (Chemical & Ionic)',
      'Redox Reactions & Oxidation Numbers',
      'Organic Chemistry – Basic Principles & Techniques',
      'Hydrocarbons (Alkanes, Alkenes, Alkynes, Arenes)',
    ],
  },
  {
    id: 'class-12',
    classLevel: 'Class 12',
    title: 'Class 12 Board Target 95%+ Elite Program',
    badge: 'Most Popular • Board Special',
    description: 'Agra\'s premier flagship program engineered to maximize your Board exam score through rigorous revision, PYQ mastery, and exam craft.',
    duration: 'Full Academic Year + Fast-Track Revision + Pre-Board Crash Camps',
    batchType: 'Prime Slots (Evening & Weekend Special Batches)',
    target: 'CBSE & ICSE Class 12 Board Aspirants',
    popular: true,
    features: [
      'Complete Board Syllabus with Line-by-Line NCERT Decoding',
      'Special Organic Chemistry Mastery (Name Reactions, Roadmaps, Conversions)',
      '10+ Years Previous Year Questions (PYQs) Exhaustive Solved Series',
      '50+ High-Yield Board Pattern Sample Question Papers',
      'Physical Chemistry Numerical Formula Drills & Shortcuts',
      'Answer Presentation & Step-Marking Scoring Workshops',
      'Special Pre-Board Mock Exam Series matching actual board conditions',
      'Direct 24/7 WhatsApp Doubt Support with Rahul Sir',
    ],
    topics: [
      'Solutions & Colligative Properties',
      'Electrochemistry & Nernst Equation Drills',
      'Chemical Kinetics & Integrated Rate Laws',
      'd- and f-Block Elements & Lanthanoids',
      'Coordination Compounds & VBT/CFT Theories',
      'Haloalkanes and Haloarenes',
      'Alcohols, Phenols and Ethers',
      'Aldehydes, Ketones and Carboxylic Acids',
      'Amines & Diazonium Salts',
      'Biomolecules (Proteins, Carbohydrates, DNA/RNA)',
    ],
  },
];

export const CHEMISTRY_TOPICS: ChemistryTopic[] = [
  {
    id: 'mole',
    title: 'Mole Concept & Stoichiometry',
    category: 'Physical',
    classLevel: '11th',
    icon: 'Scale',
    description: 'Master gram molecular mass, limiting reagents, molarity, molality, and volumetric titrations with shortcut formulas.',
    keyConcepts: ['Avogadro Law', 'Empirical & Molecular Formula', 'Limiting Reagent', 'Molarity & Normality'],
    boardWeightage: '7-8 Marks',
    sampleFormula: 'n = \\frac{\\text{Mass}}{\\text{Molar Mass}} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}',
  },
  {
    id: 'bonding',
    title: 'Chemical Bonding & Hybridization',
    category: 'Inorganic',
    classLevel: '11th',
    icon: 'Network',
    description: 'VSEPR theory, MOT diagrams, hybridization shortcuts (sp, sp², sp³, sp³d), dipole moments, and hydrogen bonding.',
    keyConcepts: ['VSEPR Shapes', 'Hybridization Formula', 'Bond Order & MOT', 'Resonance Energy'],
    boardWeightage: '8-9 Marks',
    sampleFormula: 'H = \\frac{1}{2}[V + M - C + A]',
  },
  {
    id: 'thermo',
    title: 'Chemical Thermodynamics',
    category: 'Physical',
    classLevel: '11th',
    icon: 'Flame',
    description: 'Enthalpy, entropy, Gibbs free energy, Hess law cycles, spontaneity criteria, and adiabatic work derivations.',
    keyConcepts: ['First & Second Laws', 'Gibbs Helmholtz Eq.', 'Enthalpy of Reaction', 'Carnot Cycles'],
    boardWeightage: '8-10 Marks',
    sampleFormula: '\\Delta G = \\Delta H - T\\Delta S \\quad (\\Delta G < 0 \\text{ for Spontaneity})',
  },
  {
    id: 'electro',
    title: 'Electrochemistry & Nernst Eq.',
    category: 'Physical',
    classLevel: '12th',
    icon: 'Zap',
    description: 'Galvanic cells, standard electrode potentials, Nernst equation calculations, Kohlrausch law, and batteries.',
    keyConcepts: ['Nernst Equation', 'Kohlrausch Law', 'Faraday Laws of Electrolysis', 'Lead Storage Battery'],
    boardWeightage: '9-10 Marks',
    sampleFormula: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n} \\log Q',
  },
  {
    id: 'organic',
    title: 'Organic Chemistry & Mechanisms',
    category: 'Organic',
    classLevel: 'Both',
    icon: 'Layers',
    description: 'Reaction intermediates, carbocation rearrangements, SN1/SN2 mechanisms, electrophilic aromatic substitutions, name reactions.',
    keyConcepts: ['Electrophiles & Nucleophiles', 'Markovnikov Rule', 'Aldol & Cannizzaro', 'Diazotization'],
    boardWeightage: '28-33 Marks',
    sampleFormula: 'R-X + OH^- \\xrightarrow{\\text{SN2}} R-OH + X^- \\quad (\\text{Inversion of Config})',
  },
  {
    id: 'coordination',
    title: 'Coordination Compounds',
    category: 'Inorganic',
    classLevel: '12th',
    icon: 'Compass',
    description: 'IUPAC naming of complexes, Werner theory, Valence Bond Theory (inner/outer orbital), Crystal Field Splitting (CFT), isomerism.',
    keyConcepts: ['Crystal Field Splitting (\\Delta_o)', 'Spectrochemical Series', 'Optical & Geometrical Isomers'],
    boardWeightage: '7-8 Marks',
    sampleFormula: '\\text{CFSE} = (-0.4 n_{t_{2g}} + 0.6 n_{e_g}) \\Delta_o + mP',
  },
  {
    id: 'kinetics',
    title: 'Chemical Kinetics',
    category: 'Physical',
    classLevel: '12th',
    icon: 'Timer',
    description: 'Rate of reaction, zero and first order integrated rate laws, half life equations, Arrhenius activation energy graphs.',
    keyConcepts: ['Rate Constant Unit', '1st Order Integrated Law', 'Half Life (t_{1/2})', 'Arrhenius Equation'],
    boardWeightage: '7-8 Marks',
    sampleFormula: 'k = \\frac{2.303}{t} \\log \\frac{[A]_0}{[A]} \\quad \\& \\quad t_{1/2} = \\frac{0.693}{k}',
  },
  {
    id: 'biomolecules',
    title: 'Biomolecules & Polymers',
    category: 'Organic',
    classLevel: '12th',
    icon: 'Dna',
    description: 'Structure of glucose, fructose, peptide linkage in proteins, denaturation, nucleic acids, DNA/RNA differences, vitamins.',
    keyConcepts: ['Haworth Projections', 'Peptide Bond', 'DNA Double Helix', 'Essential Amino Acids'],
    boardWeightage: '7 Marks',
    sampleFormula: '\\text{Zwitterion}: \\text{H}_3\\text{N}^+-\\text{CH(R)}-\\text{COO}^-',
  },
];

export const TOPPERS: Topper[] = [
  {
    id: 'top-1',
    name: 'Aanya Sharma',
    score: '99 / 100 in Chemistry',
    school: 'Delhi Public School (DPS), Agra',
    board: 'CBSE',
    year: 'CBSE Board 2025',
    avatar: 'girl-glasses-chem',
    quote: 'Rahul Sir\'s organic reaction flowcharts and daily practice sheets made organic chemistry feel like child\'s play. Scored 99/100!',
  },
  {
    id: 'top-2',
    name: 'Rohan Agarwal',
    score: '98 / 100 in Chemistry',
    school: 'St. Peter\'s College, Agra',
    board: 'ICSE',
    year: 'ISC Board 2025',
    avatar: 'boy-topper-medal',
    quote: 'The level of conceptual depth in Physical Chemistry numericals is unmatched anywhere in Agra. Rahul Sir is truly a legend.',
  },
  {
    id: 'top-3',
    name: 'Priya Verma',
    score: '97 / 100 in Chemistry',
    school: 'St. Conrad\'s Inter College, Agra',
    board: 'CBSE',
    year: 'CBSE Board 2025',
    avatar: 'girl-star-student',
    quote: 'I used to fear Chemistry in Class 10. Rahul Sir changed my mindset completely within 2 months of joining Class 11.',
  },
  {
    id: 'top-4',
    name: 'Ayush Singhal',
    score: '98 / 100 in Chemistry',
    school: 'Army Public School, Agra',
    board: 'CBSE',
    year: 'CBSE Board 2024',
    avatar: 'boy-lab-coat',
    quote: 'The regular mock tests simulate exact board exam hall pressure. By the time final exams arrived, I finished paper in 2.5 hours.',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Kavya Singhal',
    role: 'Class 12 CBSE Topper (98/100)',
    school: 'St. Conrad\'s Inter College, Agra',
    score: '98/100',
    year: '2025 Batch',
    comment: 'Rahul Sir completely changed my understanding of Chemistry. His teaching style is exceptional. The way he breaks down complex organic reaction mechanisms with easy memory hooks is unbelievable!',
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
    year: '2025 Batch',
    comment: 'Best Chemistry coaching in Agra. Concepts become crystal clear from the very first lecture. Sir pays personal attention to every single student during doubt sessions.',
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
    year: '2024 Batch',
    comment: 'I scored 97 because of Rahul Sir\'s continuous guidance, structured test series, and crisp formula sheets. If you want 95+ in Chemistry, RCC is the only place in Agra.',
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
    comment: 'Chemistry in Class 11 felt overwhelming initially at school, but after attending Rahul Sir\'s classes, Physical and Inorganic Chemistry are my strongest scoring areas!',
    rating: 5,
    avatar: 'student-winner',
    tag: 'Class 11',
  },
];

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: 'res-1',
    title: 'Class 12 Complete Organic Chemistry Reaction Roadmaps',
    classLevel: 'Class 12',
    category: 'Revision Maps',
    fileSize: '4.2 MB',
    pages: 18,
    downloadCount: '3,450+',
    isFeatured: true,
    description: 'Master all named reactions, conversions, reagent cheat tables, and distinguishing tests in a single visual roadmap.',
    keyPoints: ['50+ Board Name Reactions', 'Step-by-step organic conversions', 'Lucas, Tollens, Fehling, Iodoform tests summary'],
  },
  {
    id: 'res-2',
    title: 'Class 12 Physical Chemistry Comprehensive Formula Book',
    classLevel: 'Class 12',
    category: 'Formula Sheets',
    fileSize: '2.8 MB',
    pages: 12,
    downloadCount: '2,890+',
    isFeatured: true,
    description: 'All formulas, SI units, standard constants, and solved numerical templates for Solutions, Electrochemistry & Kinetics.',
    keyPoints: ['Nernst Equation & Kohlrausch quick tables', 'First & Zero Order rate laws', 'Colligative properties shortcut formulas'],
  },
  {
    id: 'res-3',
    title: 'Class 11 Mole Concept & Chemical Bonding Master Notes',
    classLevel: 'Class 11',
    category: 'Notes',
    fileSize: '5.1 MB',
    pages: 24,
    downloadCount: '2,140+',
    isFeatured: false,
    description: 'Crystal clear handwritten notes explaining stoichiometry, VSEPR theory shapes, and molecular orbital diagrams.',
    keyPoints: ['Limiting reagent step-by-step guide', 'MOT configurations and bond order calculations', 'Hybridization shortcut matrix'],
  },
  {
    id: 'res-4',
    title: 'Class 12 Chemistry CBSE 10-Year Solved PYQs Collection',
    classLevel: 'Class 12',
    category: 'PYQ Papers',
    fileSize: '8.4 MB',
    pages: 45,
    downloadCount: '4,100+',
    isFeatured: true,
    description: 'Chapter-wise compilation of previous 10 years CBSE and ICSE board questions with official marking scheme solutions.',
    keyPoints: ['Question frequency analysis', 'Step-wise marking breakdown', 'High repetition question alerts'],
  },
  {
    id: 'res-5',
    title: 'Class 11 Thermodynamics & Equilibrium Handwritten Revision',
    classLevel: 'Class 11',
    category: 'Revision Maps',
    fileSize: '3.6 MB',
    pages: 16,
    downloadCount: '1,780+',
    isFeatured: false,
    description: 'Quick recap of enthalpy cycles, Gibbs energy conditions, Le Chatelier principle, and pH buffer calculations.',
    keyPoints: ['Hess Law solved examples', 'Buffer solution formulas', 'Solubility product (Ksp) numericals'],
  },
  {
    id: 'res-6',
    title: 'Class 12 Inorganic Chemistry (d & f Block, Coordination) Quick Notes',
    classLevel: 'Class 12',
    category: 'Notes',
    fileSize: '3.9 MB',
    pages: 20,
    downloadCount: '2,620+',
    isFeatured: false,
    description: 'High-scoring summary covering electronic configurations, color of transition ions, CFT splitting, and IUPAC nomenclature.',
    keyPoints: ['IUPAC rules for coordination complexes', 'Inner vs outer orbital complexes', 'Lanthanoid contraction consequences'],
  },
  {
    id: 'res-7',
    title: 'NCERT In-Text & Exemplar Selected Solutions (Class 11 & 12)',
    classLevel: 'All',
    category: 'NCERT Solutions',
    fileSize: '6.2 MB',
    pages: 38,
    downloadCount: '3,800+',
    isFeatured: false,
    description: 'Curated solutions to tricky NCERT conceptual reasoning problems that frequently appear in Board exams.',
    keyPoints: ['Reasoning type questions', 'Exemplar numericals with easy methods', 'Graph interpretation questions'],
  },
];

export const OFFICIAL_CBSE_RESOURCES = [
  {
    title: 'Official CBSE Class 12 Chemistry Curriculum (2025-26)',
    url: 'https://cbseacademic.nic.in/curriculum_2026.html',
    desc: 'Download official syllabus, weightage distribution & practical guidelines.',
  },
  {
    title: 'CBSE Official Sample Question Papers & Marking Scheme',
    url: 'https://cbseacademic.nic.in/SQP_CLASSXII_2025_26.html',
    desc: 'Direct link to latest model question papers released by CBSE Board.',
  },
  {
    title: 'NCERT Official Digital Chemistry Textbooks (Free e-Books)',
    url: 'https://ncert.nic.in/textbook.php',
    desc: 'Access official PDFs directly from the National Council of Educational Research & Training.',
  },
  {
    title: 'CISCE Official ISC Class 12 Chemistry Syllabus',
    url: 'https://cisce.org/regulations-and-syllabuses-isc-2026/',
    desc: 'Official ICSE/ISC council syllabus, specimen papers & examination regulations.',
  },
];

export const FAQS = [
  {
    q: 'Which classes and subjects do you teach at Rahul Coaching Classes?',
    a: 'We specialize exclusively in Chemistry for Class 11 and Class 12 students, ensuring 100% focused expertise and superior academic results under Rahul Sir\'s direct mentorship.',
  },
  {
    q: 'Which education boards are covered in your curriculum?',
    a: 'We cater comprehensively to both CBSE and ICSE / ISC board students. Separate attention and study modules are provided matching each board\'s specific syllabus, question patterns, and marking schemes.',
  },
  {
    q: 'Do you provide printed study material, notes, and formula books?',
    a: 'Yes! All enrolled students receive exclusive printed booklets, comprehensive colored handwritten revision notes, chapter-wise formula sheets, and solved previous years\' question collections curated personally by Rahul Sir.',
  },
  {
    q: 'Are regular tests conducted to track student progress?',
    a: 'Absolutely. We conduct weekly chapter-end tests, monthly cumulative unit tests, and rigorous full-syllabus Pre-Board simulation exams with detailed performance reports sent to parents.',
  },
  {
    q: 'How are doubt sessions handled if a student misses a concept?',
    a: 'Rahul Coaching Classes has a daily dedicated 1-on-1 Doubt Clinic. Students can sit with Rahul Sir to resolve individual doubts, numerical difficulties, or recap missed topics freely.',
  },
  {
    q: 'What is the batch size, and are demo classes available?',
    a: 'We maintain strictly limited batch sizes to ensure personalized attention for every student. Free introductory demo sessions are available for prospective students before final enrollment.',
  },
  {
    q: 'How can I contact Rahul Coaching Classes for admissions?',
    a: 'You can directly call or WhatsApp Rahul Sir at 📞 7060000077, or visit our classroom center at 75, Laxmi Palace Devri Road, Phase 1, Agra. You can also fill out the online admission form on this website for immediate callback.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Interactive Conceptual Classroom',
    category: 'Classroom',
    desc: 'Engaging molecular demonstrations with high student interaction',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-2',
    title: 'Annual Board Toppers Felicitation',
    category: 'Awards',
    desc: 'Honoring students scoring 95%+ in CBSE & ICSE Board exams',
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
  title: 'Electrochemistry – Nernst Equation & Electrochemical Cells (Sample Sheet)',
  subtitle: 'Handwritten Master Notes Excerpt by Rahul Sir',
  sections: [
    {
      heading: '1. Galvanic / Electrochemical Cell Setup (Daniel Cell)',
      content: 'Anode: Zn(s) → Zn²⁺(aq) + 2e⁻ (Oxidation occurs at negative electrode)\nCathode: Cu²⁺(aq) + 2e⁻ → Cu(s) (Reduction occurs at positive electrode)\nCell Representation: Zn(s) | Zn²⁺(1M) || Cu²⁺(1M) | Cu(s)\nStandard Cell Potential: E°cell = E°cathode - E°anode = +0.34V - (-0.76V) = +1.10 V',
    },
    {
      heading: '2. The Nernst Equation (At 298 K / 25°C)',
      content: 'For a general redox reaction: aA + bB ⇌ cC + dD (involving n moles of electrons):\nE_cell = E°_cell - (0.0591 / n) * log₁₀( [C]^c * [D]^d / [A]^a * [B]^b )\n\nTip from Rahul Sir:\n• Pure solids and pure liquids have active mass = 1 (do not include in Q expression).\n• If E_cell > 0, reaction is feasible / spontaneous under given concentrations.',
    },
    {
      heading: '3. Relationship with Gibbs Free Energy (ΔG) & Equilibrium (K_c)',
      content: '• ΔG = -n * F * E_cell  (where F = 96,500 C/mol)\n• ΔG° = -n * F * E°_cell = -2.303 * R * T * log₁₀(K_c)\n• At equilibrium: E_cell = 0, therefore log₁₀(K_c) = (n * E°_cell) / 0.0591',
    },
    {
      heading: '4. High-Yield Board Exam Alert (Frequently Asked in CBSE/ICSE)',
      content: 'Q: What happens to E_cell of Daniel Cell when external opposing voltage (V_ext) exceeds 1.10 V?\nAns by Rahul Sir: When V_ext > 1.10 V, the cell reverses direction! Electrons flow from Cu to Zn, current flows from Zn to Cu, and the galvanic cell behaves as an ELECTROLYTIC CELL.',
    },
  ],
};
