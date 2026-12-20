import { cn } from '@/lib/utils';

export function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('relative py-20 px-4 overflow-hidden', className)}>{children}</section>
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
    <div className={cn('text-center max-w-2xl mx-auto mb-16', className)}>
      <h2 className="text-3xl font-display font-bold tracking-tight text-foreground mb-4">{title}</h2>
      {description && <p className="text-muted-foreground text-lg">{description}</p>}
    </div>
  );
}
