import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

const searchEnv = (startPath: string): string | null => {
  let currentPath = startPath;
  const root = path.parse(startPath).root;

  while (currentPath && currentPath !== root) {
    const envPath = path.join(currentPath, '.env.local');
    if (fs.existsSync(envPath)) return envPath;
    const envPathNormal = path.join(currentPath, '.env');
    if (fs.existsSync(envPathNormal)) return envPathNormal;

    const parent = path.dirname(currentPath);
    if (parent === currentPath) break;
    currentPath = parent;
  }
  return null;
};

const envFile = searchEnv(__dirname);
if (envFile) {
  dotenv.config({ path: envFile });
  console.log(`[EnvLoader] Loaded env from ${envFile}`);
} else {
  console.warn('[EnvLoader] No .env or .env.local file found in directory tree!');
}
