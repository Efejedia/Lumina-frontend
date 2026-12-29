'use client';

import { useEffect } from 'react';
import { AnimatePresence, m as motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useWidgetStore } from '@/stores/widget-store';
import { ChatWindow } from './chat-window';

interface WidgetProps {
  brand?: string;
  /** true when rendered inside the iframe served at /embed */
  embedded?: boolean;
}

export function Widget({ brand = 'Meridian Goods', embedded = false }: WidgetProps) {
  const open = useWidgetStore((s) => s.open);
  const unread = useWidgetStore((s) => s.unread);
  const toggle = useWidgetStore((s) => s.toggle);

  // Tell the host page (public/embed.js) to grow or shrink the iframe.
  useEffect(() => {
    if (embedded && window.parent !== window) {
      window.parent.postMessage({ source: 'lumina', type: open ? 'open' : 'close' }, '*');
    }
  }, [open, embedded]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            key="window"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            style={{ transformOrigin: 'bottom right' }}
          >
            <ChatWindow brand={brand} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Close support chat' : 'Open support chat'}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-bottle text-cream-50 shadow-lift"
      >
        {!open && unread > 0 && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-bottle-400" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'x' : 'chat'}
            initial={{ rotate: -80, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 80, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="relative"
          >
            {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </motion.span>
        </AnimatePresence>
        {!open && unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-cream bg-amber-500 px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </motion.button>
    </div>
  );
}
