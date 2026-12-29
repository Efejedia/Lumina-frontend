'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { m as motion } from 'framer-motion';
import { BarChart3, LayoutGrid, MessageSquare, Settings } from 'lucide-react';
import { Logo } from '@/components/marketing/navbar';
import { useRealtime } from '@/hooks/use-realtime';
import { USE_MOCK } from '@/lib/api/http';
import { cn, initials } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth-store';
import { useRealtimeStore } from '@/stores/realtime-store';

const nav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutGrid, exact: true },
  { href: '/dashboard/conversations', label: 'Conversations', icon: MessageSquare },
  { href: '/dashboard/performance', label: 'AI performance', icon: BarChart3 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

function LiveDot() {
  const status = useRealtimeStore((s) => s.status);
  const label = status === 'live' ? 'Live' : status === 'connecting' ? 'Connecting' : 'Offline';
  return (
    <span className="inline-flex items-center gap-2 text-xs text-ink-soft">
      <span className="relative flex h-2 w-2">
        {status === 'live' && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-bottle-400" />}
        <span className={cn('relative h-2 w-2 rounded-full', status === 'live' ? 'bg-bottle-400' : status === 'connecting' ? 'bg-amber-500' : 'bg-clay-500')} />
      </span>
      {label}
    </span>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  useRealtime();
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);
  // The auth store hydrates from localStorage on the client only, so read it after mount
  // to keep server and client markup identical (avoids a hydration warning).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));
  const current = nav.find((n) => isActive(n.href, n.exact));
  const name = (mounted && user?.name) || 'Demo user';

  return (
    <div className="min-h-screen lg:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-cream-50 px-4 py-6 lg:flex">
        <Logo className="px-2" />
        <nav className="mt-10 space-y-1">
          {nav.map((n) => {
            const active = isActive(n.href, n.exact);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  active ? 'text-bottle-800' : 'text-ink-soft hover:bg-cream-200/70 hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl bg-bottle-50"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <n.icon className="relative h-4 w-4" />
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-line bg-white p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bottle-100 text-xs font-semibold text-bottle-700">
              {initials(name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium capitalize">{name}</p>
              <p className="truncate text-xs text-ink-muted">Meridian Goods</p>
            </div>
          </div>
          <button
            onClick={() => {
              clear();
              router.push('/login');
            }}
            className="mt-3 w-full rounded-lg py-1.5 text-xs text-ink-muted transition-colors hover:bg-cream-200 hover:text-ink"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between px-5 lg:px-8">
            <div className="flex items-center gap-3">
              <Logo className="lg:hidden" />
              <p className="hidden font-display text-xl lg:block">{current?.label ?? 'Dashboard'}</p>
            </div>
            <div className="flex items-center gap-3">
              {USE_MOCK && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">Demo data</span>}
              <LiveDot />
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-4 pb-2 lg:hidden">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  'whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm',
                  isActive(n.href, n.exact) ? 'bg-bottle text-cream-50' : 'text-ink-soft',
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
