import './../../src/env-loader';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from './../../src/app.module';

// CJS/ESM interop under Jest: use require so default export works
// eslint-disable-next-line @typescript-eslint/no-require-imports
const request = require('supertest');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const cookieParser = require('cookie-parser');

describe('AuthController (e2e)', () => {
  let app: INestApplication;

  const password = 'SecurePassword123!';
  let email: string;

  beforeEach(async () => {
    email = `e2e-${Date.now()}-${Math.random().toString(36).slice(2)}@test.com`;

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe());
    app.setGlobalPrefix('api/v1');

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/auth/signup (POST) - should create user', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/signup')
      .send({ email, password, fullName: 'E2E User' })
      .expect(201);

    expect(response.body).toHaveProperty('user');
    expect(response.body.user).toHaveProperty('id');
    expect(response.body.user.email).toEqual(email);
    expect(response.body).toHaveProperty('message');
    // Signup does not set cookies; user must login to get session
  });

  it('/auth/login (POST) - should set cookies', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/signup')
      .send({ email, password, fullName: 'E2E User' })
      .expect(201);

    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email, password })
      .expect(201);

    const cookies = response.get('Set-Cookie');
    expect(cookies).toBeDefined();
    expect(cookies.some((c: string) => c.startsWith('access_token='))).toBe(true);
    expect(cookies.some((c: string) => c.startsWith('refresh_token='))).toBe(true);
    expect(response.body).toHaveProperty('user');
    expect(response.body.user).toHaveProperty('id');
  });

  it('/auth/me (GET) - should work with access cookie', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/signup')
      .send({ email, password, fullName: 'E2E User' })
      .expect(201);

    const loginRes = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email, password })
      .expect(201);

    const cookies = loginRes.get('Set-Cookie');
    const accCookie = cookies?.find((c: string) => c.startsWith('access_token='));

    await request(app.getHttpServer())
      .get('/api/v1/auth/me')
      .set('Cookie', accCookie ? [accCookie] : [])
      .expect(200)
      .expect((res) => {
        expect(res.body.user).toBeDefined();
        expect(res.body.user.email).toEqual(email);
      });
  });

  it('/auth/refresh (POST) - should return new access token in cookie', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/signup')
      .send({ email, password, fullName: 'E2E User' })
      .expect(201);

    const loginRes = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email, password })
      .expect(201);

    const cookies = loginRes.get('Set-Cookie');
    const refCookie = cookies?.find((c: string) => c.startsWith('refresh_token='));

    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/refresh')
      .set('Cookie', refCookie ? [refCookie] : [])
      .expect(201);

    expect(response.body).toHaveProperty('accessToken');
    expect(response.body).toHaveProperty('refreshToken');
    const newCookies = response.get('Set-Cookie');
    expect(newCookies).toBeDefined();
    expect(newCookies?.some((c: string) => c.startsWith('access_token='))).toBe(true);
    expect(newCookies?.some((c: string) => c.startsWith('refresh_token='))).toBe(true);
  });

  it('/auth/logout (POST) - should clear cookies', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/auth/signup')
      .send({ email, password, fullName: 'E2E User' })
      .expect(201);

    const loginRes = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email, password })
      .expect(201);

    const cookies = loginRes.get('Set-Cookie');
    const refCookie = cookies?.find((c: string) => c.startsWith('refresh_token='));

    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/logout')
      .set('Cookie', refCookie ? [refCookie] : [])
      .expect(201);

    expect(response.body.success).toBe(true);
    const clearCookies = response.get('Set-Cookie');
    expect(clearCookies).toBeDefined();
    const accClear = clearCookies?.find((c: string) => c.startsWith('access_token='));
    const refClear = clearCookies?.find((c: string) => c.startsWith('refresh_token='));
    expect(accClear).toMatch(/access_token=;/);
    expect(refClear).toMatch(/refresh_token=;/);
  });
});
