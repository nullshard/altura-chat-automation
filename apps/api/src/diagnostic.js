const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

async function test() {
  console.log('--- DIAGNOSTIC START ---');

  const startPath = __dirname;
  let currentPath = startPath;
  const root = path.parse(startPath).root;
  let loadedEnv = null;

  while (currentPath && currentPath !== root) {
    const p1 = path.join(currentPath, '.env.local');
    if (fs.existsSync(p1)) {
      loadedEnv = p1;
      break;
    }
    if (fs.existsSync('i:\\Altura Group\\altura-chat-automations\\.env.local')) {
      loadedEnv = 'i:\\Altura Group\\altura-chat-automations\\.env.local';
      break;
    }
    const parent = path.dirname(currentPath);
    if (parent === currentPath) break;
    currentPath = parent;
  }

  if (loadedEnv) dotenv.config({ path: loadedEnv });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error('Missing credentials.');
    return;
  }

  const paths = ['/auth/v1/keys', '/auth/v1/jwks', '/.well-known/jwks.json', '/rest/v1/jwks'];

  for (const p of paths) {
    console.log(`Checking: ${url}${p}`);
    try {
      const res = await fetch(`${url}${p}`, {
        headers: { apikey: key },
      });
      console.log(`Status: ${res.status}`);
      if (res.status === 200) {
        const text = await res.text();
        console.log(`Body: ${text.substring(0, 100)}`);
      }
    } catch (e) {
      console.error('Error:', e.message);
    }
    console.log('---');
  }
}

test();
