import { Project, Experience, Service, TechItem, Education, Certification } from './types';

export const FULL_NAME = "Lakshman Adhikari";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Apex Legends Mobile',
    description: 'Spearheaded the development and scaling of a 90-member QA team for Apex Legends Mobile, resulting in "Best User\'s Choice game of 2022" awards from Apple and Google.',
    techStack: ['Jira', 'PowerBI', 'Unity'],
    achievements: [
      'Scaled team to support 0.8M+ Daily Active Users',
      'Reduced test hours by 13% per season via optimized planning',
      'Zero QA-related rejections across platform certifications'
    ],
    role: 'Associate Development Manager',
    metrics: '0.8M+ DAU',
    image: 'https://i.ibb.co/Pv5gpcwm/apex-legends.jpg'
  },
  {
    id: '2',
    title: 'The Sims Freeplay',
    description: 'Orchestrated the delivery of 30+ updates across Apple & Google platforms with a 100% on-time completion rate.',
    techStack: ['Jira', 'Confluence'],
    achievements: [
      'Maintained a 0.5% high-impact bug escape rate',
      'Optimized test cases reducing execution time by 5%',
      'Coordinated global teams across USA, UK, and China'
    ],
    role: 'Quality Assurance Test Lead',
    metrics: '100% On-time Delivery',
    image: 'https://i.ibb.co/xtN9SM6K/the-sims.jpg'
  },
  {
    id: '3',
    title: 'Real Racing 3 Quality Initiative',
    description: 'Spearheaded QA efforts across high-fidelity racing simulation, identifying 33% of the total team issues.',
    techStack: ['Proprietary Engine', 'SQL', 'Mobile Testing'],
    achievements: [
      '75% of identified bugs classified as high/medium severity',
      'Conducted feature knowledge transfers for 25+ engineers',
      'Implemented innovative test strategies reducing time by 5%'
    ],
    role: 'QA Senior Specialist',
    metrics: '33% Issue Identification',
    image: 'https://i.ibb.co/Mkv4d2ck/real-racing-3.avif'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Project Planning & Delivery',
    description: 'Led cross-functional initiatives that improved sprint velocity by 20% and accelerated release timelines.',
    icon: 'Calendar'
  },
  {
    id: '2',
    title: 'Agile & Scrum Leadership',
    description: 'Enabled Agile teams across multiple regions, increasing delivery efficiency and reducing project bottlenecks.',
    icon: 'Activity'
  },
  {
    id: '3',
    title: 'Quality Assurance Strategy',
    description: 'Defined quality processes that contributed to the successful launch of award-winning titles, including Apex Legends Mobile.',
    icon: 'CheckCircle2'
  },
  {
    id: '4',
    title: 'AI-Assisted Delivery & Productivity',
    description: 'Actively expanding expertise in AI-powered tools and workflows to improve project delivery, software quality, and operational efficiency.',
    icon: 'Sparkles'
  },
  {
    id: '5',
    title: 'Risk & Issue Management',
    description: 'Proactively identified delivery risks, reducing production issues and supporting stable, on-time releases.',
    icon: 'AlertTriangle'
  },
  {
    id: '6',
    title: 'Team Leadership & Mentoring',
    description: 'Scaled and led a global QA organization from 5 to 90+ professionals, fostering high performance and collaboration.',
    icon: 'Users'
  },
  {
    id: '7',
    title: 'Process Improvement',
    description: 'Introduced standardized workflows that reduced testing effort by 15% while improving overall product quality.',
    icon: 'TrendingUp'
  },
  {
    id: '8',
    title: 'Data Analytics & Reporting',
    description: 'Developed Power BI dashboards and leveraged SQL to provide actionable insights for quality and delivery decisions.',
    icon: 'Database'
  },
  {
    id: '9',
    title: 'KPI & Dashboard Development',
    description: 'Built real-time reporting dashboards that improved project visibility and enabled data-driven decision-making.',
    icon: 'BarChart2'
  },
  {
    id: '10',
    title: 'Release & Quality Governance',
    description: 'Supported 100% successful Apple App Store and Google Play submissions through effective quality and compliance practices.',
    icon: 'ShieldCheck'
  },
  {
    id: '11',
    title: 'Cross-functional Stakeholder Management',
    description: 'Partnered with global Product, Engineering, Design and Development teams across North America, Europe, and Asia to deliver high-quality releases.',
    icon: 'Cpu'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Manpower Group',
    role: 'Associate Development Manager',
    years: '2017 - 2023',
    impact: [
      'Led 90-member QA team for Apex Legends Mobile, while overseeing QA delivery for Chillingo titles including Heroes of Dragon Age and Dungeon Keeper',
      'Restructured development into 4 specialized pods',
      'Reduced live issues by 15% via skill mapping programs'
    ],
    achievements: 'Secured "Best User\'s Choice game of 2022" awards from Apple & Google.'
  },
  {
    id: '2',
    company: 'Randstad N.V',
    role: 'Quality Assurance Test Lead',
    years: '2015 - 2017',
    impact: [
      'Spearheaded 30+ seasonal updates to mobile platforms',
      'Managed 3 cross-functional teams simultaneously',
      'Achieved 100% on-time project completion'
    ],
    achievements: 'Maintained a mere 0.5% high-impact bug escape rate.'
  },
  {
    id: '3',
    company: 'Electronic Arts (EA)',
    role: 'Quality Assurance Senior Specialist',
    years: '2010 - 2015',
    impact: [
      'Led QA efforts for NFS No Limits & Real Racing 3',
      'Identified 33% of the total team bugs',
      'Automated critical workflows in proprietary engines'
    ],
    achievements: 'Known for highest identification rate of high-severity bugs.'
  }
];

export const EDUCATION: Education[] = [
  {
    school: "Algoma University, Canada",
    degree: "Graduate in Project Management",
    years: "2023 - 2024"
  },
  {
    school: "CMR Institute of Technology",
    degree: "B.E. in Electronics & Telecommunication",
    years: "2005 - 2009"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "PMP Certification (In Progress)", year: "2024" },
  { name: "LambdaTest Test Automation", year: "2024" },
  { name: "Aha! Product Management", year: "2024" },
  { name: "Microsoft Copilot for Productivity", year: "2024" },
  { name: "Generative AI Professional", year: "2024" }
];

export const TECH_STACK: TechItem[] = [
  { name: 'Jira', category: 'tool' },
  { name: 'Confluence', category: 'tool' },
  { name: 'PowerBI', category: 'tool' },
  { name: 'TestRail', category: 'tool' },
  { name: 'Microsoft Project', category: 'tool' },
  { name: 'SQL', category: 'tool' },
  { name: 'PostgreSQL', category: 'tool' },
  { name: 'Selenium', category: 'tool' },
  { name: 'Claude Code', category: 'tool' },
  { name: 'Perplexity AI', category: 'tool' },
  { name: 'CI/CD', category: 'tool' },
  { name: 'Agile Scrum', category: 'tool' },
  { name: 'Gemini', category: 'tool' },
  { name: 'ChatGPT', category: 'tool' },
  { name: 'Co-pilot', category: 'tool' },
  { name: 'UAT', category: 'tool' },
  { name: 'Risk Management', category: 'tool' }
];
