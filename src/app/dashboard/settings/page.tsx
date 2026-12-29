'use client';

import { useEffect, useState } from 'react';
import { m as motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Skeleton } from '@/components/ui/input';
import { useSettings, useUpdateSettings } from '@/hooks/use-conversations';
import { cn } from '@/lib/utils';
import type { Autonomy, Settings } from '@/types';

const tabs = ['General', 'Integrations', 'Widget'] as const;
type Tab = (typeof tabs)[number];

const autonomyOptions: { id: Autonomy; title: string; body: string }[] = [
  { id: 'suggest', title: 'Suggest only', body: 'Lumina drafts actions and waits for a person to approve each one.' },
  { id: 'low_risk', title: 'Low-risk actions', body: 'Lookups, address changes and small refunds happen automatically.' },
  { id: 'full', title: 'Fully autonomous', body: 'Lumina acts on its own within your limits and escalates the rest.' },
];

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-bottle' : 'bg-cream-300')}
    >
      <span className={cn('absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-5')} />
    </button>
  );
}

function CopyBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative rounded-2xl bg-bottle-900 p-4 pr-24 font-mono text-[13px] leading-relaxed text-bottle-100">
      <pre className="overflow-x-auto whitespace-pre-wrap break-all">{code}</pre>
      <button
        onClick={() => {
          void navigator.clipboard?.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
        className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs text-cream-50 hover:bg-white/20"
      >
        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { data, isLoading } = useSettings();
  const update = useUpdateSettings();
  const [tab, setTab] = useState<Tab>('General');
  const [form, setForm] = useState<Settings | null>(null);
  const [saved, setSaved] = useState(false);

  // Seed the form once. Re-syncing on every server update would wipe unsaved edits
  // (e.g. toggling an integration while a greeting change is still unsaved).
  useEffect(() => {
    if (data) setForm((current) => current ?? data);
  }, [data]);

  const patch = (p: Partial<Settings>) => setForm((f) => (f ? { ...f, ...p } : f));
  const save = () => {
    if (!form) return;
    update.mutate(form, {
      onSuccess: () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      },
    });
  };
  const toggleIntegration = (id: string) => {
    if (!form) return;
    const integrations = form.integrations.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i));
    setForm({ ...form, integrations });
    update.mutate({ integrations });
  };

  const origin = typeof window === 'undefined' ? 'https://your-lumina-host' : window.location.origin;
  const snippet = `<script src="${origin}/embed.js" data-key="pk_live_your_key" defer></script>`;

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-8 lg:px-8">
      <div>
        <h2 className="text-3xl">Settings</h2>
        <p className="mt-1 text-sm text-ink-soft">Decide what Lumina can do, what it can reach, and how it looks.</p>
      </div>

      <div className="flex gap-1 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn('relative px-4 py-2.5 text-sm font-medium transition-colors', tab === t ? 'text-bottle-800' : 'text-ink-muted hover:text-ink')}
          >
            {t}
            {tab === t && <motion.span layoutId="settings-tab" className="absolute inset-x-3 -bottom-px h-0.5 rounded bg-bottle" />}
          </button>
        ))}
      </div>

      {isLoading || !form ? (
        <Skeleton className="h-72 w-full" />
      ) : (
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
          {tab === 'General' && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Workspace</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium">Business name</span>
                    <Input value={form.workspaceName} onChange={(e) => patch({ workspaceName: e.target.value })} />
                  </label>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How much can Lumina do alone?</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-3">
                  {autonomyOptions.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => patch({ autonomy: o.id })}
                      className={cn(
                        'rounded-2xl border p-4 text-left transition-all',
                        form.autonomy === o.id ? 'border-bottle bg-bottle-50 shadow-soft' : 'border-line bg-white hover:border-bottle-200',
                      )}
                    >
                      <p className="text-sm font-semibold">{o.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{o.body}</p>
                    </button>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Guardrails</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <label className="flex items-center justify-between gap-6 text-sm">
                    <span>
                      <span className="block font-medium">Refund limit</span>
                      <span className="text-ink-soft">Anything above this goes to a person.</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-ink-muted">$</span>
                      <Input type="number" min={0} className="w-28" value={form.refundLimit} onChange={(e) => patch({ refundLimit: Number(e.target.value) })} />
                    </span>
                  </label>
                  <div className="flex items-center justify-between gap-6 text-sm">
                    <span>
                      <span className="block font-medium">Escalate on frustration</span>
                      <span className="text-ink-soft">Hand off when a customer sounds upset.</span>
                    </span>
                    <Toggle label="Escalate on frustration" checked={form.escalateOnNegative} onChange={(v) => patch({ escalateOnNegative: v })} />
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {tab === 'Integrations' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {form.integrations.map((i) => (
                <Card key={i.id} className="flex flex-col p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">{i.name}</h3>
                    {i.connected && <Badge tone="green">Connected</Badge>}
                  </div>
                  <p className="mt-2 flex-1 text-sm text-ink-soft">{i.description}</p>
                  <Button variant={i.connected ? 'secondary' : 'primary'} size="sm" className="mt-5 self-start" onClick={() => toggleIntegration(i.id)}>
                    {i.connected ? 'Disconnect' : 'Connect'}
                  </Button>
                </Card>
              ))}
            </div>
          )}

          {tab === 'Widget' && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Install on your site</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-ink-soft">Paste this before the closing &lt;/body&gt; tag. The widget loads in a lightweight frame and never touches your page styles.</p>
                  <CopyBlock code={snippet} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Appearance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium">Greeting</span>
                    <Input value={form.greeting} onChange={(e) => patch({ greeting: e.target.value })} />
                  </label>
                  <div className="text-sm">
                    <span className="mb-1.5 block font-medium">Position</span>
                    <div className="flex gap-2">
                      {(['right', 'left'] as const).map((p) => (
                        <button
                          key={p}
                          onClick={() => patch({ widgetPosition: p })}
                          className={cn('rounded-full border px-4 py-1.5 text-sm capitalize', form.widgetPosition === p ? 'border-bottle bg-bottle-50 text-bottle-800' : 'border-line bg-white text-ink-soft')}
                        >
                          Bottom {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {tab !== 'Integrations' && (
            <div className="flex items-center justify-end gap-3">
              {saved && <span className="text-sm text-bottle-500">Saved</span>}
              <Button onClick={save} disabled={update.isPending}>
                {update.isPending ? 'Saving…' : 'Save changes'}
              </Button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
