#!/usr/bin/env node
/**
 * After `pnpm build`, run `pnpm pack:vps` to prepare .next/standalone for VPS deploy.
 * Copies .next/static and public into standalone, then you rsync/scp that folder to the VPS.
 */
import { cpSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const standalone = '.next/standalone';
const targetNext = join(standalone, '.next');

if (!existsSync(standalone)) {
  console.error('Run "pnpm build" first. Missing .next/standalone (enable output: "standalone" in next.config).');
  process.exit(1);
}

mkdirSync(targetNext, { recursive: true });
cpSync('.next/static', join(targetNext, 'static'), { recursive: true });
if (existsSync('public')) {
  cpSync('public', join(standalone, 'public'), { recursive: true });
}

console.log('Standalone bundle ready in .next/standalone/');
console.log('Copy that folder to your VPS and run: PORT=3000 node server.js');
