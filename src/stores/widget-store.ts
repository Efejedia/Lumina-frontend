import { create } from 'zustand';
import { uid } from '@/lib/utils';
import type { Message } from '@/types';

export type WidgetMode = 'text' | 'voice'; // "voice" is reserved for the upcoming voice channel

interface WidgetState {
  open: boolean;
  mode: WidgetMode;
  sessionId: string;
  messages: Message[];
  typing: boolean;
  escalated: boolean;
  unread: number;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  push: (m: Omit<Message, 'id' | 'createdAt'>) => void;
  setTyping: (t: boolean) => void;
  setEscalated: (e: boolean) => void;
}

const greeting = (text: string): Message => ({
  id: uid(),
  role: 'ai',
  content: text,
  createdAt: new Date().toISOString(),
});

export const useWidgetStore = create<WidgetState>((set) => ({
  open: false,
  mode: 'text',
  sessionId: uid(),
  messages: [greeting("Hi, I'm Lumina. Ask me about an order, a return or your account, and I can sort it out for you.")],
  typing: false,
  escalated: false,
  unread: 1,
  setOpen: (open) => set((s) => ({ open, unread: open ? 0 : s.unread })),
  toggle: () => set((s) => ({ open: !s.open, unread: s.open ? s.unread : 0 })),
  push: (m) =>
    set((s) => ({
      messages: [...s.messages, { ...m, id: uid(), createdAt: new Date().toISOString() }],
      unread: s.open || m.role === 'customer' ? s.unread : s.unread + 1,
    })),
  setTyping: (typing) => set({ typing }),
  setEscalated: (escalated) => set({ escalated }),
}));
