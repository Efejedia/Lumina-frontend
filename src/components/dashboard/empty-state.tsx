import { EmptyIllustration } from '@/components/marketing/illustrations';
import { cn } from '@/lib/utils';

export function EmptyState({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 py-14 text-center', className)}>
      <EmptyIllustration className="h-24 w-36" />
      <h3 className="mt-4 text-xl">{title}</h3>
      {description && <p className="mt-1.5 max-w-xs text-sm text-ink-soft">{description}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
