'use client';

import { m as motion } from 'framer-motion';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/input';
import { usePerformance } from '@/hooks/use-conversations';
import { formatSeconds } from '@/lib/utils';

function Bar({ label, value, max, suffix, index }: { label: string; value: number; max: number; suffix: string; index: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-ink-soft">{suffix}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-cream-200">
        <motion.div
          className="h-full rounded-full bg-bottle-400"
          initial={{ width: 0 }}
          animate={{ width: `${(value / max) * 100}%` }}
          transition={{ duration: 0.8, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function PerformancePage() {
  const { data, isLoading } = usePerformance();
  const maxIntent = data ? Math.max(...data.intents.map((i) => i.count)) : 1;
  const maxEsc = data ? Math.max(...data.escalations.map((i) => i.count)) : 1;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-5 py-8 lg:px-8">
      <div>
        <h2 className="text-3xl">How well Lumina is doing</h2>
        <p className="mt-1 text-sm text-ink-soft">Quality, speed and where it still needs a hand.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} loading={isLoading} label="Resolved without a human" value={data && `${data.autoResolutionRate}%`} />
        <StatCard index={1} loading={isLoading} label="Customer satisfaction" value={data && `${data.csat} / 5`} />
        <StatCard index={2} loading={isLoading} label="Action success rate" value={data && `${data.actionSuccessRate}%`} />
        <StatCard index={3} loading={isLoading} label="Avg. handle time" value={data && formatSeconds(data.avgHandleSeconds)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top topics</CardTitle>
            <span className="text-xs text-ink-muted">conversations · auto-resolve rate</span>
          </CardHeader>
          <CardContent className="space-y-5">
            {isLoading || !data ? (
              <Skeleton className="h-48 w-full" />
            ) : (
              data.intents.map((i, idx) => (
                <Bar key={i.label} index={idx} label={i.label} value={i.count} max={maxIntent} suffix={`${i.count} · ${i.autoRate}%`} />
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why conversations escalate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {isLoading || !data ? (
              <Skeleton className="h-48 w-full" />
            ) : (
              data.escalations.map((e, idx) => (
                <Bar key={e.reason} index={idx} label={e.reason} value={e.count} max={maxEsc} suffix={`${e.count}`} />
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Who resolves what, by week</CardTitle>
          <div className="flex gap-4 text-xs text-ink-soft">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-bottle-400" />Lumina</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-100" />Human</span>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading || !data ? (
            <Skeleton className="h-32 w-full" />
          ) : (
            <div className="space-y-3">
              {data.weekly.map((w, idx) => (
                <div key={w.week} className="flex items-center gap-4">
                  <span className="w-8 text-sm text-ink-muted">{w.week}</span>
                  <div className="flex h-8 flex-1 overflow-hidden rounded-lg">
                    <motion.div
                      className="flex items-center bg-bottle-400 pl-3 text-xs font-medium text-white"
                      initial={{ width: 0 }}
                      animate={{ width: `${w.ai}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.08 }}
                    >
                      {w.ai}%
                    </motion.div>
                    <motion.div
                      className="flex items-center bg-amber-100 pl-3 text-xs font-medium text-amber-700"
                      initial={{ width: 0 }}
                      animate={{ width: `${w.human}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.08 }}
                    >
                      {w.human}%
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
