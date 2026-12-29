'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api/analytics';
import { conversationsApi } from '@/lib/api/conversations';
import { settingsApi } from '@/lib/api/settings';
import type { ConversationFilter, Settings } from '@/types';

export const useConversations = (filter: ConversationFilter = {}) =>
  useQuery({
    queryKey: ['conversations', filter],
    queryFn: () => conversationsApi.list(filter),
    placeholderData: (prev) => prev,
  });

export const useConversation = (id: string) =>
  useQuery({ queryKey: ['conversation', id], queryFn: () => conversationsApi.get(id) });

function useInvalidateConversation(id: string) {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ['conversation', id] });
    qc.invalidateQueries({ queryKey: ['conversations'] });
  };
}

export function useTakeOver(id: string) {
  const done = useInvalidateConversation(id);
  return useMutation({ mutationFn: () => conversationsApi.takeOver(id), onSuccess: done });
}

export function useReply(id: string) {
  const done = useInvalidateConversation(id);
  return useMutation({ mutationFn: (content: string) => conversationsApi.reply(id, content), onSuccess: done });
}

export function useDecision(id: string) {
  const done = useInvalidateConversation(id);
  return useMutation({
    mutationFn: (decision: 'approve' | 'decline') => conversationsApi.decide(id, decision),
    onSuccess: done,
  });
}

export function useResolve(id: string) {
  const done = useInvalidateConversation(id);
  return useMutation({ mutationFn: () => conversationsApi.resolve(id), onSuccess: done });
}

// Polled lightly instead of refetching on every realtime event.
export const useOverview = () =>
  useQuery({ queryKey: ['analytics', 'overview'], queryFn: analyticsApi.overview, refetchInterval: 30_000 });
export const usePerformance = () =>
  useQuery({ queryKey: ['analytics', 'performance'], queryFn: analyticsApi.performance });

export const useSettings = () => useQuery({ queryKey: ['settings'], queryFn: settingsApi.get });

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<Settings>) => settingsApi.update(patch),
    onSuccess: (data) => qc.setQueryData(['settings'], data),
  });
}
