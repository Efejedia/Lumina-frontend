import Link from 'next/link';
import { Logo } from './navbar';

const cols = [
  {
    title: 'Product',
    links: [
      { href: '/#demo', label: 'Live demo' },
      { href: '/#capabilities', label: 'Capabilities' },
      { href: '/#trust', label: 'Trust & control' },
      { href: '/#pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/#how', label: 'How it works' },
      { href: '/#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/login', label: 'Log in' },
      { href: '/signup', label: 'Start free' },
      { href: '/dashboard', label: 'Dashboard demo' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            Customer support that resolves, with a human backstop for the moments that matter.
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-sm font-semibold">{c.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-ink-muted">© {new Date().getFullYear()} Lumina. All rights reserved.</p>
      </div>
    </footer>
  );
}
