/**
 * In-memory fake backend used when NEXT_PUBLIC_USE_MOCK !== "false".
 * All data here is illustrative.
 */
import type { ActionRun, Conversation, ConversationStatus, Message, Role, Settings } from '@/types';

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
let counter = 0;
const nextId = (p: string) => `${p}_${++counter}`;

const m = (role: Role, content: string, minsAgo: number, action?: Omit<ActionRun, 'id'>): Message => ({
  id: nextId('m'),
  role,
  content,
  createdAt: ago(minsAgo),
  action: action ? { id: nextId('a'), ...action } : undefined,
});

function conv(
  id: string,
  name: string,
  email: string,
  channel: Conversation['channel'],
  status: ConversationStatus,
  subject: string,
  sentiment: Conversation['sentiment'],
  messages: Message[],
  escalationReason?: string,
): Conversation {
  const last = [...messages].reverse().find((x) => !x.action && x.role !== 'system') ?? messages[messages.length - 1];
  return {
    id,
    customer: { name, email },
    channel,
    status,
    subject,
    sentiment,
    escalationReason,
    messages,
    lastMessage: last.content,
    updatedAt: messages[messages.length - 1].createdAt,
  };
}

/** Illustrative customer context shown beside each thread. */
const contexts: Record<string, Conversation['context']> = {
  c_1001: {
    customerSince: 'Mar 2024', plan: 'Member', totalOrders: 7, lifetimeValue: 612,
    orders: [{ id: '#48213', item: 'Linen duvet set', status: 'In transit', total: 129 }, { id: '#47001', item: 'Ceramic mugs (4)', status: 'Delivered', total: 56 }],
    history: [{ id: 'h1', subject: 'Wrong colour delivered', when: '3 months ago', outcome: 'Exchanged' }],
  },
  c_1002: {
    customerSince: 'Jan 2023', plan: 'Member', totalOrders: 9, lifetimeValue: 1284,
    orders: [{ id: '#47990', item: 'Pro blender', status: 'Delivered · damaged', total: 340 }, { id: '#46512', item: 'Knife set', status: 'Delivered', total: 180 }],
    history: [{ id: 'h2', subject: 'Late delivery', when: '8 months ago', outcome: 'Resolved by Lumina' }],
  },
  c_1006: {
    customerSince: 'Aug 2025', plan: 'Free', totalOrders: 2, lifetimeValue: 94,
    orders: [{ id: '#48050', item: 'Travel mug', status: 'Delivered', total: 34 }],
    history: [],
  },
};

