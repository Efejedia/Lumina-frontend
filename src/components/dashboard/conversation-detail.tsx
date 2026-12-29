'use client';

import Link from 'next/link';
import { memo, useEffect, useRef, useState } from 'react';
import { m as motion } from 'framer-motion';
import { ArrowLeft, Check, Loader2, X } from 'lucide-react';
import { EmptyState } from '@/components/dashboard/empty-state';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/input';
import { TypingIndicator } from '@/features/widget/typing-indicator';
import { useConversation, useDecision, useReply, useResolve, useTakeOver } from '@/hooks/use-conversations';
import { cn, formatTime } from '@/lib/utils';
import { useRealtimeStore } from '@/stores/realtime-store';
import type { Conversation, Message } from '@/types';

const Row = memo(function Row({ m }: { m: Message }) {
  if (m.role === 'system') {
    return <p className="py-1 text-center text-xs text-ink-muted">{m.content}</p>;
  }
  if (m.action) {
    const a = m.action;
    const Icon = a.status === 'success' ? Check : a.status === 'failed' ? X : Loader2;
    return (
      <div className="flex justify-start">
        <div className="flex max-w-[34rem] items-start gap-3 rounded-xl border border-bottle-100 bg-bottle-50 px-4 py-3">
          <span
            className={cn(
              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white',
              a.status === 'success' && 'bg-bottle',
              a.status === 'failed' && 'bg-clay-500',
              a.status === 'pending' && 'bg-amber-500',
            )}
          >
            <Icon className={cn('h-3 w-3', a.status === 'pending' && 'animate-spin')} strokeWidth={3} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-bottle-800">{a.label}</p>
            {a.detail && <p className="text-xs text-bottle-600">{a.detail}</p>}
            <p className="mt-1 font-mono text-[11px] text-bottle-500">{a.tool}</p>
          </div>
        </div>
      </div>
    );
  }
  const customer = m.role === 'customer';
  const agent = m.role === 'agent';
  return (
    <div className={cn('flex flex-col', agent ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[34rem] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          customer && 'rounded-bl-md bg-cream-200',
          m.role === 'ai' && 'rounded-bl-md border border-line bg-white',
          agent && 'rounded-br-md bg-bottle text-cream-50',
        )}
      >
        {m.content}
      </div>
      <span className="mt-1 px-1 text-[11px] text-ink-muted">
        {customer ? 'Customer' : agent ? 'You' : 'Lumina'} · {formatTime(m.createdAt)}
      </span>
    </div>
  );
});

