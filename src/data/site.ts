export const siteConfig = {
  name: 'Aditya Prasad',
  shortName: 'Aditya.',
  initials: 'AP',
  role: 'CSE (AI & ML) Student | Video Storyteller',
  college: 'Government Engineering College, Khagaria',
  session: '2025—2029',
  profileImage: '/aditya.png',
  email: 'adityaaryan3443@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/aditya-prasad-017587375',
    github: 'https://github.com/adityaaryan599',
    instagram: 'https://www.instagram.com/adityaaryan599',
  },
};

export const navItems = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Creative', '#creative'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
] as const;

export const skills = {
  Programming: ['C', 'Python · learning', 'Problem solving'],
  'Web development': ['HTML', 'CSS', 'JavaScript'],
  'Artificial intelligence': ['ML foundations', 'AI concepts', 'Data analysis'],
  'Tools & workflow': ['Git', 'GitHub', 'VS Code', 'Canva'],
  'Human skills': ['Communication', 'Teamwork', 'Leadership', 'Project management'],
};

export type Project = {
  slug: string;
  title: string;
  meta: string;
  fileLabel: string;
  tag: string;
  visualLabel: string;
  visualTitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: 'skillsync-frontend',
    title: 'SkillSync Frontend',
    meta: 'PROJECT · SIH IDEA',
    fileLabel: 'Repository-name-skillsync-frontend',
    tag: '01 / frontend · javascript',
    visualLabel: 'FRONTEND',
    visualTitle: 'SkillSync',
    description:
      'Our Smart India Hackathon project idea — a career growth platform frontend exploring how a skills-focused product can be structured and built for the web.',
    highlights: [
      'Frontend built with JavaScript',
      'Project code maintained on GitHub',
    ],
    tech: ['JavaScript', 'Frontend'],
    githubUrl:
      'https://github.com/adityaaryan599/Repository-name-skillsync-frontend',
    liveUrl: 'https://skillsync-ochre.vercel.app',
  },
  {
    slug: 'ai-website-competition-2026',
    title: 'AI Website Competition 2026',
    meta: 'PROJECT · WEBSITE',
    fileLabel: 'ai-website-competition-2026',
    tag: '02 / website · vite',
    visualLabel: 'WEBSITE',
    visualTitle: 'AI Website',
    description:
      'A JavaScript and Vite website project created for an AI website competition, focused on presenting an idea through a modern web experience.',
    highlights: [
      'Built with JavaScript and Vite',
      'Created as a competition website project',
    ],
    tech: ['JavaScript', 'Vite', 'Web'],
    githubUrl:
      'https://github.com/adityaaryan599/ai-website-competition-2026',
    liveUrl: 'https://ai-website-competition-2026.vercel.app',
  },
  {
    slug: 'pollution-control-awareness',
    title: 'Pollution Control Awareness Website',
    meta: 'PROJECT · SOCIAL IMPACT',
    fileLabel: 'pollution-control.html',
    tag: '03 / awareness · web',
    visualLabel: 'SOCIAL IMPACT',
    visualTitle: 'Pollution Control',
    description:
      'A web-based project created to spread awareness about pollution control, environmental protection, and sustainable practices.',
    highlights: [
      'Awareness-focused web pages',
      'Built with HTML and CSS',
    ],
    tech: ['HTML', 'CSS', 'Social impact'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: 'aditya-portfolio',
    title: 'Aditya Prasad — Digital Universe Portfolio',
    meta: 'PROJECT · PORTFOLIO',
    fileLabel: 'aditya-portfolio',
    tag: '04 / next.js · creative',
    visualLabel: 'PORTFOLIO',
    visualTitle: 'Digital Universe',
    description:
      'This portfolio: a Next.js and TypeScript site combining a Three.js hero scene, project showcase, and a creative studio for photography, videography and video editing work.',
    highlights: [
      'Next.js, React and TypeScript',
      'Three.js / React Three Fiber hero scene',
      'Creative reel and documentary showcase',
    ],
    tech: ['Next.js', 'TypeScript', 'Three.js', 'Framer Motion'],
    githubUrl: 'https://github.com/adityaaryan599/aditya-portfolio',
    liveUrl: null,
  },
];

