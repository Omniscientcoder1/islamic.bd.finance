#!/bin/bash

# Git History Cleanup Script for BFLI Website
# This script removes the .env file from all git history
# 
# WARNING: This will rewrite git history. All collaborators must re-clone.
# 
# Usage: 
#   chmod +x cleanup-git-history.sh
#   ./cleanup-git-history.sh

set -e  # Exit on error

echo "========================================"
echo "Git History Cleanup Script"
echo "========================================"
echo ""
echo "This script will:"
echo "  1. Remove .env file from all commits"
echo "  2. Rewrite git history"
echo "  3. Force push to remote"
echo ""
echo "⚠️  WARNING: This is a DESTRUCTIVE operation!"
echo "⚠️  All collaborators will need to re-clone the repository."
echo ""
read -p "Have you backed up your repository? (yes/no): " backup_confirm

if [ "$backup_confirm" != "yes" ]; then
    echo "❌ Please backup your repository first!"
    exit 1
fi

echo ""
read -p "Are you sure you want to continue? (yes/no): " confirm

if [ "$confirm" != "yes" ]; then
    echo "❌ Operation cancelled."
    exit 1
fi

echo ""
echo "🔍 Checking for .env in git history..."
if git log --all --full-history -- .env | grep -q "commit"; then
    echo "✅ Found .env in git history. Proceeding with cleanup..."
else
    echo "ℹ️  .env not found in git history. Nothing to clean."
    exit 0
fi

echo ""
echo "🧹 Removing .env from git history..."

# Method 1: Using git filter-branch (built-in)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

echo ""
echo "🗑️  Cleaning up refs..."
rm -rf .git/refs/original/
git reflog expire --expire=now --all
git gc --prune=now --aggressive

echo ""
echo "✅ Local cleanup complete!"
echo ""
echo "🔍 Verifying cleanup..."

# Search for old credentials
if git log --all -S "tahmid8017" --source --all | grep -q "commit"; then
    echo "⚠️  WARNING: Old username still found in history!"
    echo "    You may need to use BFG Repo-Cleaner for thorough cleanup."
else
    echo "✅ Old username not found in history."
fi

if git log --all -S "7mmuAtEWkW9pgw5D" --source --all | grep -q "commit"; then
    echo "⚠️  WARNING: Old password still found in history!"
    echo "    You may need to use BFG Repo-Cleaner for thorough cleanup."
else
    echo "✅ Old password not found in history."
fi

echo ""
echo "========================================"
echo "Next Steps:"
echo "========================================"
echo ""
echo "1. Force push to remote repository:"
echo "   git push origin --force --all"
echo "   git push origin --force --tags"
echo ""
echo "2. Rotate MongoDB credentials immediately!"
echo "   - Delete old user 'tahmid8017' in MongoDB Atlas"
echo "   - Create new user with strong password"
echo "   - Update .env with new credentials"
echo ""
echo "3. Notify all collaborators to re-clone:"
echo "   git clone <repository-url>"
echo ""
echo "4. Verify on GitHub that .env is not in history:"
echo "   Check commit history and file search"
echo ""
echo "⚠️  REMEMBER: Even after cleanup, old credentials"
echo "   may exist in forks, caches, or backups."
echo "   ROTATION IS MANDATORY!"
echo ""
