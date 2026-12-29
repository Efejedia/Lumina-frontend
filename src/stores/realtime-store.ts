import { create } from 'zustand';

export type RealtimeStatus = 'connecting' | 'live' | 'offline';

interface RealtimeState {
  status: RealtimeStatus;
  typing: Record<string, boolean>;
  setStatus: (s: RealtimeStatus) => void;
  setTyping: (conversationId: string, typing: boolean) => void;
}

export const useRealtimeStore = create<RealtimeState>((set) => ({
  status: 'connecting',
  typing: {},
  setStatus: (status) => set({ status }),
  setTyping: (id, typing) => set((s) => ({ typing: { ...s.typing, [id]: typing } })),
}));
