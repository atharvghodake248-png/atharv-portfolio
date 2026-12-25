import awsDataEngineeringImg from '../assets/certificates/aws-data-engineering.webp';
import generativeAiAutomationImg from '../assets/certificates/generative-ai-automation.webp';
import tataDataVisualisationImg from '../assets/certificates/tata-data-visualisation.webp';
import pythonDevelopmentCodecImg from '../assets/certificates/python-development-codec.webp';
import nlpFeedbackAnalyzerImg from '../assets/certificates/nlp-feedback-analyzer.webp';
import siemensProjectManagerImg from '../assets/certificates/siemens-project-manager.webp';
import elevateLabsDataAnalystImg from '../assets/certificates/elevate-labs-data-analyst.webp';

export const personalInfo = {
  brand: 'ATHARV.',
  name: 'Atharv Mangesh Ghodake',
  shortName: 'Atharv',
  headline: 'Software Engineer | Data Analyst | Data Engineer | AI/ML Developer',
  roles: [
    'Software Engineer',
    'Data Analyst',
    'Data Engineer',
    'AI/ML Developer',
  ],
  location: 'Pune, Maharashtra, India',
  email: 'ghodakeatharv7@gmail.com',
  resumePath: './resume.pdf',
  intro:
    'I am a Computer Engineering student at VIT Pune passionate about building intelligent software solutions, data-driven applications, and AI-powered products. I enjoy transforming complex problems into practical, scalable, and user-friendly solutions.',
  statusBadge: 'B.Tech Computer Engineering · VIT Pune (2024–2028)',
  socials: {
    github: 'https://github.com/atharvghodake248-png',
    linkedin: 'https://www.linkedin.com/in/atharv-ghodake-868959312',
    leetcode: 'https://leetcode.com/u/Atharvghodake296/',
    email: 'mailto:ghodakeatharv7@gmail.com',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const achievementStrip = [
  { id: 'cgpa', numericValue: 9.03, decimals: 2, suffix: '', label: 'CGPA', sub: 'VIT Pune · Computer Engg.' },
  { id: 'internships', numericValue: 2, decimals: 0, suffix: '', label: 'Internship Experiences', sub: 'Data Analytics & Python Dev' },
  { id: 'projects', numericValue: 4, decimals: 0, suffix: '', label: 'Featured Projects', sub: 'AI/ML & Full-Stack' },
  { id: 'ieee', numericValue: 1, decimals: 0, suffix: '', label: 'Published IEEE Paper', sub: 'WorldSUAS 2026' },
];

export const aboutStats = [
  { label: 'CGPA', value: '9.03', sub: 'B.Tech Computer Engg.' },
  { label: 'Internship Experience', value: '2', sub: 'Data & Python Dev' },
  { label: 'Featured Projects', value: '4', sub: 'AI/ML & Full-Stack' },
  { label: 'IEEE Publication', value: '1', sub: 'WorldSUAS 2026' },
];

export const aboutHighlights = [
  'Software engineering with clean, scalable architecture',
  'Data analytics, exploratory analysis, and Power BI visualization',
  'Data engineering and ETL fundamentals with SQL & Python',
  'Machine learning, deep learning, and NLP pipelines',
  'Building real-world full-stack AI applications',
  'Academic research and industry internship experience',
];

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'from-blue-500 to-cyan-400',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    accent: 'from-cyan-400 to-blue-500',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    icon: 'BarChart3',
    accent: 'from-violet-500 to-blue-500',
    skills: ['Power BI', 'Excel', 'Pandas', 'NumPy', 'Data Visualization'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    accent: 'from-blue-500 to-indigo-500',
    skills: ['Flask', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'HardDrive',
    accent: 'from-indigo-500 to-cyan-500',
    skills: ['MySQL', 'SQLite', 'DBMS'],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    icon: 'BrainCircuit',
    accent: 'from-violet-500 to-cyan-400',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'Scikit-learn',
      'TensorFlow/Keras',
      'NLP',
      'BERT',
      'TF-IDF',
    ],
  },
  {
    id: 'engineering',
    title: 'Data Engineering',
    icon: 'Database',
    accent: 'from-cyan-500 to-teal-400',
    skills: ['ETL Fundamentals', 'Data Processing', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    accent: 'from-indigo-500 to-violet-500',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
];

export const experiences = [
  {
    id: 'codec-tech',
    role: 'Python Development Intern',
    company: 'Codec Technologies',
    period: 'August 2026 – September 2026',
    type: 'Internship',
    highlights: [
      'Developed a Fake News Detection System.',
      'Implemented TF-IDF, BERT, and hybrid models.',
      'Integrated machine learning models into Streamlit.',
      'Implemented prediction and confidence score functionality.',
      'Worked with NLP and model integration.',
    ],
    tags: ['Python', 'NLP', 'BERT', 'TF-IDF', 'Streamlit'],
  },
  {
    id: 'elevate-labs',
    role: 'Data Analyst Intern',
    company: 'Elevate Labs',
    period: 'June 2026 – August 2026',
    type: 'Internship',
    highlights: [
      'Performed data cleaning and preprocessing.',
      'Conducted exploratory data analysis.',
      'Used Python, SQL, Excel, and Pandas.',
      'Created interactive Power BI dashboards.',
      'Identified trends and actionable insights.',
    ],
    tags: ['Python', 'SQL', 'Excel', 'Pandas', 'Power BI'],
  },
];

export const projects = [
  {
    id: 'pulmocare',
    title: 'PulmoCare AI – Healthcare Platform',
    repoName: 'pulmocare-ai-healthcare-platform',
    category: 'AI Healthcare · Full-Stack',
    description:
      'An AI-powered healthcare platform featuring dedicated Admin, Doctor, and Patient dashboards with automated chest X-ray disease analysis.',
    problem:
      'Clinical workflows often separate diagnostic imaging tools from appointment scheduling, patient records, and patient guidance, slowing down pulmonary screening and follow-up care.',
    solution:
      'Built a unified full-stack platform with role-based Admin, Doctor, and Patient dashboards, integrating ConvNeXt and DenseNet PyTorch models for 15-class chest X-ray analysis alongside appointment management, prescriptions, and an AI wellness chatbot.',
    features: [
      'Chest X-ray disease analysis using ConvNeXt and DenseNet models (15 output classes)',
      'Role-based Admin, Doctor, and Patient dashboards',
      'Doctor appointment management, patient records, and prescriptions',
      'Integrated AI wellness chatbot powered by Groq API',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'PyTorch', 'SQL', 'REST APIs', 'Groq API'],
    github: 'https://github.com/atharvghodake248-png/pulmocare-ai-healthcare-platform',
    liveUrl: null,
  },
  {
    id: 'papermind',
    title: 'PaperMind – AI Research Paper Analyzer',
    repoName: 'Paper_Chatboat',
    category: 'RAG · NLP · Document AI',
    description:
      'An AI-powered research paper analysis application built on Retrieval-Augmented Generation for contextual Q&A and structured report generation.',
    problem:
      'Reviewing dense academic PDFs manually takes significant time when extracting key findings, answering specific questions, and compiling structured summaries.',
    solution:
      'Engineered a RAG-based document analysis pipeline using PyPDF, TF-IDF retrieval, and Llama 3 via Groq API inside a Flask application, complete with downloadable PDF reports generated via ReportLab.',
    features: [
      'PDF upload, document processing, and contextual question answering with Llama 3 via Groq API',
      'Automated research summaries and downloadable PDF reports via ReportLab',
      'Evaluated across 50 research papers with three evaluation metrics: 91%, 89%, and 87%',
    ],
    technologies: ['Python', 'Flask', 'RAG', 'Groq API', 'Llama 3', 'NLP', 'TF-IDF', 'PyPDF', 'ReportLab'],
    github: 'https://github.com/atharvghodake248-png/Paper_Chatboat',
    liveUrl: null,
  },
  {
    id: 'crop-disease',
    title: 'Crop Disease Detection System',
    repoName: '-Crop-Disease-Detection-System',
    category: 'Computer Vision · Deep Learning',
    description:
      'An AI-powered crop disease classification application that analyzes leaf images to deliver automated disease predictions.',
    problem:
      'Early identification of plant leaf diseases is critical for crop health, yet manual visual inspection is slow and error-prone without accessible diagnostic tools.',
    solution:
      'Developed an end-to-end computer vision pipeline using OpenCV preprocessing and a Convolutional Neural Network (CNN) built with TensorFlow/Keras, deployed in an interactive Streamlit web app.',
    features: [
      'Leaf image uploading and OpenCV-based preprocessing pipeline',
      'Convolutional Neural Network (CNN) classification with TensorFlow & Keras',
      'Interactive Streamlit interface for rapid automated predictions',
    ],
    technologies: [
      'Python',
      'Machine Learning',
      'Deep Learning',
      'CNN',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'NumPy',
      'Streamlit',
    ],
    github: 'https://github.com/atharvghodake248-png/-Crop-Disease-Detection-System',
    liveUrl: null,
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection System',
    repoName: 'fake-news-detection',
    category: 'NLP · Hybrid ML',
    description:
      'An interactive machine learning application that identifies potentially fake news using statistical and transformer-based NLP models.',
    problem:
      'Evaluating news credibility requires capturing both lexical patterns and deeper semantic context across diverse articles.',
    solution:
      'Implemented a hybrid NLP classification system combining TF-IDF + Logistic Regression with a PyTorch BERT model, surfacing real-time predictions and confidence scores in Streamlit.',
    features: [
      'TF-IDF + Logistic Regression and BERT-based classification pipelines',
      'Hybrid prediction model combining classical and deep NLP representations',
      'Real-time prediction and confidence scores in an interactive Streamlit UI',
    ],
    technologies: ['Python', 'Streamlit', 'TF-IDF', 'BERT', 'PyTorch', 'Logistic Regression', 'NLP'],
    github: 'https://github.com/atharvghodake248-png/fake-news-detection',
    liveUrl: null,
  },
];

export const currentlyLearning = [
  {
    id: 'java',
    title: 'Java Programming',
    focus: 'Object-oriented design, collections, and core backend fundamentals',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    focus: 'Problem solving on LeetCode across trees, graphs, dynamic programming, and complexity analysis',
  },
  {
    id: 'advanced-sql',
    title: 'Advanced SQL',
    focus: 'Window functions, CTEs, query optimization, and analytical aggregations',
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    focus: 'ETL pipeline architecture, data modeling, and scalable batch/stream processing concepts',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    focus: 'Production React interfaces, FastAPI/Flask services, and clean API integration',
  },
];

export const researchItems = [
  {
    id: 'ieee-worldsuas-2026',
    isFeaturedPublication: true,
    badge: 'IEEE Publication',
    title:
      'Clinical Data Analysis and Diabetes Risk Prediction with the help of Power BI: A Big Data Framework',
    authors: [
      'Atharv Ghodake',
      'Rutuja Devkar',
      'S. Sangve',
      'Divya Dhanwate',
      'Varsha Jadhav',
      'L. Deshpande',
    ],
    highlightedAuthor: 'Atharv Ghodake',
    conference:
      '2026 IEEE World Skills Conference on Universal Data Analytics and Sciences (WorldSUAS)',
    publicationDate: '1 September 2026',
    doi: '10.1109/WorldSUAS70880.2026.11767302',
    doiUrl: 'https://doi.org/10.1109/WorldSUAS70880.2026.11767302',
    corpusId: '295633486',
    description:
      'This research explores the application of Big Data analytics and Microsoft Power BI for clinical data analysis and diabetes risk prediction. It integrates patient profiles, blood glucose levels, BMI, blood pressure, and medical history into an analytical framework. It uses predictive analytics and interactive dashboards to identify diabetes risk patterns and support data-driven healthcare insights. The study uses 768 patient records.',
    tags: ['IEEE Xplore', 'Power BI', 'Big Data Analytics', 'Predictive Analytics', '768 Patient Records'],
  },
];

export const certifications = [
  {
    id: 'aws-data-eng',
    title: 'AWS Academy Graduate – Data Engineering',
    issuer: 'AWS Academy',
    year: '2026',
    category: 'Data Engineering',
    image: awsDataEngineeringImg,
    alt: 'AWS Academy Graduate Data Engineering Certificate of Completion issued to Atharv Ghodake on March 27, 2026',
    credentialUrl: 'https://www.credly.com/go/5Y9Y8IAN',
  },
  {
    id: 'vanderbilt-genai',
    title: 'Generative AI Automation',
    issuer: 'Vanderbilt University (Coursera)',
    year: '2026',
    category: 'Generative AI',
    image: generativeAiAutomationImg,
    alt: 'Generative AI Automation Specialization Certificate from Vanderbilt University on Coursera issued to Atharv Mangesh Ghodake on October 1, 2026',
    credentialUrl: 'https://coursera.org/verify/specialization/K3F7SX52SLYA',
  },
  {
    id: 'tata-forage',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata / Forage',
    year: '2026',
    category: 'Data Visualization',
    image: tataDataVisualisationImg,
    alt: 'Tata and Forage Data Visualisation Certificate of Completion issued to Atharv Ghodake on June 11, 2026',
    credentialUrl: null,
  },
  {
    id: 'codec-python',
    title: 'Python Development Training Program',
    issuer: 'Codec Technologies',
    year: '2026',
    category: 'Python Development',
    image: pythonDevelopmentCodecImg,
    alt: 'Codec Technologies Python Development Training Program Certificate of Completion issued to Atharv Mangesh Ghodake',
    credentialUrl: null,
  },
  {
    id: 'datatech-nlp',
    title: 'NLP Based Feedback Analyzer',
    issuer: 'The DataTech Labs',
    year: '2025',
    category: 'NLP & AI',
    image: nlpFeedbackAnalyzerImg,
    alt: 'The DataTech Labs Project Completion Certificate for NLP Based Feedback Analyzer issued to Atharv Ghodake on December 15, 2025',
    credentialUrl: null,
  },
  {
    id: 'elevate-labs-analyst',
    title: 'Data Analyst Internship Program',
    issuer: 'Elevate Labs',
    year: '2026',
    category: 'Data Analytics',
    image: elevateLabsDataAnalystImg,
    alt: 'Elevate Labs Data Analyst Internship Program Certificate of Completion issued to Atharv Mangesh Ghodake on August 23, 2026',
    credentialUrl: null,
  },
  {
    id: 'siemens-pm',
    title: 'Project Manager Job Simulation',
    issuer: 'Siemens / Forage',
    year: '2026',
    category: 'Project Management',
    image: siemensProjectManagerImg,
    alt: 'Siemens and Forage Project Manager Job Simulation Certificate of Completion issued to Atharv Ghodake on June 17, 2026',
    credentialUrl: null,
  },
];

export const education = {
  institution: 'Vishwakarma Institute of Technology (VIT), Pune',
  degree: 'B.Tech Computer Engineering (Software Engineering)',
  period: '2024–2028',
  cgpa: '9.03',
  location: 'Pune, Maharashtra, India',
};

export const academicAchievements = [
  {
    id: 'ssc-2022',
    level: 'SSC – 10th Standard',
    year: 'Batch 2022',
    institution: 'Subhash Vidya Mandir, Pimpalwandi, Taluka Junnar, District Pune',
    metricLabel: 'Percentage',
    metricValue: '93.40%',
    badge: 'School Rank 1',
    subtitle: 'Ranked 1st in School',
    type: 'school',
  },
  {
    id: 'hsc-2024',
    level: 'HSC – 12th Standard',
    year: 'Batch 2024',
    institution: 'Jai Hind Junior College, Kuran',
    metricLabel: 'Percentage',
    metricValue: '69%',
    badge: null,
    subtitle: null,
    type: 'college',
  },
  {
    id: 'mht-cet-2024',
    level: 'Entrance Examination',
    year: 'Year 2024',
    institution: 'Maharashtra Common Entrance Test (MHT-CET)',
    metricLabel: 'Score',
    metricValue: '94.13 Percentile',
    badge: 'Entrance Exam',
    subtitle: null,
    type: 'exam',
  },
];
