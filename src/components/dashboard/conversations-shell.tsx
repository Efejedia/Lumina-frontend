'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { memo, useState } from 'react';
import { Search } from 'lucide-react';
import { EmptyState } from '@/components/dashboard/empty-state';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Skeleton } from '@/components/ui/input';
import { useConversations } from '@/hooks/use-conversations';
import { useDebounced } from '@/hooks/use-debounced';
import { cn, initials, timeAgo } from '@/lib/utils';
import type { ConversationSummary, StatusFilter } from '@/types';

const tabs: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'Lumina' },
  { id: 'human', label: 'Human' },
  { id: 'resolved', label: 'Resolved' },
];

const sentimentDot = { positive: 'bg-bottle-400', neutral: 'bg-cream-300', negative: 'bg-clay-500' } as const;

const Row = memo(function Row({ c, active }: { c: ConversationSummary; active: boolean }) {
  return (
    <Link
      href={`/dashboard/conversations/${c.id}`}
      aria-current={active ? 'page' : undefined}
      className={cn('block border-b border-line/70 px-4 py-4 transition-colors', active ? 'bg-bottle-50' : 'hover:bg-cream-100')}
    >
      <div className="flex items-start gap-3">
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-200 text-xs font-semibold text-ink-soft">
          {initials(c.customer.name)}
          <span
            title={`${c.sentiment} sentiment`}
            className={cn('absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-cream-50', sentimentDot[c.sentiment])}
          />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-medium">{c.customer.name}</p>
            <span className="shrink-0 text-xs text-ink-muted">{timeAgo(c.updatedAt)}</span>
          </div>
          <p className="truncate text-sm text-ink-soft">{c.subject}</p>
          <p className="mt-0.5 truncate text-xs text-ink-muted">{c.lastMessage}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <StatusBadge status={c.status} />
            {c.pendingApproval && (
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">Approval needed</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
});

export function ConversationsShell({ children }: { children: React.ReactNode }) {
  const selected = useSelectedLayoutSegment();
  const [status, setStatus] = useState<StatusFilter>('all');
  const [q, setQ] = useState('');
  const debouncedQ = useDebounced(q, 300);
  const { data, isLoading } = useConversations({ status, q: debouncedQ });

  return (
    <div className="flex h-[calc(100dvh-7.25rem)] lg:h-[calc(100dvh-4rem)]">
      <section
        aria-label="Conversations"
        className={cn('w-full shrink-0 flex-col border-r border-line bg-cream-50/60 lg:flex lg:w-[22rem]', selected ? 'hidden' : 'flex')}
      >
        <div className="space-y-3 border-b border-line p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search customers or topics"
              aria-label="Search conversations"
              className="h-10 w-full rounded-full border border-line bg-white pl-10 pr-4 text-sm outline-none placeholder:text-ink-muted focus:border-bottle-400"
            />
          </div>
          <div role="tablist" aria-label="Filter conversations" className="flex gap-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={status === t.id}
                onClick={() => setStatus(t.id)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                  status === t.id ? 'bg-bottle text-cream-50' : 'text-ink-soft hover:bg-cream-200',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="scroll-thin flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="space-y-3 p-4">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : data && data.length > 0 ? (
            data.map((c) => <Row key={c.id} c={c} active={selected === c.id} />)
          ) : (
            <EmptyState title="No conversations" description="Nothing matches this filter yet." />
          )}
        </div>
      </section>

      <section className={cn('min-w-0 flex-1 lg:flex', selected ? 'flex' : 'hidden')}>{children}</section>
    </div>
  );
}
