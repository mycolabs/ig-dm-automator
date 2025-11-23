# DM Automation Starter Kit - Phase 1 MVP

A Next.js 14 application for automating Instagram DM workflows with Razorpay payment integration and digital product delivery.

## 🚀 Quick Start

### Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

### Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
frontend/
├── app/
│   ├── page.tsx              # Landing page
│   ├── builder-demo/         # Free Flow Builder Demo
│   ├── thank-you/            # Payment success page
│   ├── download/             # Product download page
│   ├── api/generate-flow/    # Flow generation API
│   └── layout.tsx            # Root layout with Razorpay script
├── components/               # React components
├── data/                     # Marketing content & templates
├── lib/                      # Utilities (Razorpay, Supabase)
├── public/
│   ├── product/              # Product text files
│   └── product.zip          # Digital product ZIP
└── scripts/                  # Build scripts
```

## 🔧 Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxxxxxxxxxx
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
NEXT_PUBLIC_SUPPORT_WHATSAPP=+918217463518
```

## 📦 Features

- ✅ Razorpay checkout integration
- ✅ Digital product delivery (ZIP)
- ✅ Flow Builder Demo (localStorage)
- ✅ 50 DM templates
- ✅ Marketing content library
- ✅ Thank you page with download

## 🚀 Deployment

See `DEPLOYMENT_GUIDE.md` for complete deployment instructions.

## 📄 License

Private - All rights reserved

