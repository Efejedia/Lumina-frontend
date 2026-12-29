'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';

// Placeholder pricing: replace with your real plans before launch.
const plans = [
  { name: 'Starter', monthly: 49, blurb: 'For small teams getting started.', features: ['500 resolutions / month', '1 widget', 'Order and refund actions', 'Email handoff'], featured: false },
  { name: 'Growth', monthly: 199, blurb: 'For teams automating most of their volume.', features: ['3,000 resolutions / month', 'Unlimited widgets', 'Approvals and live oversight', 'All integrations'], featured: true },
  { name: 'Scale', monthly: null, blurb: 'For large teams with custom needs.', features: ['Volume pricing', 'SSO and audit exports', 'Voice (early access)', 'Dedicated support'], featured: false },
] as const;

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-24">
      <SectionHead eyebrow="Pricing" title="Pay for what gets resolved" body="Start free for 14 days. No card required." />

      <div className="mt-8 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-white p-1 text-sm">
          {[
            ['Monthly', false],
            ['Yearly · save 20%', true],
          ].map(([label, val]) => (
            <button
              key={String(label)}
              aria-pressed={yearly === val}
              onClick={() => setYearly(val as boolean)}
              className={cn('rounded-full px-4 py-1.5 font-medium transition-colors', yearly === val ? 'bg-bottle text-cream-50' : 'text-ink-soft hover:text-ink')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p, i) => {
          const price = p.monthly === null ? 'Custom' : `$${yearly ? Math.round(p.monthly * 0.8) : p.monthly}`;
          return (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1',
                  p.featured ? 'border-bottle bg-bottle text-cream-50 shadow-lift' : 'border-line bg-white/70 shadow-soft hover:shadow-lift',
                )}
              >
                {p.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">Most popular</span>
                )}
                <p className={cn('text-sm font-medium', p.featured ? 'text-bottle-200' : 'text-bottle-500')}>{p.name}</p>
                <p className="mt-4 font-display text-5xl">{price}</p>
                <p className={cn('text-sm', p.featured ? 'text-bottle-200' : 'text-ink-muted')}>
                  {p.monthly === null ? 'talk to us' : yearly ? 'per month, billed yearly' : 'per month'}
                </p>
                <p className={cn('mt-4 text-sm', p.featured ? 'text-bottle-100' : 'text-ink-soft')}>{p.blurb}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className={cn('mt-0.5 h-4 w-4 shrink-0', p.featured ? 'text-bottle-200' : 'text-bottle-400')} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.featured ? 'secondary' : 'outline'} className="mt-8">
                  <Link href="/signup">{p.monthly === null ? 'Contact sales' : 'Start free'}</Link>
                </Button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
