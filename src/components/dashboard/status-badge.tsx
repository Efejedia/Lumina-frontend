import { Badge } from '@/components/ui/badge';
import type { ConversationStatus } from '@/types';

const map: Record<ConversationStatus, { label: string; tone: 'green' | 'clay' | 'amber' | 'neutral' }> = {
  ai_handling: { label: 'Lumina handling', tone: 'green' },
  needs_human: { label: 'Needs a human', tone: 'clay' },
  human_handling: { label: 'Human handling', tone: 'amber' },
  resolved: { label: 'Resolved', tone: 'neutral' },
};

export function StatusBadge({ status }: { status: ConversationStatus }) {
  const s = map[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}
