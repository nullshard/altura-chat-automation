'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import { twMerge } from 'tailwind-merge';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  className?: string;
  cellClassName?: string;
  render?: (item: T, index: number) => React.ReactNode;
  sortable?: boolean;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  className?: string;
  tableClassName?: string;
  headerClassName?: string;
  rowClassName?: string;
  loading?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
  };
  emptyState?: React.ReactNode;
  onSort?: (key: keyof T | string, direction: 'asc' | 'desc') => void;
  sortConfig?: {
    key: string;
    direction: 'asc' | 'desc';
  };
  showShadow?: boolean;
  border?: boolean;
}

const Table = <T extends object>({
  columns,
  data,
  keyExtractor,
  className,
  tableClassName,
  headerClassName,
  rowClassName,
  loading = false,
  pagination,
  emptyState,
  onSort,
  sortConfig,
  showShadow = true,
  border = true,
}: TableProps<T>) => {
  const [sortState, setSortState] = React.useState(sortConfig);

  const handleSort = (key: keyof T | string) => {
    if (!onSort || !columns.find((col) => col.key === key)?.sortable) return;

    const newDirection = sortState?.key === key && sortState.direction === 'asc' ? 'desc' : 'asc';

    setSortState({ key: key as string, direction: newDirection });
    onSort(key, newDirection);
  };

  const renderDesktopRow = (item: T, index: number) => (
    <tr
      key={keyExtractor(item)}
      className={twMerge(
        'transition-colors hover:bg-gray-100',
        index % 2 === 0 ? 'bg-gray-50' : 'bg-surface', // Zebra striping logic
        rowClassName
      )}
    >
      {columns.map((column, colIndex) => (
        <td
          key={`${keyExtractor(item)}-${String(column.key)}`}
          className={twMerge(
            'px-6 py-4 text-sm text-gray-900 whitespace-nowrap',
            column.cellClassName
          )}
        >
          {column.render
            ? column.render(item, colIndex)
            : column.key in item
              ? (item[column.key as keyof T] as React.ReactNode)
              : null}
        </td>
      ))}
    </tr>
  );

  const renderSkeletonRows = () => {
    return Array.from({ length: 3 }).map((_, rowIndex) => (
      <tr key={`skeleton-${rowIndex}`} className="border-b border-gray-200">
        {columns.map((column, colIndex) => (
          <td key={`skeleton-${rowIndex}-${colIndex}`} className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          </td>
        ))}
      </tr>
    ));
  };

  const renderEmptyState = () => {
    if (emptyState) return emptyState;

    return (
      <tr>
        <td colSpan={columns.length} className="px-6 py-12 text-center">
          <div className="text-gray-500">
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
            <h3 className="mt-2 text-sm font-medium">No data found</h3>
            <p className="mt-1 text-sm">There are no records to display.</p>
          </div>
        </td>
      </tr>
    );
  };

  const getPaginationRange = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    const total = pagination!.totalPages;
    const current = pagination!.currentPage;

    range.push(1);

    if (total <= 1) return range;

    for (let i = current - delta; i <= current + delta; i++) {
      if (i > 1 && i < total) {
        range.push(i);
      }
    }

    range.push(total);

    let l;
    for (const i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }

    return rangeWithDots;
  };

  return (
    <div className={twMerge('min-w-full', className)}>
      {/* Table Container - Responsive with horizontal scroll on mobile */}
      <div
        className={twMerge(
          'overflow-x-auto rounded-lg min-w-full p-4',
          showShadow && 'shadow-sm',
          border && 'border border-gray-200'
        )}
      >
        <table
          className={twMerge('min-w-full divide-y divide-gray-200 rounded-sm', tableClassName)}
        >
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  scope="col"
                  className={twMerge(
                    'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase bg-surface border border-gray-300 tracking-wider whitespace-nowrap',
                    column.sortable && 'cursor-pointer select-none hover:bg-gray-100',
                    column.className,
                    headerClassName
                  )}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.header}</span>
                    {column.sortable && sortState?.key === column.key && (
                      <span>{sortState.direction === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-gray-200">
            {loading
              ? renderSkeletonRows()
              : data.length === 0
                ? renderEmptyState()
                : data.map(renderDesktopRow)}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing{' '}
                <span className="font-medium">
                  {(pagination.currentPage - 1) * pagination.itemsPerPage + 1}
                </span>{' '}
                to{' '}
                <span className="font-medium">
                  {Math.min(
                    pagination.currentPage * pagination.itemsPerPage,
                    pagination.totalItems
                  )}
                </span>{' '}
                of <span className="font-medium">{pagination.totalItems}</span> results
              </p>
            </div>
            <div>
              <nav
                className="isolate inline-flex -space-x-px rounded-md shadow-sm"
                aria-label="Pagination"
              >
                {/* Previous Button */}
                <button
                  onClick={() =>
                    pagination.currentPage > 1 &&
                    pagination.onPageChange(pagination.currentPage - 1)
                  }
                  disabled={pagination.currentPage === 1}
                  className={twMerge(
                    'relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0',
                    pagination.currentPage === 1 && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* Page Numbers */}
                {getPaginationRange().map((page, index) => (
                  <React.Fragment key={index}>
                    {page === '...' ? (
                      <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 ring-1 ring-inset ring-gray-300 focus:outline-offset-0">
                        ...
                      </span>
                    ) : (
                      <button
                        onClick={() => pagination.onPageChange(page as number)}
                        className={twMerge(
                          'relative inline-flex items-center px-4 py-2 text-sm font-semibold',
                          page === pagination.currentPage
                            ? 'z-10 bg-primary-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600'
                            : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
                        )}
                      >
                        {page}
                      </button>
                    )}
                  </React.Fragment>
                ))}

                {/* Next Button */}
                <button
                  onClick={() =>
                    pagination.currentPage < pagination.totalPages &&
                    pagination.onPageChange(pagination.currentPage + 1)
                  }
                  disabled={pagination.currentPage === pagination.totalPages}
                  className={twMerge(
                    'relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0',
                    pagination.currentPage === pagination.totalPages &&
                      'opacity-50 cursor-not-allowed'
                  )}
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>

          {/* Mobile Pagination */}
          <div className="flex items-center justify-between w-full sm:hidden">
            <button
              onClick={() =>
                pagination.currentPage > 1 && pagination.onPageChange(pagination.currentPage - 1)
              }
              disabled={pagination.currentPage === 1}
              className={twMerge(
                'relative inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-900 bg-surface ring-1 ring-inset ring-gray-300 hover:bg-gray-50 rounded-md',
                pagination.currentPage === 1 && 'opacity-50 cursor-not-allowed'
              )}
            >
              Previous
            </button>

            <span className="text-sm text-gray-700">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>

            <button
              onClick={() =>
                pagination.currentPage < pagination.totalPages &&
                pagination.onPageChange(pagination.currentPage + 1)
              }
              disabled={pagination.currentPage === pagination.totalPages}
              className={twMerge(
                'relative inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-900 bg-surface ring-1 ring-inset ring-gray-300 hover:bg-gray-50 rounded-md',
                pagination.currentPage === pagination.totalPages && 'opacity-50 cursor-not-allowed'
              )}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;
