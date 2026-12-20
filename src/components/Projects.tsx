import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ExternalLinkIcon } from '@/components/ui/SocialIcon';
import { featuredProjects } from '@/data/projects';

const statusColors: Record<'completed' | 'learning', string> = {
  completed: 'bg-primary/10 text-primary border border-primary/20',
  learning: 'bg-secondary text-secondary-foreground border border-border',
};

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <Section>
        <SectionContainer>
          <SectionHeader
            title="Featured Projects"
            description="Selected projects that demonstrate problem-solving, AI, software engineering, and open-source development."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: featuredProjects.indexOf(project) * 0.1 }}
                className="group"
              >
                <Card className="overflow-hidden border-border/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-black/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <span className={`px-2.5 py-1 rounded text-[11px] font-medium ${statusColors[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{project.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded bg-muted text-xs text-muted-foreground border border-border/50">
                          {t}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <div className="flex items-center gap-3">
                      <Button size="sm" variant="outline" asChild className="flex-1">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full">
                          <GitBranch className="w-4 h-4" /> Repo
                          <ExternalLinkIcon className="w-3 h-3" />
                        </a>
                      </Button>
                      {project.live && (
                        <Button size="sm" asChild className="flex-1">
                          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full">
                            Live Demo
                            <ExternalLinkIcon className="w-3 h-3" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
