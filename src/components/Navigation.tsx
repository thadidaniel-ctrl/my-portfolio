import {
  Menu,
  Moon,
  Sun,
  X,
  GitBranch,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';
import { ExternalLinkIcon } from '@/components/ui/SocialIcon';
import { SOCIALS } from '@/data/nav';

type NavProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

export function Navigation({ isOpen, setIsOpen }: NavProps) {
  const { toggleTheme, theme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            D
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">THADI DANIEL RATAN BABIU</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {[
            ['Home', '#hero'],
            ['About', '#about'],
            ['Skills', '#skills'],
            ['Projects', '#projects'],
            ['GitHub', '#github'],
            ['Education', '#education'],
            ['Contact', '#contact'],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              className={cn(
                'transition-colors hover:text-primary',
                'relative after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-[2px] after:bg-primary after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left',
              )}
            >
              {name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Button size="sm" asChild variant="outline">
            <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> GitHub
            </a>
          </Button>
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export function MobileMenu({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const { toggleTheme, theme } = useTheme();

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 flex flex-col',
        isOpen ? 'translate-y-0' : '-translate-y-full',
        'transition-transform duration-300 bg-background border-b border-border',
      )}
      id="mobile-navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div className="px-6 py-4 flex justify-between items-center border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            D
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">THADI DANIEL RATAN BABIU</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 px-6 py-6 space-y-4">
        {[
          ['Home', '#hero'],
          ['About', '#about'],
          ['Skills', '#skills'],
          ['Projects', '#projects'],
          ['GitHub', '#github'],
          ['Education', '#education'],
          ['Contact', '#contact'],
        ].map(([name, href]) => (
          <a
            key={name}
            onClick={() => setIsOpen(false)}
            href={href}
            className="block w-full text-left py-3 text-lg font-medium transition-colors hover:text-primary"
          >
            {name}
          </a>
        ))}
        <div className="pt-6 border-t border-border">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between py-3 text-lg font-medium transition-colors hover:text-primary"
          >
            <span>Theme ({theme === 'dark' ? 'Dark' : 'Light'})</span>
            {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 py-3 text-lg font-medium transition-colors hover:text-primary border-t border-border"
          >
            <GitBranch className="w-5 h-5" /> GitHub Profile
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
