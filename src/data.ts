import { Project, Experience, Education, Certificate, SkillCategory } from './types';

// @ts-ignore
import tradeMateImg from './assets/images/trade_mate_mockup_1783862541568.jpg';
// @ts-ignore
import propfirmReviewsImg from './assets/images/propfirm_reviews_mockup_1783862560322.jpg';
// @ts-ignore
import businessAiImg from './assets/images/business_ai_mockup_1783862580017.jpg';
// @ts-ignore
import gta6PortalImg from './assets/images/gta6_portal_mockup_1783862595605.jpg';
// @ts-ignore
import vitaloomStoreImg from './assets/images/vitaloom_store_mockup_1783862610662.jpg';
// @ts-ignore
import hrmsConsoleImg from './assets/images/hrms_console_mockup_1783862626070.jpg';
// @ts-ignore
import ecoEcommerceImg from './assets/images/eco_ecommerce_mockup_1783862643932.jpg';

export const personalInfo = {
  name: 'Ossama Majid',
  title: 'Full Stack & MERN Developer',
  roles: [
    'Frontend Developer',
    'MERN Stack Developer',
    'React.js Engineer',
    'Next.js Developer',
    'Full Stack Web Developer'
  ],
  location: 'Lahore, Pakistan',
  email: 'osamamajid143@gmail.com',
  phone: '+92 320 0410250',
  github: 'https://github.com/Ossamamajid143',
  linkedin: 'https://www.linkedin.com/in/ossama-majid-431779308/',
  twitter: 'https://x.com/osamaxmajid',
  summary: 'Creative Full Stack Developer specializing in React, Next.js, and the MERN stack. Proven track record of building high-performance enterprise applications, automated HRMS portals, dynamic trading platforms, and AI-integrated portals. Expert in craft-centered, glassmorphic UI engineering, role-based security, and optimal API integrations.'
};

