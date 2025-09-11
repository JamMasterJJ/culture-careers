# 🔧 Deployment Troubleshooting

## Common Issues & Solutions:

### "Command not found: vercel"
**Solution:**
\`\`\`bash
npm install -g vercel
# If that fails, try:
sudo npm install -g vercel
\`\`\`

### "Permission denied"
**Solution (Mac/Linux):**
\`\`\`bash
sudo npm install -g vercel
\`\`\`

### "Build failed"
**Solution:**
\`\`\`bash
# Make sure you're in the right directory
ls -la
# You should see package.json, app/, components/, etc.

# Install dependencies first
npm install

# Then deploy
vercel --prod
\`\`\`

### "Module not found" errors
**Solution:**
\`\`\`bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
vercel --prod
\`\`\`

### Can't find project folder
**Solution:**
1. Download the code from v0 using "Download Code" button
2. Extract the ZIP file
3. Navigate to the extracted folder:
\`\`\`bash
cd Downloads/culture-careers-main
# or wherever you extracted it
\`\`\`

## Verification Steps:

### Before Deploying:
\`\`\`bash
# Check you're in right folder
ls -la
# Should show: package.json, app/, components/, lib/, etc.

# Check Node.js version
node --version
# Should be 18.0.0 or higher

# Test local build
npm run build
\`\`\`

### After Deploying:
1. Visit the provided URL
2. Check homepage loads
3. Test navigation
4. Verify no console errors (F12 → Console)

## Alternative: Deploy via Vercel Dashboard

If CLI doesn't work:

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login
3. Click "New Project"
4. Upload your project folder as ZIP
5. Configure and deploy

---

**Still having issues?** The Vercel team has great support at vercel.com/help
