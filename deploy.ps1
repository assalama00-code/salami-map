# Quick deployment script for GitHub Pages
# Run this with: .\deploy.ps1

Write-Host "🚀 Starting deployment process..." -ForegroundColor Green

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "📝 Initializing Git repository..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit - Map application"
}

# Check if remote exists
$remoteUrl = git remote get-url origin 2>$null
if (-not $remoteUrl) {
    Write-Host "⚠️  No remote repository configured!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please follow these steps:" -ForegroundColor Yellow
    Write-Host "1. Create a repository on GitHub at https://github.com/new"
    Write-Host "2. Run: git remote add origin https://github.com/YOUR-USERNAME/salami-map.git"
    Write-Host "3. Run: git branch -M main"
    Write-Host "4. Run: git push -u origin main"
    Write-Host "5. Then run this script again"
    exit 1
}

Write-Host "✅ Git repository is configured" -ForegroundColor Green
Write-Host "📦 Building and deploying to GitHub Pages..." -ForegroundColor Cyan

# Deploy
npm run deploy

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 Deployment successful!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your site will be live in 1-2 minutes at:" -ForegroundColor Cyan
    $username = ($remoteUrl -split '/')[3]
    Write-Host "https://$username.github.io/salami-map/" -ForegroundColor Blue
    Write-Host ""
    Write-Host "To enable GitHub Pages (if first deployment):" -ForegroundColor Yellow
    Write-Host "1. Go to: $remoteUrl/settings/pages"
    Write-Host "2. Under 'Source', select 'Deploy from a branch'"
    Write-Host "3. Select branch: gh-pages, folder: / (root)"
    Write-Host "4. Click Save"
} else {
    Write-Host ""
    Write-Host "❌ Deployment failed. Please check the errors above." -ForegroundColor Red
}