export const experiences: Experience[] = [
  {
    role: 'Full-Stack Developer',
    company: 'Xnerds Solutions',
    period: '07/2025 – Present',
    projects: ['HRMS', 'Trade-Mate', 'Propfirm Reviews'],
    responsibilities: [
      'Architected and implemented fine-grained role-based access control systems with robust multi-layered session validation.',
      'Designed scalable database schemas with PostgreSQL and handled low-latency queries using Drizzle ORM.',
      'Developed high-fidelity, interactive dashboards for trading metrics and reviews.',
      'Integrated secure JWT-based stateless authentication flow with token rotation.',
      'Deployed application services on AWS, securing performance optimizations and high availability.'
    ],
    highlights: [
      'Designed end-to-end Enterprise HRMS portal used by company teams.',
      'Created real-time trade monitoring features with low UI latency.',
      'Pioneered full clean architecture layers across server-side handlers.'
    ]
  },
  {
    role: 'Web Developer',
    company: 'Xnerds Solutions',
    period: '05/2025 – 07/2025',
    projects: ['Eco eCommerce Store', 'Business Intelligence Dashboard', 'GTA-6 AI Hub'],
    responsibilities: [
      'Engineered interactive, responsive, and search-optimized web experiences using React, Next.js, and Tailwind CSS.',
      'Created hybrid mobile views and tested components using React Native and Expo.',
      'Integrated complex third-party REST APIs for inventory management and automated business insights.',
      'Optimized asset loading and state management in high-traffic applications.'
    ],
    highlights: [
      'Built a rich interactive visual analytics panel for business metrics.',
      'Developed responsive premium layouts with fluid transitions and custom themes.'
    ]
  },
  {
    role: 'MERN Stack Intern',
    company: 'IFFA Tech',
    period: '02/2025 – 04/2025',
    projects: ['Internal Systems', 'Mobile Prototypes'],
    responsibilities: [
      'Built reusable frontend UI components adhering to modular, clean code standards.',
      'Created and documented robust REST APIs in Node.js and Express.',
      'Assisted in implementing client-side states with React Router and Context APIs.',
      'Participated in sprint planning, code reviews, and structural layout design.'
    ],
    highlights: [
      'Authored over 40+ modular reusable components used across several core projects.',
      'Streamlined development processes by creating clean template APIs.'
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'trade-mate',
    title: 'Trade Mate',
    subtitle: 'Premium Brokerage & Trading Platform',
    description: 'A high-interaction financial portfolio hub displaying real-time trading metrics, transaction registries, and optimized interactive analytics.',
    tech: ['React', 'JavaScript', 'Context API', 'Recharts', 'Tailwind CSS'],
    features: [
      'Real-time asset value and transaction tracking panels',
      'Memoized visual chart displays preserving continuous 60 FPS rendering',
      'Dynamic layout adjustments with adaptive sidebar architectures'
    ],
    responsibilities: [
      'Engineered reusable layout components and memoized chart cards.',
      'Managed custom state contexts optimizing state re-renders.',
      'Integrated third-party brokerage APIs securely.'
    ],
    challenges: 'Avoiding screen flickers or UI frame drops during massive ticker stream updates.',
    solutions: 'Utilized React memoization techniques, debounced state transitions, and isolated charting widgets.',
    tag: 'Frontend',
    githubUrl: 'https://github.com/Ossamamajid143/Trade-Mate',
    mockUrl: 'https://trade-mate-brokerage.vercel.app',
    imageUrl: tradeMateImg
  },
  {
    id: 'propfirm-reviews',
    title: 'PropFirm Reviews',
    subtitle: 'AI-Powered Evaluation Hub',
    description: 'A cutting-edge platform utilizing advanced Gemini AI to summarize daily reviews and evaluate prop firm architectures automatically.',
    tech: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
    features: [
      'On-demand AI-simulated review evaluations',
      'Dynamic feedback summaries across 10,000+ data blocks',
      'Custom responsive review filters and scoring matrices'
    ],
    responsibilities: [
      'Pioneered full server-side proxy handlers connecting client-facing inputs to Gemini AI.',
      'Created responsive grid layouts displaying reviews.',
      'Configured automated database sessions in MongoDB.'
    ],
    challenges: 'Handling rate limits and latency variances of the LLM generator gracefully in production.',
    solutions: 'Engineered client-side loaders, implemented request retries, and configured intelligent server caching.',
    tag: 'AI Integration',
    githubUrl: 'https://github.com/Ossamamajid143/PropFirm-Reviews',
    mockUrl: 'https://propfirm-reviews.ai',
    imageUrl: propfirmReviewsImg
  },
  {
    id: 'business-ai-dashboard',
    title: 'Business AI Dashboard',
    subtitle: 'Next-Gen Business Intelligence & Analytics',
    description: 'An analytical web panel aggregating data streams into responsive dashboards, custom metrics lists, and interactive widgets.',
    tech: ['React', 'Tailwind CSS', 'Recharts', 'REST API', 'Gemini API'],
    features: [
      'Interactive charts and data filters with single-click reports',
      'Responsive layouts fitting all display devices smoothly',
      'Real-time pipeline monitoring dials'
    ],
    responsibilities: [
      'Authored custom Recharts adapters formatting raw REST feeds dynamically.',
      'Styled flexible widgets with precise spacing and white spaces.',
      'Implemented dark-theme compatibility with custom palettes.'
    ],
    challenges: 'Aggregating multiple structural APIs with differing payload types in real-time.',
    solutions: 'Built clean client-side formatting adaptors and decoupled rendering pipelines.',
    tag: 'Analytics',
    githubUrl: 'https://github.com/Ossamamajid143/Business-AI-Dashboard',
    mockUrl: 'https://business-ai-dashboard.vercel.app',
    imageUrl: businessAiImg
  },
  {
    id: 'gta6',
    title: 'GTA 6',
    subtitle: 'Futuristic Fan Community & AI Portal',
    description: 'An immersive community platform incorporating custom interactive world charts, real-time fan forums, and Gemini-powered roleplay helpers.',
    tech: ['Next.js', 'Tailwind CSS', 'Gemini API', 'Node.js', 'WebSockets'],
    features: [
      'Immersive dark-themed pages with interactive game map pointers',
      'AI character roleplay twin chat panels',
      'Live discussion streams and event updates'
    ],
    responsibilities: [
      'Constructed dark cyberpunk theme components with responsive elements.',
      'Designed custom websocket pipelines tracking live discussions.',
      'Integrated Gemini agent for community lore queries.'
    ],
    challenges: 'Crafting smooth, cinematic transition effects without degrading page load benchmarks.',
    solutions: 'Optimized motion animation layers and leveraged Hardware-Accelerated hardware transitions.',
    tag: 'AI & Gaming',
    githubUrl: 'https://github.com/Ossamamajid143/GTA6',
    mockUrl: 'https://gta6-ai-portal.vercel.app',
    imageUrl: gta6PortalImg
  },
  {
    id: 'vitaloom-store',
    title: 'Vitaloom Store',
    subtitle: 'IoT Health Wearable & Wellness Store',
    description: 'A high-end web store for premium smart bio-trackers and custom-designed medical IoT bands, complete with live telemetry simulations.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Redux Toolkit', 'Stripe API'],
    features: [
      'Interactive 3D wellness band slider interfaces',
      'Real-time simulated heartrate & Spo2 canvas widgets',
      'Smooth, high-conversion multi-step Stripe checkout wizard'
    ],
    responsibilities: [
      'Crafted premium glassmorphic dark interface layouts.',
      'Engineered client-side cart managers and payment integration wrappers.',
      'Designed fluid svg transition loaders.'
    ],
    challenges: 'Sustaining interactive, frame-perfect canvas drawing when compiling live telemetry data.',
    solutions: 'Utilized worker threads and requestAnimationFrame loops to isolate dashboard rendering tasks.',
    tag: 'E-commerce',
    githubUrl: 'https://github.com/Ossamamajid143/Vitaloom-Store',
    mockUrl: 'https://vitaloom-store.vercel.app',
    imageUrl: vitaloomStoreImg
  },
  {
    id: 'hrms',
    title: 'HRMS',
    subtitle: 'Enterprise Human Resource Management System',
    description: 'A comprehensive corporate management platform streamlining personnel onboarding, leave logging audits, and role-based permissions with a high-performance PostgreSQL backend.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'JWT'],
    features: [
      'Dynamic role-based UI rendering (Admin, Manager, Employee)',
      'High-speed database index queries under 50ms',
      'Automated request workflows and audit logging'
    ],
    responsibilities: [
      'Architected end-to-end database relations and schemas using Drizzle ORM.',
      'Engineered security middlewares filtering requests with multi-layered JWT validation.',
      'Crafted responsive visual dashboards with state-driven charts.'
    ],
    challenges: 'Sustaining sub-50ms query speeds on employee indexes during high concurrent request bursts.',
    solutions: 'Implemented advanced database query indexing, structured caching strategies, and efficient connection pooling.',
    tag: 'Full Stack',
    githubUrl: 'https://github.com/Ossamamajid143/HRMS',
    mockUrl: 'https://hrms-portal.corporate',
    imageUrl: hrmsConsoleImg
  },
  {
    id: 'eco-ecommerce',
    title: 'ECO eCommerce Platform',
    subtitle: 'Production Inventory & Retail App',
    description: 'An elegant, search-optimized web store carrying high-traffic item grids and interactive checkout wizards.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'REST API', 'MongoDB'],
    features: [
      'Fluid, retina-ready product grids and sliding gallery lists',
      'Optimized client-side state managers tracking carts',
      'Comprehensive search-optimized pages loading under 1.2 seconds'
    ],
    responsibilities: [
      'Constructed search-friendly metadata structures on Next.js pages.',
      'Authored highly reusable interactive cards and hover actions.',
      'Polished checkout steps with elegant input controls.'
    ],
    challenges: 'Minimizing load-time and avoiding cumulative layout shifts for media-heavy catalogs.',
    solutions: 'Deployed modern picture loaders, optimized tailwind utilities, and deferred non-essential script loads.',
    tag: 'E-commerce',
    githubUrl: 'https://github.com/Ossamamajid143/ECO-eCommerce',
    mockUrl: 'https://eco-store.app',
    imageUrl: ecoEcommerceImg
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 98 },
      { name: 'Redux Toolkit', level: 85 },
      { name: 'Zustand', level: 88 },
      { name: 'React Router', level: 92 }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express', level: 92 },
      { name: 'REST APIs', level: 95 },
      { name: 'JWT Security', level: 90 },
      { name: 'Drizzle ORM', level: 85 }
    ]
  },
  {
    category: 'Database & Cloud',
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'MongoDB', level: 90 },
      { name: 'AWS (S3/EC2)', level: 80 }
    ]
  },
  {
    category: 'Tools & Soft Skills',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Problem Solving', level: 95 },
      { name: 'API Integration', level: 96 },
      { name: 'Communication', level: 90 }
    ]
  }
];

