import { delay } from '@/lib/utils';
import type { Overview, Performance } from '@/types';
import { http, USE_MOCK } from './http';
import { mockDb } from './mock-db';

function buildSeries() {
  const days = 14;
  return Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    const base = 120 + Math.round(Math.sin(i / 2) * 24) + i * 3;
    const weekend = [0, 6].includes(d.getDay()) ? -35 : 0;
    const conversations = base + weekend;
    return {
      label: d.toLocaleDateString([], { month: 'short', day: 'numeric' }),
      conversations,
      resolved: Math.round(conversations * (0.66 + (i % 4) * 0.02)),
    };
  });
}

export const analyticsApi = {
  async overview(): Promise<Overview> {
    if (!USE_MOCK) return http('/analytics/overview');
    await delay(450);
    const series = buildSeries();
    const recentActions = mockDb.conversations
      .flatMap((c) =>
        c.messages
          .filter((x) => x.action)
          .map((x) => ({
            id: x.action!.id,
            conversationId: c.id,
            customer: c.customer.name,
            label: x.action!.label,
            detail: x.action!.detail,
            status: x.action!.status,
            at: x.createdAt,
          })),
      )
      .sort((a, b) => +new Date(b.at) - +new Date(a.at))
      .slice(0, 6);
    return {
      conversations: series.reduce((n, s) => n + s.conversations, 0),
      conversationsDelta: 12.4,
      resolutionRate: 71.8,
      resolutionDelta: 3.1,
      avgResponseSeconds: 4.2,
      responseDelta: -18.5,
      actionsTaken: 1286,
      actionsDelta: 22.0,
      series,
      recentActions,
    };
  },

  async performance(): Promise<Performance> {
    if (!USE_MOCK) return http('/analytics/performance');
    await delay(450);
    return {
      autoResolutionRate: 71.8,
      csat: 4.6,
      actionSuccessRate: 96.2,
      avgHandleSeconds: 148,
      intents: [
        { label: 'Order status', count: 612, autoRate: 94 },
        { label: 'Returns & exchanges', count: 341, autoRate: 78 },
        { label: 'Address changes', count: 214, autoRate: 91 },
        { label: 'Billing questions', count: 188, autoRate: 66 },
        { label: 'Account access', count: 97, autoRate: 31 },
      ],
      escalations: [
        { reason: 'Refund above limit', count: 74 },
        { reason: 'Identity verification', count: 52 },
        { reason: 'Negative sentiment', count: 41 },
        { reason: 'Customer asked for a person', count: 33 },
        { reason: 'Low confidence', count: 19 },
      ],
      weekly: [
        { week: 'W1', ai: 58, human: 42 },
        { week: 'W2', ai: 63, human: 37 },
        { week: 'W3', ai: 68, human: 32 },
        { week: 'W4', ai: 72, human: 28 },
      ],
    };
  },
};
