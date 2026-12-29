'use client';

import { useCallback } from 'react';
import { widgetApi } from '@/lib/api/widget';
import { delay } from '@/lib/utils';
import { useWidgetStore } from '@/stores/widget-store';

/** Sends a customer message and plays the agent's reply back step by step. */
export function useWidgetChat() {
  const sessionId = useWidgetStore((s) => s.sessionId);
  const push = useWidgetStore((s) => s.push);
  const setTyping = useWidgetStore((s) => s.setTyping);
  const setEscalated = useWidgetStore((s) => s.setEscalated);

  return useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content) return;
      push({ role: 'customer', content });
      setTyping(true);
      try {
        const reply = await widgetApi.send(sessionId, content);
        for (const step of reply.steps) {
          setTyping(true);
          await delay(step.delayMs);
          push(step.message);
        }
        if (reply.escalated) setEscalated(true);
      } catch {
        push({ role: 'system', content: "Something went wrong on our side. Please try again." });
      } finally {
        setTyping(false);
      }
    },
    [sessionId, push, setTyping, setEscalated],
  );
}
