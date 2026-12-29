import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ActIllustration, FlowIllustration, HandoffIllustration, UnderstandIllustration } from './illustrations';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const benefits = [
  ['Always on', 'Customers get an answer and an outcome at 3am, not a ticket number.'],
  ['Fewer repeat tickets', 'Routine requests are finished by Lumina, so your team works on what needs judgment.'],
  ['Policy, applied evenly', 'Refund and approval rules are enforced the same way every time.'],
  ['Fully accountable', 'Every action is logged with its reason and can be reviewed in one place.'],
];

export function BenefitsStrip() {
  return (
    <section aria-label="Benefits" className="border-y border-line bg-cream-50">
      <dl className="mx-auto grid max-w-6xl gap-x-8 gap-y-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(([t, b], i) => (
          <Reveal key={t} delay={i * 0.06}>
            <dt className="font-display text-xl">{t}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{b}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

const pillars = [
  {
    title: 'It understands',
    body: 'Lumina follows the whole thread, not just the last message. It picks up intent, urgency and mood, and remembers what was already said.',
    art: UnderstandIllustration,
  },
  {
    title: 'It acts',
    body: 'Check an order, change an address, issue a refund within your limits. Lumina works inside your systems and shows every step it took.',
    art: ActIllustration,
  },
  {
    title: 'It hands off well',
    body: 'When a case needs judgment, a person gets the full summary and context. Customers never have to repeat themselves.',
    art: HandoffIllustration,
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-24">
      <SectionHead
        eyebrow="The product"
        title={
          <>
            Not a chatbot. A teammate that <em className="font-normal italic text-bottle-500">gets things done</em>.
          </>
        }
        body="Most bots deflect. Lumina completes the job, and tells you exactly what it did."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="h-full rounded-3xl border border-line bg-white/70 p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <p.art className="w-full rounded-2xl" />
              <div className="px-2 pb-3 pt-6">
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const steps = [
  ['Connect your tools', 'Link your store, payments and helpdesk. Lumina only gets the permissions you grant.'],
  ['Set the rules', 'Choose how autonomous it is, set refund limits, and define when a person steps in.'],
  ['Add one line to your site', 'Paste the script tag. The widget appears and starts resolving real conversations.'],
  ['Watch and refine', 'Follow live conversations, review every action, and widen its authority as trust grows.'],
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-cream-200/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="How it works" title="Live in an afternoon" body="No rebuild of your support stack. Lumina sits on top of what you already use." />
        <Reveal className="mt-14">
          <div className="overflow-x-auto rounded-3xl border border-line bg-cream-50 p-4 shadow-soft sm:p-8">
            <FlowIllustration className="mx-auto min-w-[34rem] w-full" />
          </div>
        </Reveal>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <li className="list-none">
                <span className="font-display text-4xl text-bottle-300">0{i + 1}</span>
                <h3 className="mt-2 text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 pb-20 sm:pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-bottle px-6 py-16 text-center text-cream-50 sm:px-8 sm:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-bottle-500/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-bottle-400/20 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl text-[2.1rem] leading-tight sm:text-5xl">Give your team their afternoons back.</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-bottle-100">
            Let Lumina handle the repeat questions and the routine fixes. Your people handle the moments that matter.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link href="/signup">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-cream-50 hover:bg-white/10 hover:text-cream-50">
              <Link href="/dashboard">Explore the dashboard</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
