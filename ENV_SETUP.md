# Environment Variables Setup

Create a `.env.local` file in the `frontend` directory with the following variables:

```env
# Razorpay Configuration (REQUIRED for checkout)
NEXT_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxxxxxxxxxx

# Razorpay Payment Link (fallback/alternative)
NEXT_PUBLIC_RAZORPAY_LINK=https://rzp.io/rzp/prXD2hmT

# Support WhatsApp Number
NEXT_PUBLIC_SUPPORT_WHATSAPP=+918217463518

# Brand Name
BRAND_NAME="Namma Group Buy"

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: AI API Keys (for future enhancement)
# OPENAI_API_KEY=your_openai_api_key
# GROQ_API_KEY=your_groq_api_key
# GEMINI_API_KEY=your_gemini_api_key
```

## Important Notes

### Razorpay Setup
- **NEXT_PUBLIC_RAZORPAY_KEY** is REQUIRED for checkout integration
- Get your Razorpay key from: https://dashboard.razorpay.com/app/keys
- Use `rzp_test_` prefix for test mode, `rzp_live_` for production
- The checkout will use this key to initialize payment

### Other Configuration
- All WhatsApp numbers have been updated to: `+918217463518`
- Brand name has been updated to: `Namma Group Buy`
- Constants are available in `lib/constants.ts` for easy access throughout the app

### Payment Flow
- Clicking "Buy Now - ₹499" opens Razorpay checkout modal
- Amount: ₹499 (49900 paise)
- Currency: INR
- On success: Redirects to `/thank-you`
- On failure: Shows alert "Payment Failed. Try Again."


