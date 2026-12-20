import { motion } from 'framer-motion';
import { GitBranch, Star, Code2 } from 'lucide-react';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ExternalLinkIcon } from '@/components/ui/SocialIcon';
import { SOCIALS } from '@/data/nav';

const stats = [
  { label: 'Public Repositories', value: '63', icon: Code2 },
  { label: 'GitHub Stars', value: '6', icon: Star },
  { label: 'Open-Source Contributions', value: 'Active', icon: GitBranch },
];

const languages = [
  'Python', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'C++', 'Java', 'Shell', 'PHP', 'HTML',
  'Jupyter Notebook', 'GDScript', 'TeX',
];

const achievements = [
  { name: 'Quickdraw', description: 'Opened a PR quickly after an issue was created' },
  { name: 'Pull Shark ×2', description: 'Two pull requests merged in open-source repositories' },
];

export function GitHubActivity() {
  return (
    <section id="github" aria-labelledby="github-heading">
      <Section>
        <SectionContainer>
          <SectionHeader
            title="GitHub Activity"
            description="Verified activity from github.com/thadidaniel-ctrl. No fabricated statistics."
          />
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-border bg-card"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="w-5 h-5" /> Pinned &amp; Notable Repositories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: 'LLM-LEARN-PIPELINE', slug: 'LLM-LEARN-PIPELINE', desc: 'How LLMs and tokens work', live: 'https://llm-learn-pipeline.vercel.app' },
                    { name: 'digital-detective-8083', slug: 'digital-detective-8083', desc: 'Computer fundamentals, OS, Git, networking' },
                    { name: 'SimpleDungeonCrawl', slug: 'SimpleDungeonCrawl', desc: 'C++ dungeon crawl project' },
                    { name: 'python-libs-13b', slug: 'python-libs-13b', desc: 'Python standard library practice' },
                  ].map((repo) => (
                    <div key={repo.name} className="rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                      <a
                        href={`https://github.com/thadidaniel-ctrl/${repo.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 p-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded bg-muted flex items-center justify-center text-xs font-mono text-muted-foreground group-hover:text-primary">
                          <span className="opacity-50">/</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-foreground group-hover:text-primary">{repo.name}</div>
                          <div className="text-xs text-muted-foreground">{repo.desc}</div>
                        </div>
                      </a>
                      {repo.live && (
                        <a
                          href={repo.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-14 inline-block pb-3 text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Visit live demo
                        </a>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" /> Open-Source Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {achievements.map((a) => (
                    <div key={a.name} className="flex items-start gap-3 p-3 rounded-lg border border-border/50">
                      <div className="flex-shrink-0 w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                        {a.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-foreground">{a.name}</div>
                        <div className="text-xs text-muted-foreground leading-relaxed">{a.description}</div>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-border/50">
                    <div className="text-xs text-muted-foreground mb-2">Organization</div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">C</div>
                      <div className="text-sm text-muted-foreground">club-management-project</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="w-5 h-5" /> Languages in Use
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Programming languages observed across public repositories. Listed without fabricated percentages.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1.5 rounded-full border border-border bg-card text-sm text-foreground transition-colors hover:bg-muted"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExternalLinkIcon className="w-5 h-5" /> Profile &amp; Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button size="sm" asChild variant="outline" className="w-full">
                    <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full">
                      <GitBranch className="w-4 h-4" /> View GitHub Profile
                      <ExternalLinkIcon className="w-3 h-3" />
                    </a>
                  </Button>
                  <div className="pt-2 text-xs text-muted-foreground">
                    Located in Bengaluru · Open to collaboration and opportunities
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
