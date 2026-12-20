import { Link as LucideLink, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

type SocialIconProps = {
  href: string;
  label: string;
  icon: React.ElementType;
};

export function SocialIcon({ href, label, icon: Icon }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={label}
    >
      <Icon className="w-5 h-5" />
      <LucideLink className="absolute -inset-px" />
    </a>
  );
}

export function ExternalLinkIcon({ className }: { className?: string }) {
  return <ExternalLink className={cn('w-3.5 h-3.5', className)} />;
}
