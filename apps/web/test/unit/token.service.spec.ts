import { signAccessToken, verifyAccessToken } from '@/server/auth/token.service';
import jwt from 'jsonwebtoken';

jest.mock('jsonwebtoken');

describe('Token Service', () => {
  const payload = { sub: 'user-1', activeTenantId: 'tenant-1', role: 'ADMIN' };

  beforeEach(() => {
    process.env.JWT_ACCESS_SECRET = 'test-secret';
  });

  it('should sign access token', () => {
    (jwt.sign as jest.Mock).mockReturnValue('signed_token');
    const token = signAccessToken(payload);
    expect(token).toBe('signed_token');
    expect(jwt.sign).toHaveBeenCalledWith(payload, 'test-secret', expect.any(Object));
  });

  it('should verify access token', () => {
    (jwt.verify as jest.Mock).mockReturnValue(payload);
    const result = verifyAccessToken('valid_token');
    expect(result).toEqual(payload);
  });

  it('should return null on verification failure', () => {
    (jwt.verify as jest.Mock).mockImplementation(() => {
      throw new Error('Invalid');
    });
    const result = verifyAccessToken('invalid_token');
    expect(result).toBeNull();
  });
});
