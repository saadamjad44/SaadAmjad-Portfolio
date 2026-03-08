# GitHub Repository Setup Guide

## Step 1: Create New Repository on GitHub

1. **GitHub par jao:** https://github.com/
2. **Login karo** with your account
3. Click **"New"** button (green button, top right)
4. **Repository details:**
   - Repository name: `saad-amjad-portfolio` (ya jo naam chahiye)
   - Description: `Modern portfolio website with Next.js, TypeScript, and Tailwind CSS`
   - **Public** ya **Private** select karo
   - ❌ **DO NOT** check "Add README" (already hai)
   - ❌ **DO NOT** add .gitignore (already hai)
   - ❌ **DO NOT** add license
5. Click **"Create repository"**

---

## Step 2: Push Code to GitHub

GitHub page par commands dikhenge. Yeh commands run karo:

### Option A: New Repository (Recommended)

```bash
cd /d/Website\ Builder/saad-amjad-portfolio

# Remove old remote (if exists)
git remote remove origin

# Add new remote (REPLACE with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/saad-amjad-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option B: Quick Commands

```bash
cd /d/Website\ Builder/saad-amjad-portfolio

# Set new remote URL (REPLACE with your URL)
git remote set-url origin https://github.com/YOUR_USERNAME/saad-amjad-portfolio.git

# Push
git push -u origin main
```

---

## Step 3: Verify

1. Refresh GitHub repository page
2. Aapka code dikhai dega! ✅

---

## Important Notes

### ✅ Safe Files (Will be pushed)
- All code files
- README.md
- Documentation files
- package.json

### 🔒 Protected Files (Will NOT be pushed)
- `.env.local` (your EmailJS keys)
- `node_modules/`
- `.next/`

---

## Next: Deploy to Vercel

After GitHub push:

1. Go to https://vercel.com/
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Click "Deploy"

Your portfolio will be live in 2-3 minutes! 🚀

---

## Need Help?

**Apna GitHub username batao, main exact commands de dunga!**
