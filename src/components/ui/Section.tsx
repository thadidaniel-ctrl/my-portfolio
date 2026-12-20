import { cn } from '@/lib/utils';

export function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('relative scroll-mt-20 border-t border-border/60 py-16 px-4 md:py-24 overflow-hidden', className)}>{children}</section>
  );
}

export function SectionContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto max-w-7xl', className)}>{children}</div>
  );
}

export function SectionHeader({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn('max-w-3xl mb-10 md:mb-12', className)}>
      <h2 className="text-3xl font-display font-semibold tracking-tight text-foreground mb-3 md:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-muted-foreground text-base leading-7 md:text-lg">{description}</p>}
    </div>
  );
}
