import { delay } from '@/lib/utils';
import type { WidgetReply, WidgetReplyStep } from '@/types';
import { http, USE_MOCK } from './http';

const act = (tool: string, label: string, detail: string, status: 'success' | 'pending' | 'failed' = 'success') => ({
  id: `${tool}-${Date.now()}`,
  tool,
  label,
  detail,
  status,
});

type Pending = 'refund' | 'cancel';
// Mock-only memory of what the agent is waiting for the customer to confirm, per session.
const pendingBySession = new Map<string, Pending>();

const say = (content: string, delayMs = 1100): WidgetReplyStep => ({ delayMs, message: { role: 'ai', content } });
const doing = (a: ReturnType<typeof act>, delayMs = 800): WidgetReplyStep => ({ delayMs, message: { role: 'ai', content: '', action: a } });

/** Small rule-based stand-in for the real agent so the widget feels alive without a backend. */
function mockAgent(sessionId: string, text: string): WidgetReply {
  const t = text.toLowerCase();
  const pending = pendingBySession.get(sessionId);
  const steps: WidgetReplyStep[] = [];
  let escalated = false;

  if (/human|person|agent|someone|manager/.test(t)) {
    pendingBySession.delete(sessionId);
    escalated = true;
    steps.push({ delayMs: 700, message: { role: 'system', content: 'Connecting you with the team' } });
    steps.push(say("I've shared our conversation with a teammate so you won't need to repeat yourself. They'll join shortly.", 900));
  } else if (pending && /^(yes|yep|yeah|sure|ok|okay|go ahead|confirm|please do|do it)\b/.test(t.trim())) {
    pendingBySession.delete(sessionId);
    if (pending === 'refund') {
      steps.push(doing(act('refunds.issue', 'Issued refund of $42.00', 'Back to original payment · 3–5 business days'), 900));
      steps.push(say("All done. You'll see the refund within 3–5 business days, and I've emailed you a receipt.", 900));
    } else {
      steps.push(doing(act('orders.cancel', 'Cancelled order #48102', 'Stock released'), 900));
      steps.push(doing(act('refunds.issue', 'Refunded $42.00', 'To original payment · 3–5 business days'), 800));
      steps.push(say('Order #48102 is cancelled and the refund is on its way. A confirmation is in your inbox.', 900));
    }
  } else if (pending && /^(no|nope|nah|cancel that|never ?mind|don'?t)\b/.test(t.trim())) {
    pendingBySession.delete(sessionId);
    steps.push(say("No problem, I've left everything as it is. Anything else I can help with?", 800));
  } else if (/card|payment|billing|subscription|invoice|expired/.test(t)) {
    steps.push(doing(act('accounts.verify', 'Verified your account', 'Matched to the email on file')));
    steps.push(doing(act('billing.card_link', 'Sent a secure card-update link', 'Expires in 30 minutes')));
    steps.push(say("I've emailed you a secure link to update your payment method. For your safety, card details never go through this chat. Once it's saved, I'll retry any failed payment."));
  } else if (/cancel/.test(t)) {
    pendingBySession.set(sessionId, 'cancel');
    steps.push(doing(act('orders.status', 'Checked order #48102', 'Not yet dispatched · can be cancelled')));
    steps.push(say('Order #48102 ($42.00) hasn’t shipped yet, so I can cancel it and refund you in full. Shall I go ahead?'));
  } else if (/refund|return|money back/.test(t)) {
    pendingBySession.set(sessionId, 'refund');
    steps.push(doing(act('refunds.check', 'Checked refund eligibility', 'Within 30-day window · $42.00')));
    steps.push(say("You're eligible for a full refund of $42.00. Shall I go ahead and process it?"));
  } else if (/order|track|where|deliver|arriv|shipping/.test(t)) {
    steps.push(doing(act('orders.lookup', 'Looked up order #48213', 'In transit · arrives Thursday')));
    steps.push(say('Your order #48213 is on its way and should arrive Thursday. Want me to text you when it is out for delivery?'));
  } else if (/address|move|moved/.test(t)) {
    steps.push(say("Happy to. What's the new address? I'll update it as long as the order hasn't shipped.", 1000));
  } else {
    steps.push(say("Thanks for reaching out. Could you tell me a little more, like an order number or what you're trying to do? I can track orders, update payment details, and handle cancellations and refunds."));
  }
  return { steps, escalated };
}

export const widgetApi = {
  async send(sessionId: string, text: string): Promise<WidgetReply> {
    if (!USE_MOCK) return http(`/widget/sessions/${sessionId}/messages`, { method: 'POST', json: { content: text } });
    await delay(300);
    return mockAgent(sessionId, text);
  },
};
