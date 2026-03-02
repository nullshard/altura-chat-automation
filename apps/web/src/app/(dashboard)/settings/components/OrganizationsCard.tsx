'use client';

import React, { useState } from 'react';
import CardBg from './CardBg';
import { useOrganizations, useCreateOrganization } from '@/features/organizations';
import { Building2, Plus } from 'lucide-react';

export default function OrganizationsCard() {
  const { data: organizations, isLoading, isError, refetch } = useOrganizations();
  const createMutation = useCreateOrganization();
  const [newName, setNewName] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    try {
      await createMutation.mutateAsync(name);
      setNewName('');
      setShowForm(false);
    } catch {
      // Error shown below form
    }
  };

  return (
    <CardBg>
      <h2 className="text-xl font-space-grotesk font-bold mb-6 text-black">Organizations</h2>
      <p className="text-sm text-gray-500 mb-4">
        Manage your organizations. List and create organizations to verify the API integration.
      </p>

      {isLoading && <p className="text-sm text-gray-500 py-4">Loading organizations...</p>}
      {isError && (
        <p className="text-sm text-red-500 py-4">
          Failed to load organizations.
          <button type="button" onClick={() => refetch()} className="ml-2 underline">
            Retry
          </button>
        </p>
      )}
      {organizations && organizations.length === 0 && !isLoading && (
        <p className="text-sm text-gray-500 py-2">You are not in any organization yet.</p>
      )}
      {organizations && organizations.length > 0 && (
        <ul className="space-y-2 mb-6">
          {organizations.map((org) => (
            <li key={org.id} className="flex items-center gap-3 p-3 bg-[#F3F4F6] rounded-lg">
              <Building2 className="text-primary-600 shrink-0" size={20} />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-gray-900 truncate">{org.name}</p>
                <p className="text-xs text-gray-500 capitalize">{org.role}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!showForm ? (
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <Plus size={18} />
          Create organization
        </button>
      ) : (
        <form onSubmit={handleCreate} className="space-y-3 pt-2 border-t border-gray-200">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Organization name
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Acme Corp"
              className="w-full p-3 bg-[#F3F4F6] border border-gray-200 rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              autoFocus
            />
          </div>
          {createMutation.isError && (
            <p className="text-sm text-red-500">
              {(createMutation.error as Error)?.message ?? 'Failed to create'}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={createMutation.isPending || !newName.trim()}
              className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:pointer-events-none"
            >
              {createMutation.isPending ? 'Creating...' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setNewName('');
                createMutation.reset();
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </CardBg>
  );
}
