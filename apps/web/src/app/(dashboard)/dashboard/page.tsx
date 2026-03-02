'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useMe } from '@/features/auth';

export default function DashboardPage() {
  const router = useRouter();
  const { data, isLoading, isError } = useMe();

  useEffect(() => {
    if (isError) {
      router.push('/login');
      return;
    }
    if (data?.user) {
      router.replace('/agent-list');
    }
  }, [data?.user, isError, router]);

  if (isLoading) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p>Loading...</p>
      </div>
    );
  }

  const user = data?.user;
  if (!user) return null;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Redirecting to agent list...</p>
    </div>
  );
}
