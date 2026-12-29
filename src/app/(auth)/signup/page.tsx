import { AuthForm } from '@/components/auth-form';

export const metadata = { title: 'Start free · Lumina' };

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
