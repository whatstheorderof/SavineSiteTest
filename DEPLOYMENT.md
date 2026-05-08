# Deployment Guide for Savine Agency Website

## 🚀 Deploying to Vercel

This guide will walk you through deploying your Savine Agency website to Vercel.

### Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Supabase account
- Stripe account

### Step 1: Push to GitHub

1. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Savine Agency website"
   ```

2. Create a new repository on GitHub (e.g., `Savine-Agency-Website`)

3. Push to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/Savine-Agency-Website.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Set Up Supabase

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Sign in and click "New Project"
   - Choose your organization
   - Project name: `savine-agency`
   - Strong database password
   - Region: Choose closest to UK
   - Click "Create new project"

2. **Run Database Migration**
   - In Supabase dashboard, go to SQL Editor
   - Create a new query
   - Copy contents of `supabase-migration.sql`
   - Paste into editor
   - Click "Run" to execute

3. **Get API Keys**
   - Go to Settings → API
   - Copy the following:
     - Project URL
     - `anon` public key
     - `service_role` secret key

### Step 3: Set Up Stripe

1. **Create Stripe Account**
   - Go to [stripe.com](https://stripe.com)
   - Sign up or sign in
   - Complete account setup

2. **Get API Keys**
   - Go to Developers → API keys
   - Copy your Publishable key
   - Copy your Secret key (live or test)
   - Save both for later

3. **Set Up Webhooks** (for production)
   - Go to Developers → Webhooks
   - Add endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
   - Select events:
     - `customer.subscription.created`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`
   - Copy webhook signing secret

### Step 4: Deploy to Vercel

1. **Import Project**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

2. **Configure Environment Variables**
   
   In Vercel dashboard, add these environment variables:
   
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```
   
   ⚠️ **Important**: Replace all placeholder values with your actual keys

3. **Deploy**
   - Review build settings
   - Framework Preset: Next.js
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)
   - Click "Deploy"

4. **Wait for Deployment**
   - Vercel will build and deploy
   - Usually takes 2-3 minutes
   - You'll get a URL like `your-app.vercel.app`

### Step 5: Configure Custom Domain (Optional)

1. **Add Domain to Vercel**
   - In project settings, go to Domains
   - Add your custom domain (e.g., `savineagency.com`)
   - Follow DNS instructions

2. **Update DNS Records**
   - Go to your domain registrar
   - Add CNAME record as instructed by Vercel
   - Wait for propagation (can take up to 48 hours)

3. **Update Environment Variables**
   - In Vercel, update `NEXT_PUBLIC_APP_URL`
   - Deploy again to apply changes

### Step 6: Post-Deployment Verification

Test these features after deployment:

1. **Homepage**
   - Visit your site
   - Check all sections load
   - Test navigation

2. **Contact Form**
   - Submit a test inquiry
   - Check Supabase `inquiries` table
   - Verify data is saved

3. **Pages**
   - Navigate to /about
   - Navigate to /packages
   - Navigate to /portfolio
   - Navigate to /contact

4. **Payment Integration** (if implemented)
   - Test Stripe checkout flows
   - Verify webhook endpoints
   - Check payment records in Stripe dashboard

### Environment-Specific Setup

#### Development

Create `.env.local` in project root:
```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_local_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_local_service_key

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Production

All environment variables are configured in Vercel dashboard under Project Settings → Environment Variables.

### Troubleshooting

**Build fails:**
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Verify Node.js version (should be 20+)

**Environment variables not working:**
- Redeploy after adding variables
- Check variable names match exactly
- Ensure no trailing spaces

**Database connection errors:**
- Verify Supabase URL and keys
- Check RLS policies
- Confirm database migration ran successfully

**Stripe errors:**
- Verify API keys are correct
- Check webhook endpoints
- Ensure using same Stripe account (test vs live)

### Continuous Deployment

Vercel automatically deploys on every push to `main`:
- `git push origin main` triggers deployment
- Preview deployments for pull requests
- Branch protection recommended for production

### Security Checklist

- ✅ Environment variables secured in Vercel
- ✅ RLS policies enabled in Supabase
- ✅ Stripe keys rotated regularly
- ✅ HTTPS enforced
- ✅ Webhook signatures verified
- ✅ Sensitive data not committed to git

### Performance Optimization

1. **Enable ISR** (Incremental Static Regeneration)
   - Static pages revalidate automatically
   - Better performance and lower costs

2. **Image Optimization**
   - Use Next.js Image component
   - Compress images before upload
   - Use WebP format

3. **Database Indexing**
   - Ensure indexes are created
   - Monitor query performance

### Monitoring & Analytics

1. **Vercel Analytics**
   - Enable in Vercel dashboard
   - Free tier available

2. **Supabase Dashboard**
   - Monitor database performance
   - Check active connections
   - Review audit logs

3. **Stripe Dashboard**
   - Monitor payments
   - Review failed transactions
   - Check webhook events

### Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Stripe Docs**: [stripe.com/docs](https://stripe.com/docs)

---

**Deployment complete!** Your Savine Agency website is now live! 🎉
