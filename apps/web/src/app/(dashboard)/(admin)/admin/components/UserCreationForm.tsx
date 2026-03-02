'use client';

import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ChevronDown } from 'lucide-react';
import type { MemberRole } from '@/lib/api/organization-members';
import { organizationMembersApi } from '@/lib/api/organization-members';
import { organizationMembersKeys } from '@/features/organization-members';

export interface UserFormData {
  // firstName: string;
  // lastName: string;
  email: string;
  role: string;
}

export type RoleOption = {
  id: string;
  label: string;
};

const MEMBER_ROLES: { value: MemberRole; label: string }[] = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'EDITOR', label: 'Editor' },
  { value: 'VIEWER', label: 'Viewer' },
];

export interface OrganizationOption {
  id: string;
  name: string;
}

export default function UserCreationForm({
  organizations = [],
  initialOrganizationId = null,
  onSuccess = () => {},
  onCancel = () => {},
}: {
  organizations?: OrganizationOption[];
  /** Pre-select this org (e.g. from URL param). Falls back to first org if not in list. */
  initialOrganizationId?: string | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrganizationId, setSelectedOrganizationId] = useState<string | null>(() => {
    if (initialOrganizationId && organizations.some((o) => o.id === initialOrganizationId)) {
      return initialOrganizationId;
    }
    return organizations[0]?.id ?? null;
  });

  useEffect(() => {
    if (organizations.length === 0) {
      setSelectedOrganizationId(null);
      return;
    }
    const currentStillValid =
      selectedOrganizationId && organizations.some((o) => o.id === selectedOrganizationId);
    if (currentStillValid) return;
    if (initialOrganizationId && organizations.some((o) => o.id === initialOrganizationId)) {
      setSelectedOrganizationId(initialOrganizationId);
    } else {
      setSelectedOrganizationId(organizations[0]?.id ?? null);
    }
  }, [organizations, initialOrganizationId, selectedOrganizationId]);

  const [formData, setFormData] = useState<UserFormData>({
    email: '',
    role: '',
  });
  const queryClient = useQueryClient();

  // Handle Input Changes
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedOrganizationId) {
      setError('Select an organization.');
      return;
    }
    const email = formData.email.trim();
    const role = formData.role as MemberRole;
    if (!email || !role) {
      setError('Email and role are required.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await organizationMembersApi.add(selectedOrganizationId, { email, role });
      queryClient.invalidateQueries({
        queryKey: organizationMembersKeys.list(selectedOrganizationId),
      });
      setFormData({ email: '', role: '' });
      onSuccess();
    } catch (err) {
      setError((err as Error)?.message ?? 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded-xl shadow-sm border border-gray-100 font-manrope">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Organization selection */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Organization</label>
            <div className="relative">
              <select
                value={selectedOrganizationId ?? ''}
                onChange={(e) => setSelectedOrganizationId(e.target.value || null)}
                className="w-full border border-green-400 rounded-lg px-2.5 py-1.5 outline-none appearance-none bg-transparent focus:ring-2 focus:ring-green-100 transition-all pr-10"
              >
                <option value="">Select organization</option>
                {organizations.map((org) => (
                  <option key={org.id} value={org.id}>
                    {org.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 w-5 h-5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Names Row - commented out: only email and role required for org member invite */}
        {/* <div className="grid grid-cols-2 gap-4 border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">First Name</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="..." />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Last Name</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="..." />
          </div>
        </div> */}

        {/* Email Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Role Selection Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Role</label>
            <div className="relative">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border border-green-400 rounded-lg px-2.5 py-1.5 outline-none appearance-none bg-transparent focus:ring-2 focus:ring-green-100 transition-all pr-10"
              >
                <option value="">Select a role</option>
                {MEMBER_ROLES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 w-5 h-5 pointer-events-none" />
            </div>

            <p className="text-[13px] text-gray-500 mt-2 leading-tight">
              Admin can manage members; Editor can run agents; Viewer has read-only access.
            </p>
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Action Footer */}
        <div className="flex justify-end items-center gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-10 py-2 border border-red-400 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !selectedOrganizationId}
            className="px-12 py-2 bg-primary text-btn-color rounded-lg font-semibold hover:bg-[#0eb942] transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Done'}
          </button>
        </div>
      </form>
    </div>
  );
}
