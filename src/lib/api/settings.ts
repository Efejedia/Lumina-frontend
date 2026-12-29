import { delay } from '@/lib/utils';
import type { Settings } from '@/types';
import { http, USE_MOCK } from './http';
import { mockDb } from './mock-db';

export const settingsApi = {
  async get(): Promise<Settings> {
    if (!USE_MOCK) return http('/settings');
    await delay(300);
    return structuredClone(mockDb.settings);
  },

  async update(patch: Partial<Settings>): Promise<Settings> {
    if (!USE_MOCK) return http('/settings', { method: 'PUT', json: patch });
    await delay(400);
    Object.assign(mockDb.settings, patch);
    return structuredClone(mockDb.settings);
  },
};
