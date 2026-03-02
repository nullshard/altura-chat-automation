# Script to complete the merge by removing lock file and fixing staged files
# Run this script in a terminal OUTSIDE of Cursor

Write-Host "=== Completing Git Merge ===" -ForegroundColor Green

# Step 1: Remove lock file
$lockFile = ".git/index.lock"
if (Test-Path $lockFile) {
    Write-Host "Removing lock file..." -ForegroundColor Yellow
    Remove-Item -Force $lockFile -ErrorAction Stop
    Write-Host "Lock file removed successfully" -ForegroundColor Green
} else {
    Write-Host "No lock file found" -ForegroundColor Green
}

# Step 2: Remove files from cache (they're deleted in dev-laden)
Write-Host "`nRemoving files from git cache..." -ForegroundColor Yellow
$files = @(
    "apps/web/src/lib/prisma.ts",
    "apps/web/src/server/auth/auth.service.ts",
    "apps/web/src/server/auth/session.service.ts",
    "apps/web/src/server/organization/guard.ts",
    "apps/web/src/server/organization/membership.service.ts",
    "apps/web/src/server/organization/organization.service.ts",
    "apps/web/src/server/user/user.service.ts"
)

git rm --cached $files
if ($LASTEXITCODE -eq 0) {
    Write-Host "Files removed from cache successfully" -ForegroundColor Green
} else {
    Write-Host "Error removing files from cache" -ForegroundColor Red
    exit 1
}

# Step 3: Complete the merge commit
Write-Host "`nCompleting merge commit..." -ForegroundColor Yellow
git commit -m "Merge dev into dev-laden, prioritizing dev-laden changes"
if ($LASTEXITCODE -eq 0) {
    Write-Host "`nMerge completed successfully!" -ForegroundColor Green
    Write-Host "`nVerifying status..." -ForegroundColor Yellow
    git status --short
} else {
    Write-Host "Error completing merge commit" -ForegroundColor Red
    exit 1
}
