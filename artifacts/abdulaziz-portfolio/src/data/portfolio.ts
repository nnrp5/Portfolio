export const portfolio = {
  identity: {
    name: 'Abdulaziz Ali Hamada',
    initials: 'AA',
    field: 'Information Technology',
    location: 'Kuwait',
    headline: 'Building ideas into digital experiences.',
    introduction:
      'I’m an IT student passionate about programming, software development and building practical digital solutions. Currently developing my programming skills and working towards becoming an IT professional.',
  },
  about: {
    university: 'Arab Open University (AOU)',
    location: 'Kuwait',
    interests: [
      'Software engineering',
      'Programming',
      'Problem-solving',
      'Practical projects',
      'Continuous learning',
    ],
  },
  skills: ['Python', 'Java', 'Software Engineering', 'Web Development'],
  projects: [
    {
      name: 'CLARIO',
      category: 'WEB-BASED FINTECH · PORTFOLIO PROJECT',
      description: 'A web-based FinTech project included in my portfolio.',
      stack: [] as string[],
      preview: '',
      url: 'https://clario-project.vercel.app/',
    },
    {
      name: 'NOIR COFFEE',
      category: 'SPECIALTY COFFEE E-COMMERCE · PORTFOLIO PROJECT',
      description: 'A specialty coffee e-commerce website built as a portfolio project.',
      stack: [] as string[],
      preview: '',
      url: 'https://niro-coffee-shop.vercel.app/',
    },
  ],
  education: {
    degree: 'Bachelor of Information Technology',
    institution: 'Arab Open University (AOU)',
    location: 'Kuwait',
    expected: '2028',
  },
  certifications: [] as { name: string; issuer: string; date?: string }[],
  currentlyLearning: ['JavaScript'],
  contact: {
    email: 'AbdulazizAlhamada.personal@outlook.com',
    linkedin: 'https://www.linkedin.com/in/abdulaziz-alhamada-0438473b3?',
    github: 'nnrp5',
    phone: '+965 50205073',
    githubUrl: 'https://github.com/nnrp5',
  },
};
