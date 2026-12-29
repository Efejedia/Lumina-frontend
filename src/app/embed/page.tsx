import { Widget } from '@/features/widget';
import { TransparentBody } from './transparent-body';

export const metadata = { title: 'Lumina support widget' };

export default function EmbedPage() {
  return (
    <>
      <TransparentBody />
      <Widget embedded />
    </>
  );
}
