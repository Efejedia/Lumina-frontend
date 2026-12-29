import { EmptyState } from '@/components/dashboard/empty-state';

export default function ConversationsIndex() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <EmptyState title="Pick a conversation" description="Select one on the left to read the thread, see what Lumina did, and step in if needed." />
    </div>
  );
}
