# Deploy to GitHub Pages - Quick Guide

## Your GitHub Username: wahibakhan

## Steps to Deploy:

### 1. Create Repository on GitHub
1. Go to: https://github.com/new
2. Repository name: `portfolio` (or your preferred name)
3. Make it **Public** ✅
4. **Don't** check "Initialize with README"
5. Click **"Create repository"**

### 2. After Creating Repository, Run These Commands:

Replace `REPO_NAME` with your actual repository name:

```powershell
git remote add origin https://github.com/wahibakhan/REPO_NAME.git
git branch -M main
git push -u origin main
```

### 3. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select: **"main"** branch
5. Under **Folder**, select: **"/ (root)"**
6. Click **Save**

### 4. Your Live URL Will Be:
- `https://wahibakhan.github.io/REPO_NAME/`

(It may take 1-2 minutes to go live after enabling Pages)

---

## Quick Command Reference:

After creating the repo, just tell me the repository name and I'll push everything for you!

