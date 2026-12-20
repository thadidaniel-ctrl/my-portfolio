export type SkillCategory = {
  name: string;
  description: string;
  skills: { name: string; level: 'known' | 'learning' }[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming Languages',
    description: 'Languages used across coursework, open-source contributions, and personal projects.',
    skills: [
      { name: 'Python', level: 'known' },
      { name: 'JavaScript', level: 'known' },
      { name: 'TypeScript', level: 'known' },
      { name: 'C++', level: 'known' },
      { name: 'Go', level: 'learning' },
      { name: 'Rust', level: 'learning' },
      { name: 'Java', level: 'learning' },
      { name: 'Shell', level: 'known' },
      { name: 'PHP', level: 'learning' },
      { name: 'HTML', level: 'known' },
    ],
  },
  {
    name: 'Web Development',
    description: 'Frontend and full-stack web technologies applied in deployed projects.',
    skills: [
      { name: 'React', level: 'known' },
      { name: 'Vite', level: 'known' },
      { name: 'Tailwind CSS', level: 'known' },
      { name: 'Next.js', level: 'learning' },
      { name: 'Vercel', level: 'known' },
    ],
  },
  {
    name: 'AI and Machine Learning',
    description: 'Core AI/ML concepts explored through coursework and self-directed learning.',
    skills: [
      { name: 'Large Language Models', level: 'learning' },
      { name: 'Tokenization', level: 'learning' },
      { name: 'Machine Learning', level: 'learning' },
      { name: 'Prompt Engineering', level: 'learning' },
      { name: 'AI Agents', level: 'learning' },
    ],
  },
  {
    name: 'Developer Tools',
    description: 'Tools used daily for version control, collaboration, and systems work.',
    skills: [
      { name: 'Git & GitHub', level: 'known' },
      { name: 'Linux / Terminal', level: 'known' },
      { name: 'Open Source Contribution', level: 'known' },
      { name: 'VS Code', level: 'known' },
      { name: 'CI/CD (GitHub Actions)', level: 'learning' },
    ],
  },
  {
    name: 'Databases & Systems',
    description: 'Systems-level knowledge built through operating systems and networking study.',
    skills: [
      { name: 'SQLite', level: 'learning' },
      { name: 'Operating Systems', level: 'learning' },
      { name: 'Computer Networks', level: 'learning' },
      { name: 'Git Version Control', level: 'known' },
    ],
  },
];
