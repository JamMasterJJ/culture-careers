# 🚀 Culture&Careers.com Deployment Guide

## Pre-Deployment Checklist

### 1. Domain Setup
- [ ] Purchase/configure `culture-careers.com` domain
- [ ] Set up DNS records to point to Vercel
- [ ] Configure SSL certificate (automatic with Vercel)

### 2. Supabase Production Setup
- [ ] Create production Supabase project
- [ ] Run database migrations
- [ ] Set up Row Level Security (RLS) policies
- [ ] Configure authentication providers
- [ ] Set up storage buckets for file uploads

### 3. Stripe Production Setup
- [ ] Activate Stripe live mode
- [ ] Create production products and prices
- [ ] Set up webhook endpoints
- [ ] Configure payment methods
- [ ] Test payment flows

### 4. OAuth Provider Setup
- [ ] LinkedIn OAuth app (production)
- [ ] Google OAuth app (production)
- [ ] Update redirect URLs to production domain

## Deployment Steps

### Step 1: Deploy to Vercel

1. **Connect Repository to Vercel**
   \`\`\`bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel --prod
   \`\`\`

2. **Configure Custom Domain**
   - Go to Vercel Dashboard → Project Settings → Domains
   - Add `culture-careers.com` and `www.culture-careers.com`
   - Configure DNS records as instructed

### Step 2: Environment Variables

Set these in Vercel Dashboard → Project Settings → Environment Variables:

\`\`\`env
NEXT_PUBLIC_SITE_URL=https://culture-careers.com
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
STRIPE_SECRET_KEY=sk_live_your_stripe_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
# ... add all other production variables
\`\`\`

### Step 3: Database Setup

Run these SQL commands in your Supabase SQL editor:

\`\`\`sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  avatar_url TEXT,
  user_type VARCHAR(50) DEFAULT 'job_seeker',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_subscriptions table
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  job_type VARCHAR(100),
  salary_range VARCHAR(100),
  description TEXT,
  requirements TEXT,
  posting_type VARCHAR(50) DEFAULT 'standard',
  is_featured BOOLEAN DEFAULT FALSE,
  is_premium BOOLEAN DEFAULT FALSE,
  payment_status VARCHAR(50) DEFAULT 'pending',
  user_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'pending',
  cover_letter TEXT,
  resume_url TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set up Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Anyone can view jobs" ON jobs FOR SELECT TO authenticated;
CREATE POLICY "Employers can create jobs" ON jobs FOR INSERT TO authenticated;
CREATE POLICY "Users can view own applications" ON applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create applications" ON applications FOR INSERT TO authenticated;
\`\`\`

### Step 4: Stripe Webhook Configuration

1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://culture-careers.com/api/webhooks/stripe`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`

### Step 5: OAuth Configuration

**LinkedIn:**
1. Go to LinkedIn Developer Console
2. Update redirect URLs to: `https://culture-careers.com/auth/callback`

**Google:**
1. Go to Google Cloud Console
2. Update authorized redirect URIs to: `https://culture-careers.com/auth/callback`

### Step 6: Final Testing

- [ ] Test user registration/login
- [ ] Test job posting with payments
- [ ] Test membership subscriptions
- [ ] Test all major user flows
- [ ] Check mobile responsiveness
- [ ] Verify SSL certificate
- [ ] Test email notifications

## Post-Launch Monitoring

### Analytics Setup
- [ ] Google Analytics 4
- [ ] Vercel Analytics
- [ ] Stripe Dashboard monitoring
- [ ] Supabase monitoring

### Performance Monitoring
- [ ] Core Web Vitals
- [ ] Error tracking (Sentry recommended)
- [ ] Uptime monitoring

## Support & Maintenance

### Regular Tasks
- [ ] Monitor error logs
- [ ] Update dependencies monthly
- [ ] Backup database weekly
- [ ] Review security updates
- [ ] Monitor payment processing

### Scaling Considerations
- [ ] Database performance optimization
- [ ] CDN setup for static assets
- [ ] Caching strategies
- [ ] Load balancing (if needed)

## Emergency Contacts & Resources

- **Vercel Support**: https://vercel.com/help
- **Supabase Support**: https://supabase.com/support
- **Stripe Support**: https://support.stripe.com
- **Domain Registrar**: [Your domain provider]

---

🎉 **Congratulations!** Your Culture&Careers.com platform is now live!
\`\`\`

Let me also create a production-ready robots.txt and sitemap:

```plaintext file="public/robots.txt"
User-agent: *
Allow: /

# Important pages
Allow: /jobs
Allow: /for-talent
Allow: /for-employers
Allow: /about
Allow: /contact

# Disallow private areas
Disallow: /dashboard
Disallow: /auth
Disallow: /api

# Sitemap
Sitemap: https://culture-careers.com/sitemap.xml
