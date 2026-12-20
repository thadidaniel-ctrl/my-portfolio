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
      <Section>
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
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-indigo-500 to-purple-600 rounded-2xl blur opacity-25 animate-blur" />
              <div className="relative rounded-2xl bg-card border border-border p-1">
                <div className="rounded-xl bg-background border border-border p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Code className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Daniel.</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Aspiring AI Engineer, Software Developer, and Open-Source Contributor based in Bengaluru.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg border border-border bg-secondary/50">
                      <div className="text-primary text-sm font-medium">Open Source</div>
                      <div className="text-xs text-muted-foreground">Pull Shark ×2 · Quickdraw</div>
                    </div>
                    <div className="p-4 rounded-lg border border-border bg-secondary/50">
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
                  className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card hover:bg-card/80 transition-colors"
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
