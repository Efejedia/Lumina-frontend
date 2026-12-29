import { USE_MOCK, WS_URL } from '@/lib/api/http';
import { mockDb } from '@/lib/api/mock-db';
import { useAuthStore } from '@/stores/auth-store';
import type { RealtimeEvent } from '@/types';

type EventHandler = (e: RealtimeEvent) => void;
type StatusHandler = (s: 'connecting' | 'live' | 'offline') => void;

/** Connects to the realtime feed and returns a disconnect function. */
export function connectRealtime(onEvent: EventHandler, onStatus: StatusHandler): () => void {
  return USE_MOCK ? connectMock(onEvent, onStatus) : connectWs(onEvent, onStatus);
}

function connectWs(onEvent: EventHandler, onStatus: StatusHandler) {
  let ws: WebSocket | null = null;
  let retry = 0;
  let closed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const open = () => {
    onStatus('connecting');
    const token = useAuthStore.getState().token;
    ws = new WebSocket(`${WS_URL}${token ? `?token=${encodeURIComponent(token)}` : ''}`);
    ws.onopen = () => {
      retry = 0;
      onStatus('live');
    };
    ws.onmessage = (e) => {
      try {
        onEvent(JSON.parse(e.data as string) as RealtimeEvent);
      } catch {
        /* ignore malformed frames */
      }
    };
    ws.onclose = () => {
      onStatus('offline');
      if (closed) return;
      retry += 1;
      timer = setTimeout(open, Math.min(1000 * 2 ** retry, 15000));
    };
  };

  open();
  return () => {
    closed = true;
    if (timer) clearTimeout(timer);
    ws?.close();
  };
}

const CUSTOMER_LINES = [
  'Any update on this?',
  'Thanks, can you also confirm the delivery window?',
  'I can send a photo if that helps.',
];

function connectMock(onEvent: EventHandler, onStatus: StatusHandler) {
  const timers: ReturnType<typeof setTimeout>[] = [];
  onStatus('connecting');
  timers.push(setTimeout(() => onStatus('live'), 700));

  const interval = setInterval(() => {
    const pool = mockDb.conversations.filter((c) => c.status === 'ai_handling');
    if (!pool.length) return;
    const c = pool[Math.floor(Math.random() * pool.length)];
    const line = CUSTOMER_LINES[Math.floor(Math.random() * CUSTOMER_LINES.length)];
    const inbound = mockDb.append(c.id, { role: 'customer', content: line });
    onEvent({ type: 'message.created', conversationId: c.id, message: inbound });
    onEvent({ type: 'typing', conversationId: c.id, typing: true });
    timers.push(
      setTimeout(() => {
        const reply = mockDb.append(c.id, {
          role: 'ai',
          content: "Thanks for your patience. I'm checking that now and will update you in a moment.",
        });
        onEvent({ type: 'typing', conversationId: c.id, typing: false });
        onEvent({ type: 'message.created', conversationId: c.id, message: reply });
      }, 2600),
    );
  }, 22_000);

  return () => {
    clearInterval(interval);
    timers.forEach(clearTimeout);
  };
}
