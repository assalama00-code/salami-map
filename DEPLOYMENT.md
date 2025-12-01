# 🚀 Deployment Guide for GitHub Pages

This guide will help you deploy your map application to GitHub Pages for **FREE**!

## Prerequisites

1. A GitHub account (create one at https://github.com if you don't have one)
2. Git installed on your computer

## Step-by-Step Deployment Instructions

### 1. Initialize Git Repository (if not already done)

Open your terminal in the project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Map application ready for deployment"
```

### 2. Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `salami-map` (or any name you prefer)
3. Set it to **Public** (required for free GitHub Pages)
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### 3. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR-USERNAME/salami-map.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### 4. Deploy to GitHub Pages

Run this single command:

```bash
npm run deploy
```

This will:
- Build your application
- Create a `gh-pages` branch
- Push the built files to GitHub Pages
- Your site will be live in 1-2 minutes!

### 5. Access Your Live Site

Your map will be available at:
```
https://YOUR-USERNAME.github.io/salami-map/
```

Replace `YOUR-USERNAME` with your GitHub username.

## 🎉 That's it! Your map is now live and shareable!

---

## Updating Your Site

Whenever you make changes and want to update the live site:

1. Commit your changes:
```bash
git add .
git commit -m "Description of your changes"
git push origin main
```

2. Deploy the updated version:
```bash
npm run deploy
```

The site will update in 1-2 minutes!

---

## Troubleshooting

### Issue: Site shows 404 error

**Solution:**
1. Go to your GitHub repository
2. Click "Settings" → "Pages"
3. Under "Source", make sure it's set to "Deploy from a branch"
4. Branch should be `gh-pages` and folder should be `/ (root)`
5. Click "Save"

### Issue: Changes not showing up

**Solution:**
- Wait 1-2 minutes after deploying
- Clear your browser cache (Ctrl+Shift+Delete)
- Try opening in an incognito/private window

### Issue: Want to use a custom domain?

**Solution:**
1. In GitHub repository settings → Pages
2. Add your custom domain
3. Update `vite.config.js`: change `base: '/salami-map/'` to `base: '/'`
4. Redeploy with `npm run deploy`

---

## Important Notes

- ✅ **Free hosting** - No credit card needed
- ✅ **Automatic HTTPS** - Secure by default
- ✅ **Fast CDN** - GitHub's global network
- ✅ **Easy updates** - Just run `npm run deploy`
- ⚠️ Repository must be **public** for free GitHub Pages
- ⚠️ Site updates may take 1-2 minutes to reflect

---

## Alternative: Deploy to Other Free Platforms

If you prefer other platforms, here are alternatives:

### Netlify (Recommended Alternative)
1. Sign up at https://netlify.com
2. Drag and drop your `dist` folder after running `npm run build`
3. Get instant URL

### Vercel
1. Sign up at https://vercel.com
2. Import your GitHub repository
3. Auto-deploy on every push

### Cloudflare Pages
1. Sign up at https://pages.cloudflare.com
2. Connect your GitHub repository
3. Configure build command: `npm run build`
4. Publish directory: `dist`

All of these are **100% FREE** for personal projects!
