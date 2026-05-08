# Quick Start Guide - Savine Agency Website

Get your Savine Agency website up and running in 15 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies (2 min)

```bash
npm install
```

### 2. Set Up Environment Variables (5 min)

Create a `.env.local` file in the project root:

```env
# Supabase - Get these from your Supabase project settings
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe - Get these from Stripe Dashboard
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App URL - Your local development URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Supabase Database (5 min)

1. Create a free Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor
4. Copy the contents of `supabase-migration.sql`
5. Paste and run the migration
6. Copy your API keys to `.env.local`

### 4. Set Up Stripe (3 min)

1. Create a free Stripe account at [stripe.com](https://stripe.com)
2. Go to Developers → API keys
3. Copy your test API keys
4. Add them to `.env.local`

### 5. Run Development Server (1 min)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website!

## 🧪 Testing Features

### Test the Contact Form

1. Navigate to `/contact`
2. Fill out the form
3. Submit
4. Check your Supabase `inquiries` table

### Test Pages

- **Homepage**: `/` - Main landing page
- **About**: `/about` - Company information
- **Packages**: `/packages` - Service packages
- **Portfolio**: `/portfolio` - Case studies
- **Contact**: `/contact` - Inquiry form

### Test Navigation

- Click through all menu items
- Test mobile navigation (resize browser)
- Verify all links work

## 🚀 Deploy to Vercel (10 min)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repo
   - Add environment variables
   - Deploy!

3. **Visit Your Live Site**
   - Your site is live at `your-app.vercel.app`
   - Custom domain can be added in Vercel settings

## 📝 Next Steps

### Immediate Actions

1. ✅ Customize contact email addresses
2. ✅ Add real portfolio content
3. ✅ Update social media links
4. ✅ Add Google Analytics (optional)
5. ✅ Set up custom domain

### Short-Term (Week 1)

1. Set up email notifications
2. Configure webhooks for Stripe
3. Add test portfolio items
4. Customize colors/fonts if needed
5. Add favicon and meta images

### Medium-Term (Month 1)

1. Implement client portal
2. Add admin dashboard
3. Set up automated emails
4. Create blog/thought leadership
5. Integrate analytics

## 🔧 Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database connection errors
- Verify Supabase URL and keys
- Check RLS policies are set
- Ensure migration ran successfully

### Build errors
- Check Node.js version (needs 20+)
- Verify all dependencies installed
- Check for TypeScript errors

### Styling issues
- Clear `.next` folder: `rm -rf .next`
- Restart dev server
- Check Tailwind config

## 📚 Key Files

```
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── about/                # About page
│   ├── packages/             # Packages page
│   ├── portfolio/            # Portfolio page
│   └── contact/              # Contact page
├── components/
│   ├── Navigation.tsx        # Main navigation
│   ├── Hero.tsx              # Hero section
│   ├── Services.tsx          # Services grid
│   ├── Packages.tsx          # Packages display
│   ├── Footer.tsx            # Footer
│   └── ui/                   # shadcn components
├── lib/
│   ├── supabase/             # Supabase clients
│   └── stripe/               # Stripe integration
├── supabase-migration.sql    # Database schema
├── README.md                 # Full documentation
├── DEPLOYMENT.md             # Deployment guide
└── FEATURES.md               # Feature list
```

## 🆘 Need Help?

### Documentation
- 📖 [README.md](./README.md) - Complete setup guide
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment instructions
- ✨ [FEATURES.md](./FEATURES.md) - All features listed

### Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)

### Support
- Email: hello@savineagency.com
- Check Vercel logs for errors
- Review Supabase dashboard
- Check Stripe webhook logs

## ✅ Checklist

Before going live:

- [ ] Environment variables set
- [ ] Database migrated
- [ ] Contact form tested
- [ ] All pages reviewed
- [ ] Mobile responsive verified
- [ ] Footer links updated
- [ ] Meta descriptions added
- [ ] Analytics configured
- [ ] Custom domain added
- [ ] SSL verified
- [ ] Backups enabled
- [ ] Terms & Privacy pages added

---

**You're all set!** 🎉 Your Savine Agency website is ready to attract clients.

For detailed information, see [README.md](./README.md)
