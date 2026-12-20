import { motion } from 'framer-motion';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { skillCategories } from '@/data/skills';

const levelColors: Record<'known' | 'learning', string> = {
  known: 'bg-primary/10 text-primary border border-primary/20',
  learning: 'bg-muted/50 text-muted-foreground border border-muted/30',
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <Section>
        <SectionContainer>
          <SectionHeader
            title="Technical Skills"
            description="Technologies I work with, grouped by category. Distinguishing between what I know and what I'm currently learning."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <Card className="overflow-hidden hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {category.name}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium transition-colors group-hover:bg-muted/30"
                      >
                        <span className={skill.level === 'known' ? 'text-foreground' : 'text-muted-foreground'}>
                          {skill.name}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${levelColors[skill.level]}`}>
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