const conversations: Conversation[] = [
  conv('c_1001', 'Amara Okafor', 'amara@example.com', 'widget', 'ai_handling', "Order hasn't arrived", 'negative', [
    m('customer', "Hi, my order hasn't arrived and it's been over a week.", 9),
    m('ai', 'Looked up order #48213', 9, { tool: 'orders.lookup', label: 'Looked up order #48213', status: 'success', detail: 'In transit · delayed at carrier hub' }),
    m('ai', 'Opened carrier ticket', 8, { tool: 'carrier.ticket', label: 'Opened a carrier ticket', status: 'success', detail: 'Ticket CX-2291 · priority re-route' }),
    m('ai', "I'm sorry about the wait, Amara. Your parcel left the hub this morning and should arrive Thursday. I've opened a priority ticket with the carrier and I'll message you if anything changes.", 8),
    m('customer', 'Okay, thank you. Please keep me posted.', 3),
  ]),
  conv('c_1002', 'Daniel Reyes', 'daniel@example.com', 'email', 'needs_human', 'Refund request over limit', 'negative', [
    m('customer', 'The blender arrived cracked. I want a full refund, $340.', 42),
    m('ai', 'Checked refund eligibility', 41, { tool: 'refunds.check', label: 'Checked refund eligibility', status: 'success', detail: 'Within 30 days · amount exceeds $200 limit' }),
    m('ai', "I'm sorry about the damage. Because this refund is above what I can approve on my own, I've passed it to a teammate with the photos and order details so you won't have to repeat yourself.", 41),
    m('system', 'Escalated to a human: refund exceeds the $200 autonomy limit', 41),
  ], 'Refund exceeds $200 limit'),
  conv('c_1003', 'Priya Nair', 'priya@example.com', 'widget', 'resolved', 'Change delivery address', 'positive', [
    m('customer', 'Can I change the delivery address on my latest order?', 120),
    m('ai', 'Updated shipping address', 119, { tool: 'orders.update_address', label: 'Updated shipping address', status: 'success', detail: 'Order #48102 · not yet dispatched' }),
    m('ai', 'Done. Order #48102 will now ship to 14 Marine Parade. Anything else?', 119),
    m('customer', 'Perfect, thanks!', 117),
  ]),
  conv('c_1004', 'Tomás Silva', 'tomas@example.com', 'whatsapp', 'ai_handling', 'Invoice copy', 'neutral', [
    m('customer', 'Could you resend the invoice for my November order?', 14),
    m('ai', 'Generated invoice', 13, { tool: 'billing.invoice', label: 'Generated invoice INV-3380', status: 'pending', detail: 'Rendering PDF' }),
    m('ai', "Of course, I'm preparing the invoice now and will send it here in a moment.", 13),
  ]),
  conv('c_1005', 'Hannah Becker', 'hannah@example.com', 'widget', 'resolved', 'Cancel subscription', 'neutral', [
    m('customer', 'I would like to cancel my subscription.', 300),
    m('ai', 'Cancelled subscription', 299, { tool: 'billing.cancel', label: 'Cancelled subscription', status: 'success', detail: 'Ends at period close · 3 Jan' }),
    m('ai', "Your subscription is cancelled and stays active until 3 January. You won't be charged again.", 299),
  ]),
  conv('c_1006', 'Kwame Mensah', 'kwame@example.com', 'widget', 'human_handling', 'Account locked out', 'negative', [
    m('customer', "I can't get into my account and the reset email never arrives.", 75),
    m('ai', 'Checked account security', 74, { tool: 'accounts.security', label: 'Checked account security', status: 'failed', detail: 'Multiple failed attempts · verification required' }),
    m('system', 'Escalated to a human: identity verification required', 74),
    m('agent', "Hi Kwame, this is Ife from support. I'll verify your identity and get you back in. Can you confirm the phone number on file?", 30),
  ], 'Identity verification required'),
  conv('c_1007', 'Sofia Rossi', 'sofia@example.com', 'email', 'ai_handling', 'Size exchange', 'positive', [
    m('customer', 'The jacket is a size too small. Can I swap it for a medium?', 22),
    m('ai', 'Checked stock', 21, { tool: 'inventory.check', label: 'Checked stock for size M', status: 'success', detail: '6 in stock' }),
    m('ai', "Medium is in stock. I'll email you a prepaid return label and ship the replacement as soon as the jacket is scanned.", 21),
  ]),
  conv('c_1008', 'Liam O’Connor', 'liam@example.com', 'widget', 'resolved', 'Discount code not working', 'neutral', [
    m('customer', 'My code WELCOME10 says invalid.', 600),
    m('ai', 'Validated promo code', 599, { tool: 'promos.validate', label: 'Validated code WELCOME10', status: 'success', detail: 'Valid for first orders only' }),
    m('ai', 'That code only works on a first order. I applied a one-time 10% credit to your account instead.', 599),
  ]),
];

// Attach context to the seed conversations that have it, and queue the over-limit refund for approval.
for (const c of conversations) {
  c.context = contexts[c.id] ?? {
    customerSince: 'Jun 2025', plan: 'Free', totalOrders: 3, lifetimeValue: 148,
    orders: [{ id: `#${47000 + Number(c.id.slice(-2))}`, item: 'Recent order', status: 'Delivered', total: 49 }],
    history: [],
  };
}
const refundCase = conversations.find((c) => c.id === 'c_1002');
if (refundCase) {
  refundCase.pendingApproval = { id: 'ap_1', label: 'Refund $340.00', amount: 340, reason: 'Above the $200 autonomy limit' };
}

const settings: Settings = {
  workspaceName: 'Meridian Goods',
  greeting: "Hi, I'm Lumina. Ask me anything about your order, or I can fix it for you.",
  autonomy: 'low_risk',
  refundLimit: 200,
  escalateOnNegative: true,
  widgetPosition: 'right',
  integrations: [
    { id: 'shopify', name: 'Shopify', description: 'Look up orders, update addresses, create returns.', connected: true },
    { id: 'stripe', name: 'Stripe', description: 'Check payments and issue refunds within your limits.', connected: true },
    { id: 'zendesk', name: 'Zendesk', description: 'Sync escalated tickets to your human queue.', connected: false },
    { id: 'slack', name: 'Slack', description: 'Notify your team when a conversation needs a person.', connected: false },
    { id: 'hubspot', name: 'HubSpot', description: 'Read customer records and log conversations.', connected: false },
  ],
};

export const mockDb = {
  conversations,
  settings,
  find(id: string) {
    return conversations.find((c) => c.id === id);
  },
  append(conversationId: string, partial: Pick<Message, 'role' | 'content'> & { action?: ActionRun }): Message {
    const c = conversations.find((x) => x.id === conversationId);
    if (!c) throw new Error('Conversation not found');
    const msg: Message = { id: nextId('m'), createdAt: new Date().toISOString(), ...partial };
    c.messages.push(msg);
    if (!msg.action && msg.role !== 'system') c.lastMessage = msg.content;
    c.updatedAt = msg.createdAt;
    return msg;
  },
};
