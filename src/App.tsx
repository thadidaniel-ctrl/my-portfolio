import { useState } from 'react';
import { ThemeProvider } from '@/hooks/ThemeProvider';
import { useTheme } from '@/hooks/useTheme';
import { Navigation } from '@/components/Navigation';
import { MobileMenu } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { GitHubActivity } from '@/components/GitHubActivity';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';
import { SOCIALS } from '@/data/nav';

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}

function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      <Navigation isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubActivity />
        <Education />
        <Contact />
      </main>

      <footer className="border-t border-border bg-background py-8 px-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            github.com/thadidaniel-ctrl
          </a>
          <p className="text-xs text-muted-foreground">
            Theme: {theme === 'dark' ? 'Dark' : 'Light'} &bull;{' '}
            <button onClick={toggleTheme} className="text-primary hover:underline">
              Switch theme
            </button>
          </p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-4">
            Daniel. Portfolio
          </p>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Thadi Daniel Ratan Babu',
            alternateName: 'Daniel',
            url: 'https://daniel-portfolio.vercel.app',
            image: 'https://daniel-portfolio.vercel.app/og-image.png',
            jobTitle: 'Aspiring AI Engineer | Software Developer | Open-Source Contributor',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Bengaluru',
              addressRegion: 'Karnataka',
              addressCountry: 'IN',
            },
            knowsAbout: [
              'Artificial Intelligence',
              'Machine Learning',
              'Large Language Models',
              'Software Development',
              'Python',
              'TypeScript',
              'JavaScript',
              'Open Source',
              'Git',
            ],
            sameAs: ['https://github.com/thadidaniel-ctrl', 'https://www.linkedin.com/in/thadi-daniel-ratan-babu-a6b770420/'],
          }),
        }}
      />
    </div>
  );
}
