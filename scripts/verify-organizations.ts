const BASE_URL = 'http://localhost:3001/api';

async function request(path: string, method: string, token?: string, body?: unknown) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Cookie'] = `access_token=${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  // Extract token from Set-Cookie if present
  let newAccessToken = null;
  const setCookie = res.headers.get('set-cookie');
  console.log('Headers:', Object.fromEntries(res.headers.entries())); // Debug
  if (setCookie) {
    const match = setCookie.match(/access_token=([^;]+)/);
    if (match) {
      newAccessToken = match[1];
    }
  }

  return { status: res.status, data, accessToken: newAccessToken };
}

async function run() {
  const timestamp = Date.now();
  const adminEmail = `admin_${timestamp}@example.com`;
  const viewerEmail = `viewer_${timestamp}@example.com`;
  const password = 'password123';

  console.log('--- REGISTER USERS ---');
  // Register Admin
  let res = await request('/auth/register', 'POST', undefined, {
    email: adminEmail,
    password,
    name: 'Admin User',
  });
  console.log('Register Admin:', res.status, res.data.user?.email);
  const adminToken = res.accessToken; // Get from cookie

  // Register Viewer
  res = await request('/auth/register', 'POST', undefined, {
    email: viewerEmail,
    password,
    name: 'Viewer User',
  });
  console.log('Register Viewer:', res.status, res.data.user?.email);
  // const viewerToken = res.accessToken;

  if (!adminToken) {
    console.error('Failed to get admin token');
    return;
  }

  console.log('\n--- LOGIN ADMIN (Check initial orgs) ---');
  res = await request('/organizations', 'GET', adminToken);
  console.log('Admin Orgs (should be empty):', res.data);

  console.log('\n--- CREATE ORGANIZATION ---');
  res = await request('/organizations', 'POST', adminToken, {
    name: 'My SaaS Org',
  });
  console.log('Create Org:', res.status, res.data);
  const orgId = res.data.organization?.id;

  if (!orgId) {
    console.error('Failed to create org');
    return;
  }

  console.log('\n--- VERIFY ADMIN MEMBERSHIP ---');
  res = await request('/organizations', 'GET', adminToken);
  console.log('Admin Orgs:', res.data.organizations?.length);
  const adminRole = res.data.organizations?.[0]?.role;
  console.log('Admin Role:', adminRole);

  console.log('\n--- ADD VIEWER TO ORG ---');
  res = await request(`/organizations/${orgId}/members`, 'POST', adminToken, {
    email: viewerEmail,
    role: 'VIEWER',
  });
  console.log('Add Member:', res.status, res.data);
  const viewerUserId = res.data.member?.userId;

  console.log('\n--- UPDATE VIEWER ROLE TO EDITOR ---');
  res = await request(`/organizations/${orgId}/members/${viewerUserId}`, 'PATCH', adminToken, {
    role: 'EDITOR',
  });
  console.log('Update Role:', res.status, res.data);

  // Login as Viewer to check their view
  console.log('\n--- LOGIN AS VIEWER ---');
  res = await request('/auth/login', 'POST', undefined, {
    email: viewerEmail,
    password,
  });
  const viewerToken = res.accessToken;
  console.log('Viewer Login:', res.status);

  res = await request('/organizations', 'GET', viewerToken || undefined);
  console.log('Viewer Orgs:', res.data.organizations);
  const viewerRole = res.data.organizations?.[0]?.role;
  console.log('Viewer Role (should be EDITOR):', viewerRole);

  console.log('\n--- VERIFY PERMISSIONS (Viewer cannot add member) ---');
  res = await request(`/organizations/${orgId}/members`, 'POST', viewerToken || undefined, {
    email: `random_${timestamp}@example.com`,
    role: 'VIEWER',
  });
  console.log('Viewer Add Member (should fail 403):', res.status, res.data);
}

run().catch(console.error);
