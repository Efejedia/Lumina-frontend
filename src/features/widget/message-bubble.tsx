'use client';

import { memo } from 'react';
import { m as motion } from 'framer-motion';
import { Check, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ActionRun, Message } from '@/types';

function ActionChip({ action }: { action: ActionRun }) {
  const Icon = action.status === 'success' ? Check : action.status === 'failed' ? X : Loader2;
  return (
    <div className="flex max-w-[86%] items-start gap-2.5 rounded-xl border border-bottle-100 bg-bottle-50 px-3 py-2.5">
      <span
        className={cn(
          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white',
          action.status === 'success' && 'bg-bottle',
          action.status === 'failed' && 'bg-clay-500',
          action.status === 'pending' && 'bg-amber-500',
        )}
      >
        <Icon className={cn('h-2.5 w-2.5', action.status === 'pending' && 'animate-spin')} strokeWidth={3} />
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-medium leading-tight text-bottle-800">{action.label}</p>
        {action.detail && <p className="mt-0.5 text-xs text-bottle-600">{action.detail}</p>}
      </div>
    </div>
  );
}

// memo: typing in the composer re-renders ChatWindow on every keystroke, but message objects are stable.
export const MessageBubble = memo(function MessageBubble({ message }: { message: Message }) {
  const mine = message.role === 'customer';

  if (message.role === 'system') {
    return (
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-1 text-center text-xs text-ink-muted">
        {message.content}
      </motion.p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex', mine ? 'justify-end' : 'justify-start')}
    >
      {message.action ? (
        <ActionChip action={message.action} />
      ) : (
        <div
          className={cn(
            'max-w-[86%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
            mine ? 'rounded-br-md bg-bottle text-cream-50' : 'rounded-bl-md border border-line bg-white text-ink',
          )}
        >
          {message.content}
        </div>
      )}
    </motion.div>
  );
});
