import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, CheckCircle2, Laptop, Certificate } from 'lucide-react';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const education = [
  {
    icon: GraduationCap,
    title: 'B.Tech Computer Science',
    institution: 'Newton School of Technology',
    period: 'Jan 2026 – Present',
    details: [
      'Bengaluru, Karnataka, India',
      'Focus on AI, software development, and systems engineering',
    ],
  },
  {
    icon: Laptop,
    title: 'Self-Directed AI & Systems Learning',
    institution: 'Independent Study',
    period: 'Ongoing',
    details: [
      'Large Language Models and tokenization (LLM-LEARN-PIPELINE)',
      'Computer fundamentals, operating systems, Git, and networking (The Digital Detective)',
      'Open-source contribution across Zulip, Kolibri, eventyay, Gemini CLI, and more',
    ],
  },
];

const achievements = [
  {
    icon: Award,
    title: 'GitHub Pull Shark ×2',
    description: 'Two pull requests merged in public open-source repositories.',
    category: 'Open Source',
  },
  {
    icon: Trophy,
    title: 'GitHub Quickdraw',
    description: 'Opened a pull request quickly after an issue was created.',
    category: 'Open Source',
  },
  {
    icon: Certificate,
    title: 'Creating a Free Business Page with Blogger',
    description: 'Coursera certification (credential 4CZDK18G77GC), July 2026.',
    category: 'Certification',
  },
  {
    icon: CheckCircle2,
    title: 'Open-Source Contributor',
    description: 'Contributed to projects including Zulip, Kolibri, eventyay, Gemini CLI, Osmosis, Music Blocks, and more.',
    category: 'Open Source',
  },
  {
    icon: GraduationCap,
    title: 'The Digital Detective — Completed',
    description: 'Completed a self-paced mission-based curriculum covering computer fundamentals, operating systems, Git & version control, and computer networking.',
    category: 'Learning',
  },
];

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <Section>
        <SectionContainer>
          <SectionHeader
            title="Education & Achievements"
            description="Verified educational background, milestones, and open-source recognition."
          />

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Education</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.title} className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <edu.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{edu.title}</h4>
                          <p className="text-sm text-muted-foreground">{edu.institution}</p>
                          <p className="text-xs text-primary font-medium">{edu.period}</p>
                        </div>
                      </div>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {edu.details.map((d, i) => (
                          <li key={i} className="flex items-start gap-1">
                            <span className="text-primary">•</span>{d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Certifications & Milestones</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Verified from LinkedIn profile and Coursera credential record.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {achievements.map((a) => (
                    <div key={a.title} className="flex items-start gap-3 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <a.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-foreground">{a.title}</h4>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-medium uppercase">
                            {a.category}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
