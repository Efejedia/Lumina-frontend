export type Role = 'customer' | 'ai' | 'agent' | 'system';

export interface ActionRun {
  id: string;
  tool: string; // e.g. "orders.lookup"
  label: string; // human readable, e.g. "Looked up order #48213"
  status: 'success' | 'pending' | 'failed';
  detail?: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  action?: ActionRun;
}

export type ConversationStatus = 'ai_handling' | 'needs_human' | 'human_handling' | 'resolved';
export type Channel = 'widget' | 'email' | 'whatsapp';

export interface CustomerContext {
  customerSince: string; // e.g. "Mar 2024"
  plan: string;
  totalOrders: number;
  lifetimeValue: number;
  orders: { id: string; item: string; status: string; total: number }[];
  history: { id: string; subject: string; when: string; outcome: string }[];
}

export interface PendingApproval {
  id: string;
  label: string; // e.g. "Refund $340.00"
  amount?: number;
  reason: string;
}

export interface Conversation {
  id: string;
  customer: { name: string; email: string };
  context?: CustomerContext;
  pendingApproval?: PendingApproval;
  channel: Channel;
  status: ConversationStatus;
  subject: string;
  lastMessage: string;
  updatedAt: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  escalationReason?: string;
  messages: Message[];
}

export type ConversationSummary = Omit<Conversation, 'messages'>;

export type StatusFilter = 'all' | 'ai' | 'human' | 'resolved';

export interface ConversationFilter {
  status?: StatusFilter;
  q?: string;
}

export interface Overview {
  conversations: number;
  conversationsDelta: number;
  resolutionRate: number;
  resolutionDelta: number;
  avgResponseSeconds: number;
  responseDelta: number;
  actionsTaken: number;
  actionsDelta: number;
  series: { label: string; conversations: number; resolved: number }[];
  recentActions: {
    id: string;
    conversationId: string;
    customer: string;
    label: string;
    detail?: string;
    status: ActionRun['status'];
    at: string;
  }[];
}

export interface Performance {
  autoResolutionRate: number;
  csat: number;
  actionSuccessRate: number;
  avgHandleSeconds: number;
  intents: { label: string; count: number; autoRate: number }[];
  escalations: { reason: string; count: number }[];
  weekly: { week: string; ai: number; human: number }[];
}

export type Autonomy = 'suggest' | 'low_risk' | 'full';

export interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
}

export interface Settings {
  workspaceName: string;
  greeting: string;
  autonomy: Autonomy;
  refundLimit: number;
  escalateOnNegative: boolean;
  widgetPosition: 'right' | 'left';
  integrations: Integration[];
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResult {
  token: string;
  user: User;
}

export type RealtimeEvent =
  | { type: 'message.created'; conversationId: string; message: Message }
  | { type: 'conversation.updated'; conversationId: string }
  | { type: 'typing'; conversationId: string; typing: boolean };

export interface WidgetReplyStep {
  delayMs: number;
  message: Pick<Message, 'role' | 'content' | 'action'>;
}

export interface WidgetReply {
  steps: WidgetReplyStep[];
  escalated: boolean;
}
