import { redirect } from 'next/navigation';

export default function RootPage() {
  // Simple redirect to login as per the CRM flow
  redirect('/login');
}