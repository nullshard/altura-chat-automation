'use client';

import React, { useState } from 'react';
import Table from '@/app/components/Table/Table';
import { useTranslation } from 'react-i18next';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const UsersTableExample = () => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Mock data
  const mockUsers: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'active',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      status: 'active',
      createdAt: '2024-01-14',
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'Editor',
      status: 'inactive',
      createdAt: '2024-01-13',
    },
  ];

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      cellClassName: 'font-medium text-gray-900',
    },
    {
      key: 'email',
      header: 'Email',
      sortable: true,
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      render: (user: User) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
          {user.role}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (user: User) => (
        <span
          className={`
          inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
          ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
        `}
        >
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (user: User) => (
        <div className="flex justify-end space-x-2">
          <button className="text-primary-600 hover:text-primary-900 text-sm font-medium">
            Edit
          </button>
          <button className="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
        </div>
      ),
    },
  ];

  const handleSort = (key: string | number | symbol, direction: 'asc' | 'desc') => {
    console.log(`Sort by  ${direction}`);
    // Implement sorting logic here
  };

  const handlePageChange = (page: number) => {
    setLoading(true);
    setCurrentPage(page);
    // Simulate API call
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div className="bg-surface rounded-lg shadow-sm w-full p-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Users</h2>
        <p className="text-gray-600">Manage your users and their permissions</p>
      </div>

      <Table<any>
        columns={columns}
        data={mockUsers}
        keyExtractor={(user) => user.id}
        loading={loading}
        onSort={handleSort}
        pagination={{
          currentPage,
          totalPages: 5,
          totalItems: 50,
          itemsPerPage: 10,
          onPageChange: handlePageChange,
        }}
        emptyState={
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No users</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating a new user.</p>
            <div className="mt-6">
              <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                Add User
              </button>
            </div>
          </div>
        }
      />
    </div>
  );
};

export default UsersTableExample;
