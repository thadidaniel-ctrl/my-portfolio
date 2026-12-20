import { ArrowDown, ArrowUpRight, GitBranch, Link } from 'lucide-react';
import { motion } from 'framer-motion';
import { SOCIALS } from '@/data/nav';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-border py-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span className="h-px w-8 bg-primary" />
            Developer · Bengaluru, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mb-6 text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-foreground md:text-6xl xl:text-7xl"
          >
            Building software.
            <span className="mt-1 block text-primary">Exploring AI.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mb-8 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8"
          >
            I’m Daniel. I build practical software, contribute to open source, and learn
            by exploring how language models work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-input px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Get in touch
            </a>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <GitBranch size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Link size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          aria-label="Featured project: LLM Learn Pipeline"
          className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary p-6 text-primary-foreground shadow-xl shadow-primary/10 sm:p-8"
        >
          <div className="mb-10 flex items-center justify-between gap-4 border-b border-primary-foreground/20 pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-75">
              Featured project
            </p>
            <span className="font-mono text-xs opacity-70">01 / 03</span>
          </div>

          <p className="mb-2 text-sm opacity-75">A visual introduction to</p>
          <h2 className="mb-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            How language models read
          </h2>
          <p className="max-w-sm text-sm leading-6 opacity-80">
            LLM Learn Pipeline makes tokenization and embeddings easier to explore.
          </p>

          <div className="mt-8 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 p-4">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider opacity-70">
              From a sentence…
            </p>
            <p className="mb-4 text-sm">“Words become useful representations.”</p>
            <div className="flex flex-wrap gap-2" aria-label="Example word tokens">
              {['Words', 'become', 'useful', 'representations'].map((token) => (
                <span
                  key={token}
                  className="rounded border border-primary-foreground/25 px-2 py-1 font-mono text-xs"
                >
                  {token}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="https://llm-learn-pipeline.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-primary-foreground/40 underline-offset-4 transition-colors hover:decoration-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              Open project <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/thadidaniel-ctrl/LLM-LEARN-PIPELINE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              Source code
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
