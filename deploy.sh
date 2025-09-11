#!/bin/bash

echo "🚀 Starting Culture&Careers.com Deployment Process..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Login to Vercel (if not already logged in)
echo "🔐 Checking Vercel authentication..."
vercel whoami || vercel login

# Build and deploy to production
echo "🏗️  Building and deploying to production..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your site should be live at: https://culture-careers.com"
echo ""
echo "📋 Next steps:"
echo "1. Configure custom domain in Vercel dashboard"
echo "2. Set up environment variables"
echo "3. Configure Supabase production database"
echo "4. Set up Stripe live mode"
echo "5. Test all functionality"
