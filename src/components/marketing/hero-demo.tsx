'use client';

import { m as motion } from 'framer-motion';
import { Check } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

function Step({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Action({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex max-w-[92%] items-start gap-2.5 rounded-xl border border-bottle-100 bg-bottle-50 px-3.5 py-2.5">
      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-bottle text-white">
        <Check className="h-2.5 w-2.5" strokeWidth={3} />
      </span>
      <div>
        <p className="text-[13px] font-medium leading-tight text-bottle-800">{title}</p>
        <p className="mt-0.5 text-xs text-bottle-600">{detail}</p>
      </div>
    </div>
  );
}

/** Decorative preview: it plays once on load, so it is hidden from assistive tech. */
export function HeroDemo() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-bottle-100/70 blur-2xl" />
      <div className="rounded-3xl border border-line bg-cream-50 p-4 shadow-lift">
        <div className="flex items-center gap-3 border-b border-line px-2 pb-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bottle font-display text-cream-50">L</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-tight">Meridian Goods Support</p>
            <p className="text-xs text-ink-muted">Lumina · replies instantly</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-bottle-500">
            <span className="h-1.5 w-1.5 rounded-full bg-bottle-400" /> Live
          </span>
        </div>
        <div className="space-y-3 px-1 py-5">
          <Step delay={0.5} className="flex justify-end">
            <div className="max-w-[82%] rounded-2xl rounded-br-md bg-bottle px-4 py-2.5 text-sm text-cream-50">
              My order hasn&apos;t arrived, and I&apos;d like to change the card on my account too.
            </div>
          </Step>
          <Step delay={1.4}>
            <Action title="Looked up order #48213" detail="In transit · delayed at carrier hub" />
          </Step>
          <Step delay={2.2}>
            <Action title="Opened a priority carrier ticket" detail="Ticket CX-2291 · re-route requested" />
          </Step>
          <Step delay={3.0}>
            <Action title="Sent secure card-update link" detail="Expires in 30 minutes" />
          </Step>
          <Step delay={3.9}>
            <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-line bg-white px-4 py-2.5 text-sm leading-relaxed">
              Your parcel left the hub this morning and should arrive Thursday. I&apos;ve also emailed you a secure link to
              update your card, so no details are shared in chat.
            </div>
          </Step>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.6, duration: 0.5 }}
          className="mx-1 flex items-center justify-between rounded-xl bg-cream-200/70 px-3.5 py-2 text-xs text-ink-soft"
        >
          <span>3 actions taken</span>
          <span className="font-medium text-bottle-600">Resolved · no human needed</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 5.2, duration: 0.6, ease }}
        className="absolute -right-3 -top-5 hidden rotate-2 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 shadow-soft sm:block"
      >
        <p className="text-[11px] font-medium uppercase tracking-wider text-amber-700">Guardrail</p>
        <p className="mt-0.5 text-xs text-ink-soft">Refunds over $200 go to a human</p>
      </motion.div>
    </div>
  );
}
