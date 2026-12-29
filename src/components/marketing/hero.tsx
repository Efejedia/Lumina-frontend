import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroDemo } from './hero-demo';

const chips = ['Order tracking', 'Payment changes', 'Refunds & cancellations', 'Human escalation'];
const assurances = ['No card required', 'Live in an afternoon', 'You set the limits'];

/** Server-rendered: the headline paints immediately and animates with plain CSS (no JS needed for LCP). */
export function Hero() {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-bottle-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-bottle-700">
            <span className="h-1.5 w-1.5 rounded-full bg-bottle-400" />
            Autonomous support with a human backstop
          </span>
          <h1 className="mt-6 animate-fade-up text-[2.75rem] leading-[1.05] text-ink [animation-delay:80ms] sm:text-6xl lg:text-7xl">
            Support that doesn&apos;t just reply. It <em className="font-normal italic text-bottle-500">resolves</em>.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-soft [animation-delay:160ms]">
            Lumina tracks the order, updates the payment, processes the refund and closes the loop. It brings in your team
            only when a decision is sensitive or complex.
          </p>
          <div className="mt-9 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms]">
            <Button asChild size="lg">
              <Link href="/signup">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#demo">Watch it work</a>
            </Button>
          </div>
          <ul className="mt-6 flex animate-fade-up flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft [animation-delay:320ms]">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-bottle-400" strokeWidth={2.5} /> {a}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex animate-fade-up flex-wrap gap-2 [animation-delay:400ms]">
            {chips.map((c) => (
              <span key={c} className="rounded-full border border-line bg-white/60 px-3.5 py-1.5 text-xs font-medium text-ink-soft">
                {c}
              </span>
            ))}
          </div>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}
