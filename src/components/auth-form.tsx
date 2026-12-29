'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { m as motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Logo } from '@/components/marketing/navbar';
import { ActIllustration } from '@/components/marketing/illustrations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authApi } from '@/lib/api/auth';
import { useAuthStore } from '@/stores/auth-store';

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const signup = mode === 'signup';

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (password.length < 8) return setError('Use at least 8 characters for your password.');
    if (signup && !name.trim()) return setError('Tell us your name.');
    setBusy(true);
    try {
      const res = signup ? await authApi.signup(name.trim(), email, password) : await authApi.login(email, password);
      setSession(res.token, res.user);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  return (
    <main id="main" className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12"
        >
          <h1 className="text-4xl">{signup ? 'Create your workspace' : 'Welcome back'}</h1>
          <p className="mt-2 text-ink-soft">{signup ? 'Free for 14 days. No card needed.' : 'Log in to see what Lumina has been up to.'}</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
            {signup && (
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Your name</span>
                <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ada Lovelace" />
              </label>
            )}
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Work email</span>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@company.com" />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Password</span>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" />
            </label>
            {error && (
              <p role="alert" className="rounded-xl bg-clay-50 px-4 py-2.5 text-sm text-clay-700">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {signup ? 'Create account' : 'Log in'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-soft">
            {signup ? 'Already have an account? ' : 'New to Lumina? '}
            <Link href={signup ? '/login' : '/signup'} className="font-medium text-bottle-500 hover:underline">
              {signup ? 'Log in' : 'Start free'}
            </Link>
          </p>
        </motion.div>
      </div>

      <div className="relative hidden items-center justify-center overflow-hidden bg-bottle p-12 lg:flex">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-bottle-500/40 blur-3xl" />
        <div className="relative max-w-md text-cream-50">
          <ActIllustration className="w-full rounded-3xl shadow-lift" />
          <p className="mt-10 font-display text-3xl leading-snug">Let the routine fixes happen on their own.</p>
          <p className="mt-3 text-bottle-100">Every action Lumina takes is logged, explained and reversible, so you stay in control.</p>
        </div>
      </div>
    </main>
  );
}
