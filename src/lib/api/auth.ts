import { delay } from '@/lib/utils';
import type { AuthResult } from '@/types';
import { http, USE_MOCK } from './http';

export const authApi = {
  async login(email: string, password: string): Promise<AuthResult> {
    if (!USE_MOCK) return http('/auth/login', { method: 'POST', json: { email, password } });
    await delay(700);
    return { token: 'mock-token', user: { id: 'u_1', name: email.split('@')[0], email } };
  },

  async signup(name: string, email: string, password: string): Promise<AuthResult> {
    if (!USE_MOCK) return http('/auth/signup', { method: 'POST', json: { name, email, password } });
    await delay(900);
    return { token: 'mock-token', user: { id: 'u_1', name, email } };
  },
};
