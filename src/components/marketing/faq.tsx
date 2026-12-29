import { ChevronDown } from 'lucide-react';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const faqs = [
  ['What can Lumina do on its own?', 'Within the limits you set, it can look up and update orders, change addresses, cancel, refund, and send secure payment-update links. Anything outside those limits is routed to your team.'],
  ['What happens when Lumina is unsure?', 'It stops, writes a summary of the case, and hands it to a person. It also escalates when a customer is upset, asks for a human, or the request is above your approval thresholds.'],
  ['Is payment information safe?', 'Card details are never typed into the chat. Lumina sends a secure link to your payment provider and only sees the outcome.'],
  ['How do I add it to my website?', 'Paste one script tag before the closing body tag. The widget loads in an isolated frame, so it will not interfere with your site’s styles or scripts.'],
  ['Does it work with the tools we already use?', 'Lumina connects to your store, payments, helpdesk and messaging tools from the Integrations settings, and only gets the permissions you grant.'],
  ['Can I review what Lumina has done?', 'Yes. Every conversation shows each action taken, with its result, and you can take over any thread with one click.'],
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20 sm:py-24">
      <SectionHead eyebrow="FAQ" title="Questions, answered" />
      <Reveal className="mt-12 divide-y divide-line rounded-3xl border border-line bg-white/70 px-6 shadow-soft">
        {faqs.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
