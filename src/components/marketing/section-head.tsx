import { Reveal } from './reveal';

export function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: React.ReactNode; body?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-bottle-500">{eyebrow}</p>
      <h2 className="mt-4 text-[2.1rem] leading-tight sm:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{body}</p>}
    </Reveal>
  );
}
