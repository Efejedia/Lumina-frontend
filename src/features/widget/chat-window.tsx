'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mic, Minus } from 'lucide-react';
import { useWidgetStore } from '@/stores/widget-store';
import { MessageBubble } from './message-bubble';
import { TypingIndicator } from './typing-indicator';
import { useWidgetChat } from './use-widget-chat';

const SUGGESTIONS = ['Where is my order?', 'Update my payment method', 'Cancel an order', 'Talk to a person'];

export function ChatWindow({ brand }: { brand: string }) {
  const messages = useWidgetStore((s) => s.messages);
  const typing = useWidgetStore((s) => s.typing);
  const escalated = useWidgetStore((s) => s.escalated);
  const setOpen = useWidgetStore((s) => s.setOpen);
  const send = useWidgetChat();
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, typing]);

  const submit = (text: string) => {
    if (!text.trim() || typing) return;
    setDraft('');
    void send(text);
  };

  return (
    <div className="flex h-[min(620px,calc(100dvh-7rem))] w-[min(392px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-cream-50 shadow-lift">
      <header className="flex items-center gap-3 border-b border-line bg-white px-5 py-4">
        <div className="relative">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bottle font-display text-lg text-cream-50">L</div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-bottle-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-tight">{brand} Support</p>
          <p className="text-xs text-ink-muted">{escalated ? 'A teammate is joining' : 'Replies instantly'}</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Minimise chat"
          className="rounded-full p-2 text-ink-muted transition-colors hover:bg-cream-200 hover:text-ink"
        >
          <Minus className="h-4 w-4" />
        </button>
      </header>

      <div className="scroll-thin flex-1 space-y-2.5 overflow-y-auto px-4 py-5">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => submit(s)}
                className="rounded-full border border-bottle-200 bg-white px-3.5 py-1.5 text-xs font-medium text-bottle-700 transition-colors hover:bg-bottle-50"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {typing && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(draft);
        }}
        className="border-t border-line bg-white p-3"
      >
        <div className="flex items-center gap-2 rounded-full border border-line bg-cream-50 py-1.5 pl-4 pr-1.5 focus-within:border-bottle-400">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message…"
            aria-label="Message"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted"
          />
          <button
            type="button"
            disabled
            title="Voice is coming soon"
            aria-label="Voice (coming soon)"
            className="rounded-full p-2 text-ink-muted/60"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label="Send"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-bottle text-cream-50 transition-all hover:bg-bottle-600 disabled:bg-cream-300 disabled:text-ink-muted"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-ink-muted">Powered by Lumina</p>
      </form>
    </div>
  );
}
