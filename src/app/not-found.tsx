import Link from 'next/link';
import { EmptyIllustration } from '@/components/marketing/illustrations';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <EmptyIllustration className="h-28 w-44" />
      <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-bottle-500">Error 404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">This page wandered off</h1>
      <p className="mt-3 max-w-md text-ink-soft">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/dashboard">Open dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
