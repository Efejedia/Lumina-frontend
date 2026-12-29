import { Check } from 'lucide-react';
import { Reveal } from './reveal';

const points = [
  ['Limits you set', 'Refund caps, approval rules and off-limits actions, all adjustable per team.'],
  ['A record of every action', 'What Lumina did, why, and what it changed, searchable by conversation.'],
  ['Sensitive details stay out of chat', 'Payment updates go through secure links to your payment provider.'],
  ['Escalates when unsure', 'Low confidence, an upset customer or a high-value request goes to a person.'],
];

export function Trust() {
  return (
    <section id="trust" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-14 px-5 py-20 sm:py-24 lg:grid-cols-2">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-bottle-500">Trust & control</p>
        <h2 className="mt-4 text-[2.1rem] leading-tight sm:text-5xl">
          Autonomy you can <em className="font-normal italic text-bottle-500">actually trust</em>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Start cautious and widen Lumina&apos;s authority as it earns it. You decide what it handles alone and what needs a
          person&apos;s sign-off.
        </p>
        <ul className="mt-8 space-y-5">
          {points.map(([t, b]) => (
            <li key={t} className="flex gap-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bottle text-cream-50">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <div>
                <p className="font-medium">{t}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{b}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        {/* Decorative preview of the approval card inside the dashboard. */}
        <div aria-hidden className="relative mx-auto max-w-md">
          <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-amber-50 blur-2xl" />
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-clay-50 px-3 py-1 text-xs font-medium text-clay-700">Approval needed</span>
              <span className="text-xs text-ink-muted">2 min ago</span>
            </div>
            <p className="mt-5 font-display text-3xl">Refund $340.00</p>
            <p className="mt-1 text-sm text-ink-soft">Daniel Reyes · Order #47990 · Cracked item</p>
            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line text-sm">
              {[
                ['Why it stopped', 'Above the $200 limit'],
                ['Eligibility', 'Within 30 days'],
                ['Evidence', '3 photos attached'],
                ['Customer history', '9 orders · no prior refunds'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <span className="rounded-full border border-line py-2.5 text-center text-sm font-medium text-ink-soft">Decline</span>
              <span className="rounded-full bg-bottle py-2.5 text-center text-sm font-medium text-cream-50">Approve refund</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
