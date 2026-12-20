import { GitBranch, Link } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { SOCIALS } from '@/data/nav';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[calc(100svh-4rem)] flex items-center overflow-hidden border-b border-border py-20">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-sm font-medium text-muted-foreground mb-7"
        >
          <span className="h-2 w-2 rounded-full bg-primary" />
          Open to opportunities · Bengaluru
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-balance text-5xl md:text-7xl lg:text-[5.75rem] font-display font-bold tracking-[-0.055em] leading-[0.98] mb-7 text-foreground"
        >
          Hey, I'm{' '}
          <span className="text-primary">
            Daniel
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-9 leading-relaxed"
        >
          Aspiring AI Engineer | Software Developer | Open-Source Contributor. I build software that solves real
          problems and contribute to open-source, currently exploring the frontier of Large Language Models and
          systems engineering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <Button size="lg" asChild className="w-full sm:w-auto">
            <a href="#projects">View Projects</a>
          </Button>
          <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
            <a href="#contact">Contact Me</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap gap-3 mt-10"
        >
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-lg border border-border bg-card hover:bg-accent transition-colors group"
            aria-label="GitHub"
          >
            <GitBranch className="w-5 h-5 text-foreground group-hover:text-primary" />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-lg border border-border bg-card hover:bg-accent transition-colors group"
            aria-label="LinkedIn"
          >
            <Link className="w-5 h-5 text-foreground group-hover:text-primary" />
          </a>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
