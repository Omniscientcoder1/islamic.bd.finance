# Git History Cleanup Script for BFLI Website (PowerShell Version)
# This script removes the .env file from all git history
# 
# WARNING: This will rewrite git history. All collaborators must re-clone.
# 
# Usage: 
#   .\cleanup-git-history.ps1

$ErrorActionPreference = "Stop"

Write-Host "========================================"
Write-Host "Git History Cleanup Script"
Write-Host "========================================"
Write-Host ""
Write-Host "This script will:"
Write-Host "  1. Remove .env file from all commits"
Write-Host "  2. Rewrite git history"
Write-Host "  3. Prepare for force push to remote"
Write-Host ""
Write-Host "⚠️  WARNING: This is a DESTRUCTIVE operation!" -ForegroundColor Yellow
Write-Host "⚠️  All collaborators will need to re-clone the repository." -ForegroundColor Yellow
Write-Host ""

$backupConfirm = Read-Host "Have you backed up your repository? (yes/no)"
if ($backupConfirm -ne "yes") {
    Write-Host "❌ Please backup your repository first!" -ForegroundColor Red
    exit 1
}

Write-Host ""
$confirm = Read-Host "Are you sure you want to continue? (yes/no)"
if ($confirm -ne "yes") {
    Write-Host "❌ Operation cancelled." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🔍 Checking for .env in git history..."

$envInHistory = git log --all --full-history -- .env 2>$null | Select-String "commit"
if ($envInHistory) {
    Write-Host "✅ Found .env in git history. Proceeding with cleanup..." -ForegroundColor Green
} else {
    Write-Host "ℹ️  .env not found in git history. Nothing to clean." -ForegroundColor Cyan
    exit 0
}

Write-Host ""
Write-Host "🧹 Removing .env from git history..."

# Remove .env from all commits
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch .env" --prune-empty --tag-name-filter cat -- --all

Write-Host ""
Write-Host "🗑️  Cleaning up refs..."

# Cleanup
if (Test-Path .git\refs\original) {
    Remove-Item -Path .git\refs\original -Recurse -Force
}

git reflog expire --expire=now --all
git gc --prune=now --aggressive

Write-Host ""
Write-Host "✅ Local cleanup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🔍 Verifying cleanup..."

# Search for old credentials
$oldUsername = git log --all -S "tahmid8017" --source --all 2>$null | Select-String "commit"
if ($oldUsername) {
    Write-Host "⚠️  WARNING: Old username still found in history!" -ForegroundColor Yellow
    Write-Host "    You may need to use BFG Repo-Cleaner for thorough cleanup."
} else {
    Write-Host "✅ Old username not found in history." -ForegroundColor Green
}

$oldPassword = git log --all -S "7mmuAtEWkW9pgw5D" --source --all 2>$null | Select-String "commit"
if ($oldPassword) {
    Write-Host "⚠️  WARNING: Old password still found in history!" -ForegroundColor Yellow
    Write-Host "    You may need to use BFG Repo-Cleaner for thorough cleanup."
} else {
    Write-Host "✅ Old password not found in history." -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================"
Write-Host "Next Steps:"
Write-Host "========================================"
Write-Host ""
Write-Host "1. Force push to remote repository:" -ForegroundColor Cyan
Write-Host "   git push origin --force --all"
Write-Host "   git push origin --force --tags"
Write-Host ""
Write-Host "2. Rotate MongoDB credentials immediately!" -ForegroundColor Red
Write-Host "   - Login to https://cloud.mongodb.com/"
Write-Host "   - Delete old user 'tahmid8017' in Database Access"
Write-Host "   - Create new user with strong password"
Write-Host "   - Update .env with new credentials"
Write-Host ""
Write-Host "3. Notify all collaborators to re-clone:" -ForegroundColor Yellow
Write-Host "   git clone <repository-url>"
Write-Host ""
Write-Host "4. Verify on GitHub that .env is not in history:" -ForegroundColor Yellow
Write-Host "   Check commit history and file search"
Write-Host ""
Write-Host "⚠️  REMEMBER: Even after cleanup, old credentials" -ForegroundColor Yellow
Write-Host "   may exist in forks, caches, or backups."
Write-Host "   CREDENTIAL ROTATION IS MANDATORY!" -ForegroundColor Red
Write-Host ""
