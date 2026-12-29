'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, m as motion } from 'framer-motion';
import { Check, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';

type Item =
  | { kind: 'customer' | 'ai' | 'system'; text: string }
  | { kind: 'action'; text: string; detail: string };

interface Scenario {
  id: string;
  tab: string;
  blurb: string;
  items: Item[];
  outcome: string;
  human?: boolean;
}

const scenarios: Scenario[] = [
  {
    id: 'track',
    tab: 'Track an order',
    blurb: 'Looks up the order, finds the problem, and fixes what it can.',
    items: [
      { kind: 'customer', text: "Where's my order? It was meant to arrive on Monday." },
      { kind: 'action', text: 'Looked up order #48213', detail: 'Shipped · delayed at carrier hub' },
      { kind: 'action', text: 'Opened a carrier ticket', detail: 'Priority re-route requested' },
      { kind: 'ai', text: "Sorry about the delay. It left the hub this morning and should arrive Thursday. I've escalated it with the carrier and will message you if that changes." },
    ],
    outcome: '2 actions · resolved without a human',
  },
  {
    id: 'payment',
    tab: 'Change payment',
    blurb: 'Handles card and plan changes through secure links, never in chat.',
    items: [
      { kind: 'customer', text: 'My card expired. Can you update it for my subscription?' },
      { kind: 'action', text: 'Verified the customer', detail: 'Matched to the account email' },
      { kind: 'action', text: 'Sent a secure card-update link', detail: 'Expires in 30 minutes' },
      { kind: 'ai', text: "Done. I've emailed you a secure link to add the new card. Card details never pass through this chat. I'll retry today's failed payment once it's saved." },
    ],
    outcome: '2 actions · resolved without a human',
  },
  {
    id: 'refund',
    tab: 'Cancel & refund',
    blurb: 'Checks the policy, cancels the order, and issues the refund.',
    items: [
      { kind: 'customer', text: "I'd like to cancel order #48102 and get my money back." },
      { kind: 'action', text: 'Checked order status', detail: 'Not yet dispatched · cancellable' },
      { kind: 'action', text: 'Cancelled order #48102', detail: 'Stock released' },
      { kind: 'action', text: 'Refunded $42.00', detail: 'To original payment · 3–5 business days' },
      { kind: 'ai', text: "All set. Order #48102 is cancelled and $42.00 is on its way back to your card. A receipt is in your inbox." },
    ],
    outcome: '3 actions · resolved without a human',
  },
  {
    id: 'escalate',
    tab: 'Escalate to a human',
    blurb: 'Knows its limits. Sensitive requests go to a person with full context.',
    items: [
      { kind: 'customer', text: 'The blender arrived cracked. I want the full $340 back.' },
      { kind: 'action', text: 'Checked refund eligibility', detail: 'Within 30 days · above the $200 limit' },
      { kind: 'action', text: 'Prepared the case summary', detail: 'Photos, order and history attached' },
      { kind: 'system', text: 'Escalated to a teammate for approval' },
      { kind: 'ai', text: "I'm sorry about the damage. Because this refund is above what I can approve alone, a teammate has your full case and will confirm shortly. You won't need to repeat anything." },
    ],
    outcome: 'Handed to a human with full context',
    human: true,
  },
];

const STEP_MS = 950;

export function ProductDemo() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const sc = scenarios[active];

  useEffect(() => {
    setShown(0);
    const timers = sc.items.map((_, i) => setTimeout(() => setShown(i + 1), 450 + i * STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [sc, run]);

  const done = shown >= sc.items.length;

  return (
    <section id="demo" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-24">
      <SectionHead
        eyebrow="See it work"
        title={
          <>
            Real requests, <em className="font-normal italic text-bottle-500">really handled</em>
          </>
        }
        body="Pick a scenario. Every step Lumina takes is shown, so you can see what it does and where it stops."
      />

      <Reveal className="mt-12">
        <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
          <div role="tablist" aria-label="Demo scenarios" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-col lg:overflow-visible">
            {scenarios.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  'shrink-0 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 lg:shrink',
                  i === active ? 'border-bottle bg-white shadow-soft' : 'border-line bg-cream-50 hover:border-bottle-200 hover:bg-white',
                )}
              >
                <span className={cn('block text-sm font-semibold', i === active ? 'text-bottle-800' : 'text-ink')}>{s.tab}</span>
                <span className="mt-1 hidden text-sm leading-snug text-ink-soft lg:block">{s.blurb}</span>
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-line bg-cream-50 p-4 shadow-lift sm:p-5">
            <div className="flex items-center justify-between border-b border-line px-1 pb-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bottle font-display text-cream-50">L</span>
                <div>
                  <p className="text-sm font-semibold leading-tight">Meridian Goods Support</p>
                  <p className="text-xs text-ink-muted">Powered by Lumina</p>
                </div>
              </div>
              <button
                onClick={() => setRun((r) => r + 1)}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" /> Replay
              </button>
            </div>

            <div className="min-h-[21rem] space-y-3 px-1 py-5" aria-live="polite">
              <AnimatePresence initial={false}>
                {sc.items.slice(0, shown).map((it, i) => (
                  <motion.div
                    key={`${sc.id}-${run}-${i}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={cn('flex', it.kind === 'customer' ? 'justify-end' : it.kind === 'system' ? 'justify-center' : 'justify-start')}
                  >
                    {it.kind === 'action' ? (
                      <div className="flex max-w-[92%] items-start gap-2.5 rounded-xl border border-bottle-100 bg-bottle-50 px-3.5 py-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-bottle text-white">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        <div>
                          <p className="text-[13px] font-medium leading-tight text-bottle-800">{it.text}</p>
                          <p className="mt-0.5 text-xs text-bottle-600">{it.detail}</p>
                        </div>
                      </div>
                    ) : it.kind === 'system' ? (
                      <p className="rounded-full bg-clay-50 px-3.5 py-1.5 text-xs font-medium text-clay-700">{it.text}</p>
                    ) : (
                      <div
                        className={cn(
                          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                          it.kind === 'customer' ? 'rounded-br-md bg-bottle text-cream-50' : 'rounded-bl-md border border-line bg-white',
                        )}
                      >
                        {it.text}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div
              className={cn(
                'flex items-center justify-between rounded-xl px-4 py-2.5 text-xs transition-opacity duration-300',
                sc.human ? 'bg-amber-50 text-amber-700' : 'bg-bottle-50 text-bottle-700',
                done ? 'opacity-100' : 'opacity-0',
              )}
            >
              <span className="font-medium">{sc.outcome}</span>
              <span className="hidden text-ink-muted sm:inline">Every action is logged in your dashboard</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
