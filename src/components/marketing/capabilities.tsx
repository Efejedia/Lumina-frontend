import { CreditCard, History, MessagesSquare, Package, RotateCcw, UserCheck, Workflow, Wrench } from 'lucide-react';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const items = [
  { icon: MessagesSquare, title: 'Automated conversations', body: 'Follows the whole thread across widget, email and WhatsApp, and answers in your brand’s voice.' },
  { icon: Package, title: 'Order tracking & management', body: 'Looks up status, updates addresses, reroutes shipments and rebooks, directly in your store.' },
  { icon: CreditCard, title: 'Payment changes', body: 'Updates cards and plans through secure links. Sensitive details never pass through chat.' },
  { icon: RotateCcw, title: 'Refunds & cancellations', body: 'Checks eligibility against your policy, then cancels and refunds within the limits you set.' },
  { icon: Wrench, title: 'Issue resolution', body: 'Diagnoses the problem, fixes it in your systems, and confirms with the customer.' },
  { icon: Workflow, title: 'Automated task execution', body: 'Chains multi-step workflows end to end, and logs every action with the reason behind it.' },
  { icon: UserCheck, title: 'Human escalation', body: 'Hands sensitive or complex cases to a person with a full summary, so nobody repeats themselves.' },
  { icon: History, title: 'History & customer context', body: 'Orders, past conversations and account details sit beside every thread for you and for Lumina.' },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-20 bg-cream-200/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Capabilities"
          title={
            <>
              Everything a support team does, <em className="font-normal italic text-bottle-500">done for you</em>
            </>
          }
          body="Lumina doesn't stop at an answer. It completes the task in your systems."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 4) * 0.06}>
              <div className="group h-full rounded-2xl border border-line bg-cream-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-bottle-200 hover:shadow-lift">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bottle-50 text-bottle transition-colors group-hover:bg-bottle group-hover:text-cream-50">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-sans text-base font-semibold tracking-normal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
