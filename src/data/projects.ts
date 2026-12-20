export type Project = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  live?: string;
  featured: boolean;
  status: 'completed' | 'learning';
};

export const projects: Project[] = [
  {
    id: 'llm-learn-pipeline',
    name: 'LLM Learn Pipeline',
    description: 'An educational resource that explains how Large Language Models and tokens work.',
    longDescription:
      'A hands-on exploration of LLM internals focused on tokenization and how language models process text. Built as a self-directed AI learning project and deployed to Vercel, it serves as an accessible entry point for anyone wanting to understand the mechanics behind modern LLMs.',
    tech: ['Large Language Models', 'Tokenization', 'AI Fundamentals', 'Vercel'],
    github: 'https://github.com/thadidaniel-ctrl/LLM-LEARN-PIPELINE',
    live: 'https://llm-learn-pipeline.vercel.app',
    featured: true,
    status: 'completed',
  },
  {
    id: 'digital-detective-8083',
    name: 'The Digital Detective',
    description: 'A self-paced learning journey covering computer fundamentals, operating systems, Git, and computer networks.',
    longDescription:
      'An organized, mission-based curriculum covering computer fundamentals, operating systems, Git & version control, computer networking, and introductory AI. Each mission was completed and documented separately, reflecting a structured approach to systems-level learning and problem-solving.',
    tech: ['Python', 'Git & Version Control', 'Operating Systems', 'Computer Networks', 'AI'],
    github: 'https://github.com/thadidaniel-ctrl/digital-detective-8083',
    featured: true,
    status: 'learning',
  },
  {
    id: 'simple-dungeon-crawl',
    name: 'Simple Dungeon Crawl',
    description: 'A C++ dungeon crawl project demonstrating low-level programming and software engineering fundamentals.',
    longDescription:
      'A C++ project focused on game-loop logic and low-level programming. It demonstrates memory-conscious software engineering, algorithms, and clean code practices in a systems programming context.',
    tech: ['C++', 'Algorithms', 'Software Engineering'],
    github: 'https://github.com/thadidaniel-ctrl/SimpleDungeonCrawl',
    featured: true,
    status: 'completed',
  },
  {
    id: 'python-libs-13b',
    name: 'Python Libs 13b',
    description: 'A Python practice worksheet exploring standard library usage and core language concepts.',
    longDescription:
      'A focused Python learning project covering standard library modules and language fundamentals. Part of ongoing coursework to strengthen scripting and automation skills.',
    tech: ['Python', 'Scripting', 'Standard Library'],
    github: 'https://github.com/thadidaniel-ctrl/python-libs-13b',
    featured: false,
    status: 'learning',
  },
  {
    id: 'campuskart',
    name: 'Campuskart',
    description: 'A student e-commerce demo collaboration project.',
    longDescription:
      'A collaborative demo project exploring e-commerce fundamentals with a student focus, including product browsing and checkout-style workflows.',
    tech: ['Python', 'Web Development', 'Collaboration'],
    github: 'https://github.com/thadidaniel-ctrl/campuskart---1',
    featured: false,
    status: 'completed',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const openSourceContributions = [
  {
    org: 'zulip',
    description: 'Open-source team chat server and web application (Python).',
    url: 'https://github.com/zulip/zulip',
  },
  {
    org: 'Kolibri',
    description: 'Offline learning platform for universal education (Python, MIT).',
    url: 'https://github.com/learningequality/kolibri',
  },
  {
    org: 'eventyay',
    description: 'Open-source event management, ticketing, and check-ins platform (Python, Apache 2.0).',
    url: 'https://github.com/fossasia/eventyay',
  },
  {
    org: 'Gemini CLI',
    description: 'Open-source AI agent bringing Gemini into the terminal (TypeScript, Apache 2.0).',
    url: 'https://github.com/google-gemini/gemini-cli',
  },
  {
    org: 'Osmlabs Osmosis',
    description: 'AMM laboratory for decentralized finance (Go, Apache 2.0).',
    url: 'https://github.com/pysel/osmosis',
  },
  {
    org: 'Music Blocks',
    description: 'A musical microworld for creative learning (JavaScript, AGPL v3.0).',
    url: 'https://github.com/sugarlabs/musicblocks',
  },
];
