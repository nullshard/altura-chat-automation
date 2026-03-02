'use client';

import { useRouter } from 'next/navigation';
import { useMe, useLogout } from '@/features/auth';
import { LogOut } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { data, isLoading, isError } = useMe();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      router.replace('/login');
    } catch {
      router.replace('/login');
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <p>Loading...</p>
      </div>
    );
  }

  if (isError || !data?.user) {
    router.replace('/login');
    return null;
  }

  const user = data.user;

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-2 font-space-grotesk">Profile</h1>
      <p className="text-gray-500 mb-8">Your account information.</p>

      <div className="bg-white border border-black/10 rounded-lg p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-500 mb-1">Full name</label>
          <p className="text-gray-900">{user.name || '—'}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
          <p className="text-gray-900">{user.email}</p>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 disabled:opacity-50 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          {logoutMutation.isPending ? 'Signing out...' : 'Log out'}
        </button>
      </div>
    </div>
  );
}
