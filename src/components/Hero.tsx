import { ArrowDown, ArrowUpRight, GitBranch, Link } from 'lucide-react';
import { motion } from 'framer-motion';
import { SOCIALS } from '@/data/nav';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-20"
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
          className="relative overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg shadow-primary/5 sm:p-8"
        >
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Project spotlight
            </p>
            <span className="h-2 w-2 rounded-full bg-primary" aria-label="Project available" />
          </div>

          <p className="mb-2 text-sm text-muted-foreground">Interactive learning project</p>
          <h2 className="mb-3 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            LLM Learn Pipeline
          </h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            A hands-on guide to tokenization and embeddings, built to make language model concepts easier to explore.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-2" aria-label="Project concepts">
            {[
              ['01', 'Text'],
              ['02', 'Tokens'],
              ['03', 'Embeddings'],
            ].map(([number, concept]) => (
              <div
                key={number}
                className="min-w-0 rounded-md border border-border bg-background/70 px-3 py-3"
              >
                <span className="mb-2 block font-mono text-[10px] text-muted-foreground">{number}</span>
                <span
                  className="block break-words text-[11px] font-medium leading-4 text-foreground sm:text-sm sm:leading-5"
                >
                  {concept}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="https://llm-learn-pipeline.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Open project <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/thadidaniel-ctrl/LLM-LEARN-PIPELINE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Source code
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