export const certificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'SQL and Relational Databases 101',
    issuer: 'IBM Skills Network (Cognitive Class)',
    date: 'July 6, 2026',
    verificationUrl: 'https://courses.cognitiveclass.ai/certificates/dff5259422ce4665bf41ea710846d62e'
  },
  {
    id: 'cert-2',
    title: 'Connecting to MongoDB in Java',
    issuer: 'MongoDB, Inc',
    date: 'July 3, 2026',
    verificationUrl: 'https://university.mongodb.com/course_completion/'
  },
  {
    id: 'cert-3',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    date: '2026'
  },
  {
    id: 'cert-4',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: '2026'
  },
  {
    id: 'cert-5',
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: '2026'
  },
  {
    id: 'cert-6',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026'
  },
  {
    id: 'cert-7',
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: '2026'
  }
];

export const education: Education[] = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'Forman Christian College University',
    period: '2022 - 2026'
  },
  {
    degree: 'Intermediate in Computer Science (ICS)',
    institution: 'Forman Christian College',
    period: '2020 - 2022'
  },
  {
    degree: 'Matriculation (Computer Science)',
    institution: 'The Educators',
    period: '2018 - 2020'
  }
];

export const achievements = [
  'Successfully architected and deployed corporate HRMS portal reducing leave filing errors to 0%.',
  'Engineered trade analytics panel in Trade-Mate maintaining sub-second updates using state-of-the-art caching.',
  'Pioneered AI integration reviews system summarizing over 10,000 feedback data blocks daily.',
  'Reduced custom state re-render counts in Next.js applications by 45% using advanced profiling.',
  'Spearheaded modern responsive codebases for retail platforms boosting mobile organic conversions.'
];

export const philosophy = {
  philosophy: 'I believe in creating software that is architecturally clean, visually striking, and intensely satisfying to use. To me, code is not just instructions—it is a medium of creative design.',
  careerHighlights: 'Transitioning from building single-page react apps to architecting full-scale role-secured enterprise platforms integrated with AI. Over 3+ major systems successfully deployed.',
  techFocus: 'React/Next.js combined with Node/Express backends, Drizzle ORM, and database indexing. I specialize in designing glassmorphic, high-interaction designs that render at continuous 60 FPS.',
  whatIBuild: 'Complex Dashboards, SaaS Platforms, Automated Workflows, interactive 3D particle cards, and anything that demands next-level visual design paired with robust security backend servers.'
};
