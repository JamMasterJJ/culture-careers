# 🚀 Culture&Careers.com Deployment Guide

## Step 1: Prepare for Deployment

### Prerequisites
- Node.js 18+ installed
- Git repository ready
- Vercel account created
- Domain `culture-careers.com` purchased

### Pre-deployment Checklist
- [ ] All code committed to Git
- [ ] Environment variables documented
- [ ] Database schema ready
- [ ] Stripe products created
- [ ] OAuth apps configured

## Step 2: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**
   \`\`\`bash
   npm install -g vercel
   \`\`\`

2. **Login to Vercel**
   \`\`\`bash
   vercel login
   \`\`\`

3. **Deploy to Production**
   \`\`\`bash
   vercel --prod
   \`\`\`

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Configure build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Click "Deploy"

## Step 3: Configure Custom Domain

1. **In Vercel Dashboard:**
   - Go to Project Settings → Domains
   - Add `culture-careers.com`
   - Add `www.culture-careers.com`

2. **Update DNS Records:**
   \`\`\`
   Type: A
   Name: @
   Value: 76.76.19.61

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   \`\`\`

3. **Wait for SSL Certificate:**
   - Vercel automatically provisions SSL
   - Usually takes 5-10 minutes

## Step 4: Set Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

### Required Variables
\`\`\`env
NEXT_PUBLIC_SITE_URL=https://culture-careers.com
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
STRIPE_SECRET_KEY=sk_live_your_stripe_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_key
\`\`\`

### Important Notes
- Use LIVE Stripe keys for production
- Ensure all URLs use `https://culture-careers.com`
- Set environment to "Production"

## Step 5: Test Deployment

### Critical Tests
- [ ] Homepage loads correctly
- [ ] User registration works
- [ ] Job posting with payment works
- [ ] Membership subscription works
- [ ] All navigation links work
- [ ] Mobile responsiveness
- [ ] SSL certificate active

### Performance Tests
- [ ] Page load speed < 3 seconds
- [ ] Core Web Vitals passing
- [ ] Images optimized
- [ ] No console errors

## Step 6: Post-Deployment Setup

### Analytics
1. Set up Google Analytics 4
2. Enable Vercel Analytics
3. Configure conversion tracking

### Monitoring
1. Set up uptime monitoring
2. Configure error tracking
3. Monitor payment processing

### SEO
1. Submit sitemap to Google Search Console
2. Verify domain ownership
3. Set up structured data monitoring

## Troubleshooting Common Issues

### Build Failures
- Check TypeScript errors
- Verify all imports are correct
- Ensure environment variables are set

### Domain Issues
- Verify DNS propagation (use dig or nslookup)
- Check SSL certificate status
- Ensure CNAME records are correct

### Payment Issues
- Verify Stripe webhook endpoints
- Check live vs test mode keys
- Test payment flows thoroughly

## Success Metrics

### Launch Day Goals
- [ ] Site loads in < 2 seconds
- [ ] Zero critical errors
- [ ] Payment processing works
- [ ] User registration works
- [ ] Mobile experience optimized

### Week 1 Goals
- [ ] Google indexing started
- [ ] First job postings live
- [ ] User feedback collected
- [ ] Performance optimized

---

🎉 **Congratulations! Culture&Careers.com is now live!**

For support, check the troubleshooting section or contact the development team.
