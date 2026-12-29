import { delay } from '@/lib/utils';
import type { Conversation, ConversationFilter, ConversationSummary, Message } from '@/types';
import { http, USE_MOCK } from './http';
import { mockDb } from './mock-db';

const toSummary = ({ messages: _messages, ...rest }: Conversation): ConversationSummary => rest;

export const conversationsApi = {
  async list(filter: ConversationFilter = {}): Promise<ConversationSummary[]> {
    if (!USE_MOCK) return http('/conversations', { query: { status: filter.status, q: filter.q } });
    await delay(350);
    const q = filter.q?.trim().toLowerCase();
    return mockDb.conversations
      .filter((c) => {
        switch (filter.status) {
          case 'ai':
            return c.status === 'ai_handling';
          case 'human':
            return c.status === 'needs_human' || c.status === 'human_handling';
          case 'resolved':
            return c.status === 'resolved';
          default:
            return true;
        }
      })
      .filter((c) => !q || c.customer.name.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q))
      .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
      .map(toSummary);
  },

  async get(id: string): Promise<Conversation> {
    if (!USE_MOCK) return http(`/conversations/${id}`);
    await delay(250);
    const c = mockDb.find(id);
    if (!c) throw new Error('Conversation not found');
    return structuredClone(c);
  },

  async takeOver(id: string): Promise<void> {
    if (!USE_MOCK) return http(`/conversations/${id}/takeover`, { method: 'POST' });
    await delay(300);
    const c = mockDb.find(id);
    if (!c) return;
    c.status = 'human_handling';
    mockDb.append(id, { role: 'system', content: 'A teammate took over this conversation' });
  },

  async reply(id: string, content: string): Promise<Message> {
    if (!USE_MOCK) return http(`/conversations/${id}/messages`, { method: 'POST', json: { content } });
    await delay(300);
    return mockDb.append(id, { role: 'agent', content });
  },

  /** Approve or decline an action Lumina paused because it exceeded its limits. */
  async decide(id: string, decision: 'approve' | 'decline'): Promise<void> {
    if (!USE_MOCK) return http(`/conversations/${id}/approval`, { method: 'POST', json: { decision } });
    await delay(500);
    const c = mockDb.find(id);
    if (!c?.pendingApproval) return;
    const { label, id: approvalId } = c.pendingApproval;
    if (decision === 'approve') {
      mockDb.append(id, {
        role: 'ai',
        content: '',
        action: { id: approvalId, tool: 'refunds.issue', label: `${label} issued`, status: 'success', detail: 'Approved by a teammate' },
      });
      mockDb.append(id, { role: 'ai', content: "Good news: a teammate approved your refund. It's on its way to your original payment method." });
      c.status = 'human_handling';
    } else {
      mockDb.append(id, { role: 'system', content: `${label} was declined by a teammate` });
      c.status = 'human_handling';
    }
    c.pendingApproval = undefined;
  },

  async resolve(id: string): Promise<void> {
    if (!USE_MOCK) return http(`/conversations/${id}/resolve`, { method: 'POST' });
    await delay(300);
    const c = mockDb.find(id);
    if (!c) return;
    c.status = 'resolved';
    mockDb.append(id, { role: 'system', content: 'Marked as resolved' });
  },
};
