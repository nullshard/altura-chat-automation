'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Table from '@/app/components/Table/Table';
import { Plus, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/app/components/Buttons';
import Modal from '@/app/components/Modal/Modal';
import UserCreationForm from '../components/UserCreationForm';
import { useOrganizations } from '@/features/organizations';
import {
  useOrganizationMembers,
  useUpdateMemberRole,
  useRemoveMember,
} from '@/features/organization-members';
import type { OrganizationMember } from '@/lib/api/organization-members';
import type { MemberRole } from '@/lib/api/organization-members';

interface UserRow extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const MEMBER_ROLES: { value: MemberRole; label: string }[] = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'EDITOR', label: 'Editor' },
  { value: 'VIEWER', label: 'Viewer' },
];

export function UsersTab() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');

  const { data: organizations } = useOrganizations();
  const orgIdFromUrl = searchParams.get('org');
  const organizationId =
    (orgIdFromUrl && organizations?.some((o) => o.id === orgIdFromUrl)
      ? orgIdFromUrl
      : organizations?.[0]?.id) ?? null;
  const { data: membersData, isLoading, isError, refetch } = useOrganizationMembers(organizationId);
  const updateRole = useUpdateMemberRole(organizationId);
  const removeMember = useRemoveMember(organizationId);

  const members = membersData?.members ?? [];
  const filteredMembers = useMemo(() => {
    if (!search.trim()) return members;
    const q = search.toLowerCase();
    return members.filter(
      (m) =>
        m.email?.toLowerCase().includes(q) ||
        m.fullName?.toLowerCase().includes(q) ||
        m.role?.toLowerCase().includes(q)
    );
  }, [members, search]);

  const handleRoleChange = (userId: string, newRole: MemberRole) => {
    updateRole.mutate({ userId, role: newRole });
  };

  const handleRemove = (userId: string, email: string) => {
    if (window.confirm(`Remove ${email} from this organization?`)) {
      removeMember.mutate(userId);
    }
  };

  const columns = [
    { key: 'name', header: t('users.name') },
    { key: 'email', header: 'Email' },
    {
      key: 'role',
      header: t('users.role'),
      render: (u: UserRow) => {
        const member = members.find((m) => m.userId === u.id);
        if (!member || !organizationId) return <span>{u.role}</span>;
        return (
          <select
            value={member.role}
            onChange={(e) => handleRoleChange(member.userId, e.target.value as MemberRole)}
            className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs border-0 cursor-pointer"
          >
            {MEMBER_ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        );
      },
    },
    { key: 'company', header: t('users.company') },
    {
      key: 'status',
      header: t('users.status'),
      render: (u: UserRow) => (
        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs">
          {u.status === 'active' ? t('common.active') : 'Inactive'}
        </span>
      ),
    },
    { key: 'lastLogin', header: t('users.lastLogin') },
    {
      key: 'actions',
      header: t('common.actions'),
      render: (u: UserRow) => {
        const member = members.find((m) => m.userId === u.id);
        if (!member || !organizationId) return null;
        return (
          <div className="flex items-center gap-1 justify-center">
            <button
              type="button"
              onClick={() => handleRemove(member.userId, member.email)}
              className="text-red-600 hover:text-red-700 text-xs font-medium"
            >
              Remove
            </button>
          </div>
        );
      },
    },
  ];

  const tableData: UserRow[] = filteredMembers.map((m: OrganizationMember) => ({
    id: m.userId,
    name: m.fullName ?? m.email ?? '—',
    email: m.email ?? '—',
    role: m.role,
    company: '—',
    status: m.isActive ? 'active' : 'inactive',
    lastLogin: m.lastActiveAt ? new Date(m.lastActiveAt).toLocaleDateString() : '—',
  }));

  const totalItems = tableData.length;
  const itemsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const paginatedData = tableData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="rounded-xl">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">{t('tabs.users')}</h2>
          <p className="text-sm text-gray-500">{t('users.desc')}</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-800 !rounded-xl text-green-400 !font-manrope flex gap-2"
          disabled={!organizationId}
        >
          <Plus size={16} /> {t('actions.createUser')}
        </Button>
      </div>

      {!organizationId && (
        <p className="text-sm text-amber-600 mb-4">
          Create or join an organization first to manage members (e.g. from Companies tab).
        </p>
      )}

      {organizationId && isError && (
        <p className="text-sm text-red-500 mb-4">
          Failed to load members.{' '}
          <button type="button" onClick={() => refetch()} className="underline">
            Retry
          </button>
        </p>
      )}

      <div className="mb-4 flex items-center">
        <Search className="absolute ml-3 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search users by name, email or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 pr-4 py-2 rounded-md bg-gray-200/60 w-full focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <Table<UserRow>
        columns={columns}
        data={paginatedData}
        keyExtractor={(u) => u.id}
        loading={isLoading}
        pagination={
          totalPages > 1
            ? {
                currentPage: page,
                totalPages,
                totalItems,
                itemsPerPage,
                onPageChange: setPage,
              }
            : undefined
        }
        emptyState={
          !isLoading && tableData.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">
              {organizationId
                ? 'No members yet. Add a user by email and role.'
                : 'Select an organization to see members.'}
            </p>
          ) : undefined
        }
      />

      <Modal
        header={
          <div className="p-2 py-3">
            <h2 className="text-lg font-space-grotesk font-semibold">
              {t('actions.createNewUser')}
            </h2>
          </div>
        }
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <UserCreationForm
          organizations={organizations ?? []}
          initialOrganizationId={organizationId}
          onSuccess={() => setIsModalOpen(false)}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