export const creativeTools = [
  {
    name: 'CapCut',
    type: 'Video editing',
    description: 'Short-form editing, reels, transitions and social content.',
    icon: 'scissors',
  },
  {
    name: 'DaVinci Resolve',
    type: 'Currently learning',
    description: 'Exploring professional editing, colour and post-production.',
    icon: 'video',
  },
  {
    name: 'Canva',
    type: 'Design & posters',
    description: 'Posters, social creatives, layouts and event graphics.',
    icon: 'camera',
  },
  {
    name: 'PicsArt',
    type: 'Visual design',
    description: 'Creative photo manipulation and quick visual compositions.',
    icon: 'film',
  },
] as const;

export const creativeWorks = [
  {
    id: 1,
    title: 'Creative Reel 01',
    category: 'REEL',
    description: 'Short-form visual content and editing.',
    src: '/videos/reel-01.mp4',
    poster: '/images/posters/reel-01.jpg',
    duration: '0:30',
    url: 'https://www.instagram.com/reel/DT1tlsdAS5b/',
  },
  {
    id: 2,
    title: 'Creative Reel 02',
    category: 'REEL',
    description: 'Campus storytelling and short-form content.',
    src: '/videos/reel-02.mp4',
    poster: '/images/posters/reel-02.jpg',
    duration: '0:42',
    url: 'https://www.instagram.com/reel/DctYvmMJmVW/',
  },
  {
    id: 3,
    title: 'Creative Reel 03',
    category: 'REEL',
    description: 'Visual storytelling and social media content.',
    src: '/videos/reel-03.mp4',
    poster: '/images/posters/reel-03.jpg',
    duration: '0:11',
    url: 'https://www.instagram.com/reel/DcbhqU8JvsB/',
  },
  {
    id: 4,
    title: 'Creative Reel 04',
    category: 'REEL',
    description: 'Editing, pacing and visual storytelling.',
    src: '/videos/reel-04.mp4',
    poster: '/images/posters/reel-04.jpg',
    duration: '0:20',
    url: 'https://www.instagram.com/reel/DbsYTUVipPa/',
  },
  {
    id: 5,
    title: 'Creative Reel 05',
    category: 'REEL',
    description: 'Creative campus content and production.',
    src: '/videos/reel-05.mp4',
    poster: '/images/posters/reel-05.jpg',
    duration: '0:28',
    url: 'https://www.instagram.com/reel/DWQIpO8iSd2/',
  },
  {
    id: 6,
    title: 'Creative Reel 06',
    category: 'REEL',
    description: 'Short-form creative production.',
    src: '/videos/reel-06.mp4',
    poster: '/images/posters/reel-06.jpg',
    duration: '0:15',
    url: 'https://www.instagram.com/reel/DTV39OBDTPZ/',
  },
  {
    id: 7,
    title: 'Creative Reel 07',
    category: 'REEL',
    description: 'Visual content, editing and storytelling.',
    src: '/videos/reel-07.mp4',
    poster: '/images/posters/reel-07.jpg',
    duration: '0:48',
    url: 'https://www.instagram.com/reel/Daivd44uE1x/',
  },
];

export const documentary = {
  title: 'College Documentary',
  category: 'FEATURED DOCUMENTARY',
  description:
    'Films I have shot and edited — a 13-minute college documentary, a campus tour, and the TRIKSHA club film. Campus, people, moments, and the stories behind Government Engineering College, Khagaria.',
  teaser: '/videos/documentary-teaser.mp4',
  thumbnail: '/videos/documentary-thumbnail.jpg',
  url: 'https://www.instagram.com/reel/DYh3AB7v5ch/',
};

export const creativeRoles = [
  'Photography',
  'Videography',
  'Video editing',
  'Scripting',
  'Content creation',
  'Team management',
  'Event coverage',
];

export const journey = [
  ['01', 'Student', 'where it all starts'],
  ['02', 'Programming fundamentals', 'in progress'],
  ['03', 'Web development', 'in progress'],
  ['04', 'AI & Machine Learning', 'in progress'],
  ['05', 'Real-world projects', 'in progress'],
  ['06', 'Innovation', 'next chapter loading…'],
] as const;

export const education = [
  {
    title: 'Bachelor of Technology',
    year: '2025—2029',
    line: 'CSE · Artificial Intelligence & Machine Learning',
    school: 'Government Engineering College, Khagaria',
  },
  {
    title: 'Class 12',
    year: '2024',
    line: 'CBSE',
    school: 'Park Mount Public School, Danapur',
  },
  {
    title: 'Class 10',
    year: '2022',
    line: 'CBSE',
    school: 'Green Point Academy, West Bengal',
  },
];
