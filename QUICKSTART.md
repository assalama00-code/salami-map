# 🎯 QUICK START - Deploy Your Map in 5 Minutes

## Step 1: Create GitHub Account (if you don't have one)
Go to https://github.com/signup

## Step 2: Create New Repository
1. Go to https://github.com/new
2. Repository name: `salami-map`
3. Make it **Public** (required for free hosting)
4. Don't add README, .gitignore, or license
5. Click "Create repository"

## Step 3: Run These Commands

Open PowerShell in your project folder and run ONE AT A TIME:

```powershell
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit"

# Connect to GitHub (REPLACE YOUR-USERNAME!)
git remote add origin https://github.com/YOUR-USERNAME/salami-map.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main

# Deploy to web!
npm run deploy
```

## Step 4: Enable GitHub Pages

1. Go to your repository: `https://github.com/YOUR-USERNAME/salami-map`
2. Click **Settings** (top right)
3. Click **Pages** (left sidebar)
4. Under "Source":
   - Select `Deploy from a branch`
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

## Step 5: Get Your URL!

Wait 1-2 minutes, then visit:
```
https://YOUR-USERNAME.github.io/salami-map/
```

Replace `YOUR-USERNAME` with your actual GitHub username.

---

## 🎉 Done! Share this URL with anyone!

---

## To Update Your Site Later:

```powershell
# Make your changes, then:
git add .
git commit -m "Updated map"
git push origin main
npm run deploy
```

Site updates in 1-2 minutes!

---

## Need Help?

- See full guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
- Or try alternatives: Netlify, Vercel (even easier, just drag & drop!)
