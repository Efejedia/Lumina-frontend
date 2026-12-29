'use client';

import { m as motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function StatCard({
  label,
  value,
  delta,
  lowerIsBetter,
  loading,
  index = 0,
}: {
  label: string;
  value?: string;
  delta?: number;
  lowerIsBetter?: boolean;
  loading?: boolean;
  index?: number;
}) {
  const good = delta === undefined ? true : lowerIsBetter ? delta < 0 : delta > 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
    >
      <Card className="p-5 transition-shadow hover:shadow-lift">
        <p className="text-sm text-ink-soft">{label}</p>
        {loading ? (
          <Skeleton className="mt-3 h-9 w-24" />
        ) : (
          <p className="mt-2 font-display text-4xl tracking-tight">{value}</p>
        )}
        {loading ? (
          <Skeleton className="mt-3 h-4 w-32" />
        ) : (
          delta !== undefined && (
            <p className={cn('mt-2 text-xs font-medium', good ? 'text-bottle-500' : 'text-clay-500')}>
              {delta > 0 ? '+' : ''}
              {delta.toFixed(1)}% <span className="font-normal text-ink-muted">vs previous 14 days</span>
            </p>
          )
        )}
      </Card>
    </motion.div>
  );
}
