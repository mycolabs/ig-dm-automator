# Vercel Deployment Guide

This guide walks you through deploying the IG DM Automator frontend to Vercel.

## Prerequisites

- Vercel account (sign up at [vercel.com](https://vercel.com))
- GitHub repository with your code
- Railway backend deployed (see `backend/DEPLOYMENT_RAILWAY.md`)
- Railway backend URL

---

## Step 1: Create Vercel Project

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

---

## Step 2: Configure Project Settings

### Framework Preset
- **Framework:** Next.js (auto-detected)

### Root Directory
- Set to `frontend` if your repo has both frontend and backend
- Or leave blank if frontend is at root

### Build Command
```
npm run build
```
(Default for Next.js)

### Output Directory
```
.next
```
(Default for Next.js)

### Install Command
```
npm install
```
(Default)

---

## Step 3: Set Environment Variables

Go to **Settings** → **Environment Variables** and add:

### Required Variables

```bash
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
NEXT_PUBLIC_WEBHOOK_URL=https://your-backend.railway.app/api/ig/webhook
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Getting Values

- **NEXT_PUBLIC_API_URL**: Your Railway backend URL (from Railway deployment)
- **NEXT_PUBLIC_WEBHOOK_URL**: Same as API URL + `/api/ig/webhook` (for reference)
- **NEXT_PUBLIC_SUPABASE_URL**: From Supabase Dashboard → Settings → API
- **NEXT_PUBLIC_SUPABASE_ANON_KEY**: From Supabase Dashboard → Settings → API

**Important:** All `NEXT_PUBLIC_*` variables are exposed to the browser. Never put secrets here.

---

## Step 4: Deploy

1. Click **"Deploy"** button
2. Wait for build to complete (usually 1-2 minutes)
3. Vercel will provide a deployment URL (e.g., `https://your-app.vercel.app`)

---

## Step 5: Verify Deployment

### Check Home Page
Open your Vercel URL in browser:
```
https://your-app.vercel.app
```

Expected:
- Dashboard page loads
- Navigation sidebar visible
- No console errors

### Check Flows Page
```
https://your-app.vercel.app/flows
```

Expected:
- Flows page loads
- "New Flow" button visible
- Empty state or existing flows displayed

### Check Leads Page
```
https://your-app.vercel.app/leads
```

Expected:
- Leads page loads
- Filters visible
- Export button visible

---

## Step 6: Update Railway CORS

After getting your Vercel URL, update Railway environment variable:

1. Go to Railway project → **Variables**
2. Update `FRONTEND_URL` to your Vercel URL:
   ```
   FRONTEND_URL=https://your-app.vercel.app
   ```
3. Railway will auto-redeploy

---

## Step 7: Test API Connection

1. Open browser DevTools → Network tab
2. Navigate to `/flows` page
3. Check for API calls to Railway backend
4. Verify responses are successful (200 OK)

If you see CORS errors:
- Verify `FRONTEND_URL` in Railway matches Vercel URL exactly
- Check that Railway has redeployed after updating `FRONTEND_URL`

---

## Step 8: Configure Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `FRONTEND_URL` in Railway to match custom domain

---

## Troubleshooting

### Build Fails

- Check Node.js version (should be 18+)
- Verify all `NEXT_PUBLIC_*` variables are set
- Check build logs for specific errors
- Ensure `package.json` has correct dependencies

### API Calls Fail (CORS)

- Verify `NEXT_PUBLIC_API_URL` is correct
- Check Railway `FRONTEND_URL` matches Vercel URL exactly
- Ensure Railway has redeployed after CORS update
- Check browser console for CORS error details

### Pages Load But No Data

- Verify `NEXT_PUBLIC_API_URL` points to Railway backend
- Check Railway backend is running (test `/health` endpoint)
- Verify backend environment variables are set correctly
- Check browser Network tab for failed API calls

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding/updating variables
- Check Vercel deployment logs for variable loading errors

---

## Production Checklist

- ✅ All environment variables set
- ✅ Home page loads correctly
- ✅ Flows page loads and can create flows
- ✅ Leads page loads and displays data
- ✅ API calls succeed (no CORS errors)
- ✅ No console errors in browser
- ✅ Custom domain configured (if applicable)

---

## Vercel-Specific Features

### Automatic Deployments
- Vercel auto-deploys on every push to main branch
- Preview deployments for pull requests

### Analytics
- Enable Vercel Analytics in project settings
- View page views and performance metrics

### Edge Functions
- Can add API routes in `pages/api/` or `app/api/`
- Useful for serverless functions

### Environment Variables
- Can set different values for Production, Preview, and Development
- Use Production values for main branch deployments

---

## Next Steps

1. Test full flow: Create flow → Trigger webhook → View lead
2. Configure Meta webhook (see `docs/WEBHOOK_SETUP.md`)
3. Run post-deployment tests (see `docs/POST_DEPLOYMENT_TESTS.md`)

---

## Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Vercel Discord: [vercel.com/discord](https://vercel.com/discord)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)

