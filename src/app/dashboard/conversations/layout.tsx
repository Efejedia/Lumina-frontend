import { ConversationsShell } from '@/components/dashboard/conversations-shell';

export default function ConversationsLayout({ children }: { children: React.ReactNode }) {
  return <ConversationsShell>{children}</ConversationsShell>;
}
