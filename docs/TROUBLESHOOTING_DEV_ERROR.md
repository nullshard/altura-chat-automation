# Troubleshooting: `pnpm dev` fails with ELIFECYCLE / web#dev

## 1. This is a wrapper error, not the real issue

When you see:

```text
ELIFECYCLE Command failed with exit code 1
Failed: web#dev
pnpm run dev exited (1)
```

That is **Turbo/pnpm reporting that the `web` app’s `dev` script exited with code 1**. The **actual failure** is whatever the `web` app printed **before** that. So:

- **Always scroll up** in the same terminal to find the first error (TypeScript, build, env, or runtime).
- Or run the failing app in isolation (see below) to get a clean log.

---

## 2. Real error in your case: `spawn EPERM`

When running `apps/web`’s dev script, the real error is:

```text
Error: spawn EPERM
    at ChildProcess.spawn (node:internal/child_process:420:11)
    ...
  errno: -4048,
  code: 'EPERM',
  syscall: 'spawn'
```

So **Next.js is failing because it is not allowed to spawn a child process** (e.g. the compiler or dev server worker). That’s a **permission / environment** issue on Windows, not a bug in your app code.

---

## 3. Common causes and fixes (Windows)

### A. Antivirus / Windows Defender

- **What:** Security software can block Node from creating child processes.
- **Fix:**
  - Add your project folder (e.g. `I:\Altura Group\altura-chat-automations`) and `node_modules` to Defender exclusions, or equivalent AV exclusions.
  - Temporarily disable real-time protection to confirm; if it works, keep the folder excluded instead of leaving AV off.

### B. Path with spaces

- **What:** Path `I:\Altura Group\altura-chat-automations` contains a space; some tools spawn processes with paths that aren’t quoted correctly.
- **Fix:**
  - Try moving the repo to a path without spaces (e.g. `I:\altura-chat-automations`) and run `pnpm dev` again.
  - Or run from a short path: `cd I:\Altura` then `cd "Altura Group\altura-chat-automations"` and ensure your shell and scripts don’t strip quotes.

### C. Running from a restricted environment (Cursor/sandbox, etc.)

- **What:** The process might run in a sandbox that blocks `spawn`.
- **Fix:** Run `pnpm dev` in a normal PowerShell or Command Prompt (outside Cursor’s sandbox) and see if the same EPERM appears.

### D. Node / pnpm installation or permissions

- **What:** Node or pnpm installed in a protected location, or with wrong permissions.
- **Fix:**
  - Run PowerShell **as Administrator** once and try `pnpm dev` (only to test).
  - Prefer installing Node via nvm-windows or official installer to a user folder (e.g. `%APPDATA%`) so you don’t need admin rights for dev.

### E. Next.js Turbopack / worker

- **What:** Next 16 may use Turbopack by default; the worker process can be blocked by AV or policy.
- **Fix:** Try disabling Turbopack so Next falls back to Webpack and spawns different processes:

  In `apps/web/package.json`, change the dev script to:

  ```json
  "dev": "next dev --hostname 127.0.0.1 --port 3001 --no-turbo"
  ```

  If you don’t have `--no-turbo`, try:

  ```json
  "dev": "next dev --hostname 127.0.0.1 --port 3001 --turbo false"
  ```

  (Exact flag depends on your Next.js version; check `next dev --help`.)

---

## 4. How to see the real error next time

- **From repo root:**

  ```powershell
  cd "I:\Altura Group\altura-chat-automations\apps\web"
  pnpm run dev
  ```

  The first error line(s) in that output are the real cause; the ELIFECYCLE message at the end is just the wrapper.

- **If the root cause were different** (e.g. TypeScript or .env), you’d see things like:
  - `Module not found`, `Cannot find module`
  - `Type error: ...`
  - `Invalid or missing env var ...`

  So always **search for the first “Error” or “error”** in the log.

---

## 5. .env checklist (for other kinds of failures)

If you later get a different error (e.g. runtime or API calls failing), check:

- Root: `.env` (and optionally `.env.local`) for API and DB.
- `apps/web/.env.local` (or `.env`) for `NEXT_PUBLIC_*` and any API URL.
- Required in `.env.example`: `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `NEXT_PUBLIC_API_URL` (for the web app to call the API).

---

**Summary:** The failure you’re seeing is **spawn EPERM** when Next.js starts. Treat the ELIFECYCLE line as a wrapper; fix the environment (AV, path, or Turbopack) using the steps above.
