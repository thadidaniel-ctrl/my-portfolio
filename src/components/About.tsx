import { Code, Layers, Zap, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';

const aboutItems = [
  {
    title: 'Artificial Intelligence',
    icon: Zap,
    text: 'Deeply interested in AI and Machine Learning, with a focus on understanding how Large Language Models work — from tokenization to model internals — through self-directed study and hands-on projects.',
  },
  {
    title: 'Software Development',
    icon: Code,
    text: 'Building software across Python, JavaScript, TypeScript, C++, and more. Committed to clean code, thoughtful architecture, and shipping projects that work.',
  },
  {
    title: 'Problem Solving',
    icon: Layers,
    text: 'Passionate about solving real-world problems — whether through systems-level learning, open-source contributions, or building tools that help people.',
  },
  {
    title: 'Open Source',
    icon: Briefcase,
    text: 'Active open-source contributor with Pull Shark achievements on GitHub, having contributed to projects including Zulip, Kolibri, eventyay, Gemini CLI, and more.',
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <Section className="bg-secondary/15">
        <SectionContainer>
          <SectionHeader
            title="About Me"
            description="A concise look at who I am and what drives me."
          />
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-xl border border-border bg-card p-1 shadow-sm">
                <div className="rounded-lg bg-background p-6 md:p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Code className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">A little about me</p>
                      <h3 className="text-xl font-semibold text-foreground">Daniel.</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Aspiring AI Engineer, Software Developer, and Open-Source Contributor based in Bengaluru.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-lg border border-border bg-secondary/20">
                      <div className="text-primary text-sm font-medium">Open Source</div>
                      <div className="text-xs text-muted-foreground">Pull Shark ×2 · Quickdraw</div>
                    </div>
                    <div className="p-4 rounded-lg border border-border bg-secondary/20">
                      <div className="text-primary text-sm font-medium">Location</div>
                      <div className="text-xs text-muted-foreground">Bengaluru, India</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="space-y-6">
              {aboutItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 md:p-6"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
