import '@testing-library/jest-dom';

// Mock Next.js cookies
jest.mock('next/headers', () => ({
  cookies: () => ({
    set: jest.fn(),
    get: jest.fn(),
    delete: jest.fn(),
  }),
}));

// Mock DB (Drizzle) - @/lib/prisma re-exports db from @repo/drizzle
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    insert: jest.fn().mockReturnValue({
      values: jest.fn().mockReturnValue({ returning: jest.fn().mockResolvedValue([{}]) }),
    }),
    select: jest.fn().mockReturnValue({
      from: jest.fn().mockReturnValue({ where: jest.fn().mockResolvedValue([]) }),
    }),
    update: jest.fn().mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockReturnValue({ returning: jest.fn().mockResolvedValue([{}]) }),
      }),
    }),
    delete: jest.fn().mockReturnValue({ where: jest.fn().mockResolvedValue(undefined) }),
    query: {
      user: { findFirst: jest.fn(), findMany: jest.fn() },
      session: { findFirst: jest.fn(), findMany: jest.fn() },
      organization: { findFirst: jest.fn(), findMany: jest.fn() },
      organizationMember: { findFirst: jest.fn(), findMany: jest.fn() },
    },
    transaction: jest.fn((callback) =>
      callback({
        select: jest.fn().mockReturnValue({
          from: jest.fn().mockReturnValue({ where: jest.fn().mockResolvedValue([]) }),
        }),
        update: jest.fn().mockReturnValue({
          set: jest.fn().mockReturnValue({ where: jest.fn().mockResolvedValue(undefined) }),
        }),
        insert: jest.fn().mockReturnValue({
          values: jest.fn().mockReturnValue({ returning: jest.fn().mockResolvedValue([{}]) }),
        }),
      })
    ),
  },
}));
