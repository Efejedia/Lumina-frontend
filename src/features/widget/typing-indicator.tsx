import { cn } from '@/lib/utils';

export function TypingIndicator({ className }: { className?: string }) {
  return (
    <div
      className={cn('inline-flex items-center gap-1 rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-3', className)}
      aria-label="Lumina is typing"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-blink rounded-full bg-bottle-400"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  );
}
