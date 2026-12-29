'use client';

import Link from 'next/link';
import { Check, Loader2, X } from 'lucide-react';
import { AreaChart } from '@/components/dashboard/area-chart';
import { EmptyState } from '@/components/dashboard/empty-state';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/input';
import { useConversations, useOverview } from '@/hooks/use-conversations';
import { cn, formatSeconds, timeAgo } from '@/lib/utils';

export default function OverviewPage() {
  const { data, isLoading } = useOverview();
  const human = useConversations({ status: 'human' });
  const needs = (human.data ?? []).filter((c) => c.status === 'needs_human');

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-5 py-8 lg:px-8">
      <div>
        <h2 className="text-3xl">Here&apos;s how support is going</h2>
        <p className="mt-1 text-sm text-ink-soft">Last 14 days · updates live</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} loading={isLoading} label="Conversations" value={data?.conversations.toLocaleString()} delta={data?.conversationsDelta} />
        <StatCard index={1} loading={isLoading} label="Resolved by Lumina" value={data && `${data.resolutionRate}%`} delta={data?.resolutionDelta} />
        <StatCard index={2} loading={isLoading} label="Avg. first response" value={data && formatSeconds(data.avgResponseSeconds)} delta={data?.responseDelta} lowerIsBetter />
        <StatCard index={3} loading={isLoading} label="Actions taken" value={data?.actionsTaken.toLocaleString()} delta={data?.actionsDelta} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conversation volume</CardTitle>
          <div className="flex items-center gap-4 text-xs text-ink-soft">
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-bottle-500" />All</span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded border-t-2 border-dashed border-amber-500" />Resolved by Lumina</span>
          </div>
        </CardHeader>
        <CardContent>{isLoading || !data ? <Skeleton className="h-60 w-full" /> : <AreaChart data={data.series} />}</CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Needs a human</CardTitle>
            <Link href="/dashboard/conversations" className="text-xs font-medium text-bottle-500 hover:underline">View all</Link>
          </CardHeader>
          <CardContent className="space-y-1">
            {human.isLoading ? (
              <Skeleton className="h-28 w-full" />
            ) : needs.length === 0 ? (
              <EmptyState title="All clear" description="Nothing is waiting for a person right now." className="py-8" />
            ) : (
              needs.slice(0, 4).map((c) => (
                <Link key={c.id} href={`/dashboard/conversations/${c.id}`} className="block rounded-xl p-3 transition-colors hover:bg-cream-100">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-medium">{c.customer.name}</p>
                    <span className="shrink-0 text-xs text-ink-muted">{timeAgo(c.updatedAt)}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-ink-soft">{c.subject}</p>
                  {c.escalationReason && <p className="mt-1 text-xs text-clay-500">{c.escalationReason}</p>}
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent AI actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {isLoading || !data ? (
              <Skeleton className="h-28 w-full" />
            ) : (
              data.recentActions.map((a) => {
                const Icon = a.status === 'success' ? Check : a.status === 'failed' ? X : Loader2;
                return (
                  <Link key={a.id} href={`/dashboard/conversations/${a.conversationId}`} className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-cream-100">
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
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{a.label}</p>
                      <p className="truncate text-xs text-ink-soft">{a.customer}{a.detail ? ` · ${a.detail}` : ''}</p>
                    </div>
                    <span className="shrink-0 text-xs text-ink-muted">{timeAgo(a.at)}</span>
                  </Link>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
