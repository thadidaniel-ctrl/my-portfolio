import { motion } from 'framer-motion';
import { GitBranch, Link, MapPin, ArrowRight } from 'lucide-react';
import { Section, SectionContainer, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SOCIALS } from '@/data/nav';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <Section>
        <SectionContainer>
          <SectionHeader
            title="Get in Touch"
            description="Open to collaboration, internships, and opportunities. Let's build something great together."
          />

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Say Hello</CardTitle>
                  <p className="text-muted-foreground text-sm">
                    The best way to connect is through LinkedIn or GitHub. I’m open to internships,
                    entry-level roles, and thoughtful open-source collaboration.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Button asChild size="lg" className="w-full">
                      <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="w-full">
                      <a href={SOCIALS.github} target="_blank" rel="noreferrer">
                        GitHub <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  </div>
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
                  <CardTitle>Connect With Me</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  {[
                    {
                      icon: Link,
                      label: 'LinkedIn',
                      value: 'thadi-daniel-ratan-babu',
                      href: SOCIALS.linkedin,
                    },
                    {
                      icon: GitBranch,
                      label: 'GitHub',
                      value: 'thadidaniel-ctrl',
                      href: SOCIALS.github,
                    },
                    {
                      icon: MapPin,
                      label: 'Location',
                      value: 'Bengaluru, India',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground border-primary">
                <CardHeader>
                  <CardTitle className="text-primary-foreground">Available for Opportunities</CardTitle>
                  <p className="text-primary-foreground/80 text-sm">
                    Open to internships, entry-level roles, and collaboration on open-source and AI projects.
                  </p>
                </CardHeader>
                <CardContent>
                  <Button size="lg" asChild variant="secondary" className="w-full">
                    <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full">
                      View GitHub
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </SectionContainer>
      </Section>
    </section>
  );
}
