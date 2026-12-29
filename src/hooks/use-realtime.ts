'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { connectRealtime } from '@/lib/realtime/socket';
import { useRealtimeStore } from '@/stores/realtime-store';

/**
 * Mount once in the dashboard shell. Realtime events only touch the conversation caches;
 * analytics are polled separately, so a busy inbox does not trigger a refetch storm.
 * Bursts of events are coalesced into a single list refetch.
 */
export function useRealtime() {
  const qc = useQueryClient();
  const setStatus = useRealtimeStore((s) => s.setStatus);
  const setTyping = useRealtimeStore((s) => s.setTyping);

  useEffect(() => {
    let listTimer: ReturnType<typeof setTimeout> | undefined;
    const disconnect = connectRealtime((e) => {
      if (e.type === 'typing') {
        setTyping(e.conversationId, e.typing);
        return;
      }
      qc.invalidateQueries({ queryKey: ['conversation', e.conversationId] });
      clearTimeout(listTimer);
      listTimer = setTimeout(() => qc.invalidateQueries({ queryKey: ['conversations'] }), 400);
    }, setStatus);
    return () => {
      clearTimeout(listTimer);
      disconnect();
    };
  }, [qc, setStatus, setTyping]);
}
