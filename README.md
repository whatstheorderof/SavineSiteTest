# Savine Agency Website

A modern, elegant website for Savine Agency - a London-based marketing atelier dedicated to elevating lifestyle, hospitality, and luxury brands.

## 🚀 Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe
- **Deployment**: Vercel
- **Git**: GitHub

## 📦 Features

### Public-Facing Features
- 🎨 Elegant, modern UI with refined typography
- 📱 Fully responsive design
- 🏠 Beautiful landing page with hero section
- 📋 Services catalog (8 core services)
- 💼 Signature packages showcase
- 🎯 Portfolio/case studies display
- 📧 Contact form with inquiry management
- ℹ️ About page with company ethos

### Client Management
- 👥 Client portal (ready for future implementation)
- 📊 Project tracking
- 💳 Stripe integration for:
  - Subscription payments (monthly retainers)
  - Deposit payments (project-based)
- 🔔 Invoice management
- 📈 Analytics and reporting

### Administrative Features
- 🔐 Secure authentication
- 📝 Database management via Supabase
- 🎨 Portfolio content management
- 💰 Payment tracking and management

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 20+ 
- npm or yarn
- Supabase account
- Stripe account
- Vercel account

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SavineSite1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # Stripe Configuration
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase database**
   
   - Create a new Supabase project
   - Go to SQL Editor in Supabase dashboard
   - Run the `supabase-migration.sql` file to create tables
   - Configure RLS policies as needed

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗂️ Project Structure

```
SavineSite1/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── packages/                 # Packages page
│   └── portfolio/                # Portfolio page
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   ├── Navigation.tsx            # Main navigation
│   ├── Hero.tsx                  # Hero section
│   ├── Services.tsx              # Services grid
│   ├── Packages.tsx              # Packages showcase
│   ├── AboutSection.tsx          # About section
│   └── Footer.tsx                # Footer
├── lib/                          # Utility libraries
│   ├── supabase/                 # Supabase client setup
│   ├── stripe/                   # Stripe integration
│   └── utils.ts                  # Utility functions
├── public/                       # Static assets
├── supabase-migration.sql        # Database schema
└── package.json                  # Dependencies
```

## 🌐 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

3. **Configure domain**
   - Add your custom domain in Vercel dashboard
   - Update DNS settings as instructed

### Environment Variables on Vercel

Make sure to add all environment variables from `.env.local` to your Vercel project settings.

## 📊 Database Schema

The database includes the following main tables:

- **inquiries**: Contact form submissions
- **clients**: Client information
- **projects**: Project tracking
- **subscriptions**: Stripe subscription management
- **payments**: Payment tracking
- **portfolio**: Portfolio items and case studies

See `supabase-migration.sql` for complete schema.

## 💳 Stripe Integration

### Subscription Flow

1. Client selects a package
2. Stripe checkout session created
3. Subscription webhook handles confirmation
4. Database updated with subscription details

### Deposit Flow

1. Client requests a project quote
2. Invoice created with 50% deposit requirement
3. Payment collected via Stripe
4. Project status updated

## 🎨 Customization

### Brand Colors

Edit `app/globals.css` to customize the brand colors using CSS variables.

### Content

- Services: `components/Services.tsx`
- Packages: `components/Packages.tsx`
- Portfolio: Database-driven (admin panel to be built)

### Components

All components are modular and easily customizable. shadcn/ui components can be added using:

```bash
npx shadcn@latest add [component-name]
```

## 📝 Next Steps

- [ ] Implement client portal with authentication
- [ ] Build admin dashboard for content management
- [ ] Add portfolio image upload functionality
- [ ] Implement email notifications
- [ ] Add analytics tracking
- [ ] Build invoicing system
- [ ] Create client reporting dashboard

## 📄 License

Proprietary - All rights reserved by Savine Ltd.

## 🤝 Support

For questions or support, contact: hello@savineagency.com

---

Built with ❤️ by Savine Agency