function ApprovalCard({ conversation, id }: { conversation: Conversation; id: string }) {
  const decide = useDecision(id);
  const ap = conversation.pendingApproval;
  if (!ap) return null;
  return (
    <div className="mx-5 mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-amber-700">Approval needed</p>
          <p className="mt-1 font-display text-2xl">{ap.label}</p>
          <p className="text-sm text-ink-soft">{ap.reason}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" disabled={decide.isPending} onClick={() => decide.mutate('decline')}>
            Decline
          </Button>
          <Button size="sm" disabled={decide.isPending} onClick={() => decide.mutate('approve')}>
            {decide.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Approve
          </Button>
        </div>
      </div>
    </div>
  );
}

function ContextPanel({ c }: { c: Conversation }) {
  const ctx = c.context;
  if (!ctx) return null;
  return (
    <aside aria-label="Customer context" className="scroll-thin hidden w-72 shrink-0 overflow-y-auto border-l border-line bg-cream-50/60 p-5 xl:block">
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">Customer</p>
      <p className="mt-2 font-display text-xl">{c.customer.name}</p>
      <p className="break-all text-sm text-ink-soft">{c.customer.email}</p>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        {[
          ['Since', ctx.customerSince],
          ['Plan', ctx.plan],
          ['Orders', String(ctx.totalOrders)],
          ['Lifetime', `$${ctx.lifetimeValue.toLocaleString()}`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-line bg-white px-3 py-2">
            <dt className="text-xs text-ink-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-7 text-xs font-medium uppercase tracking-wider text-ink-muted">Recent orders</p>
      <ul className="mt-2 space-y-2">
        {ctx.orders.map((o) => (
          <li key={o.id} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <span className="font-medium">{o.id}</span>
              <span className="text-ink-soft">${o.total}</span>
            </div>
            <p className="truncate text-ink-soft">{o.item}</p>
            <p className="text-xs text-bottle-500">{o.status}</p>
          </li>
        ))}
      </ul>

      <p className="mt-7 text-xs font-medium uppercase tracking-wider text-ink-muted">Past conversations</p>
      {ctx.history.length === 0 ? (
        <p className="mt-2 text-sm text-ink-muted">First time contacting support.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {ctx.history.map((h) => (
            <li key={h.id} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm">
              <p className="font-medium">{h.subject}</p>
              <p className="text-xs text-ink-muted">
                {h.when} · {h.outcome}
              </p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export function ConversationDetail({ id }: { id: string }) {
  const { data: c, isLoading, isError } = useConversation(id);
  const typing = useRealtimeStore((s) => !!s.typing[id]);
  const takeOver = useTakeOver(id);
  const resolve = useResolve(id);
  const reply = useReply(id);
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [c?.messages.length, typing]);

  if (isLoading) {
    return (
      <div className="flex-1 space-y-4 p-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-16 w-2/3" />
        <Skeleton className="h-16 w-1/2" />
      </div>
    );
  }
  if (isError || !c) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <EmptyState title="Conversation not found" description="It may have been removed.">
          <Button asChild variant="secondary" size="sm">
            <Link href="/dashboard/conversations">Back to inbox</Link>
          </Button>
        </EmptyState>
      </div>
    );
  }

  const canReply = c.status === 'human_handling';
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    reply.mutate(text);
  };

  return (
    <div className="flex min-w-0 flex-1">
      <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-3 border-b border-line bg-white/60 px-5 py-4">
          <Link href="/dashboard/conversations" aria-label="Back to inbox" className="rounded-full p-2 hover:bg-cream-200 lg:hidden">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate font-display text-xl">{c.customer.name}</h2>
              <StatusBadge status={c.status} />
              <Badge className="capitalize">{c.channel}</Badge>
            </div>
            <p className="truncate text-sm text-ink-soft">
              {c.subject} · {c.customer.email}
            </p>
          </div>
          <div className="flex gap-2">
            {c.status !== 'resolved' && (
              <Button variant="secondary" size="sm" onClick={() => resolve.mutate()} disabled={resolve.isPending}>
                Mark resolved
              </Button>
            )}
            {(c.status === 'ai_handling' || c.status === 'needs_human') && (
              <Button size="sm" onClick={() => takeOver.mutate()} disabled={takeOver.isPending}>
                {takeOver.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Take over
              </Button>
            )}
          </div>
        </header>

        {c.escalationReason && c.status !== 'resolved' && (
          <div className="border-b border-clay-100 bg-clay-50 px-5 py-2.5 text-sm text-clay-700">Escalated: {c.escalationReason}</div>
        )}
        <ApprovalCard conversation={c} id={id} />

        <div className="scroll-thin flex-1 space-y-3 overflow-y-auto px-5 py-6">
          {c.messages.map((m) => (
            <Row key={m.id} m={m} />
          ))}
          {typing && <TypingIndicator />}
          <div ref={endRef} />
        </div>

        <footer className="border-t border-line bg-white/70 p-4">
          {canReply ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Reply to ${c.customer.name.split(' ')[0]}…`}
                aria-label="Reply"
                className="h-11 flex-1 rounded-full border border-line bg-white px-5 text-sm outline-none placeholder:text-ink-muted focus:border-bottle-400"
              />
              <Button type="submit" disabled={!draft.trim() || reply.isPending}>
                Send
              </Button>
            </form>
          ) : (
            <p className="text-center text-sm text-ink-muted">
              {c.status === 'resolved' ? 'This conversation is resolved.' : 'Lumina is on this one. Take over to reply yourself.'}
            </p>
          )}
        </footer>
      </motion.div>
      <ContextPanel c={c} />
    </div>
  );
}
