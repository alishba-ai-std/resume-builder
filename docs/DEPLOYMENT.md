# Deployment Guide

Guide for deploying the AI Resume Builder to production.

## Table of Contents

- [Vercel Deployment](#vercel-deployment)
- [Environment Variables](#environment-variables)
- [Firebase Production Setup](#firebase-production-setup)
- [Domain Configuration](#domain-configuration)
- [Performance Optimization](#performance-optimization)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)

---

## Vercel Deployment

### Prerequisites

- Vercel account ([sign up](https://vercel.com/signup))
- GitHub repository with project code
- Firebase project configured
- Gemini API key

### Deploy Steps

#### Option 1: Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New" > "Project"**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` (auto-detected)
5. Add environment variables (see next section)
6. Click **"Deploy"**

#### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Automatic Deployments

Vercel automatically deploys on:

- Push to `main` branch → Production
- Push to other branches → Preview deployments

---

## Environment Variables

Set these in Vercel Dashboard under **Settings > Environment Variables**:

### Required Variables

| Variable                                   | Description           | Environment |
| ------------------------------------------ | --------------------- | ----------- |
| `NEXT_PUBLIC_FIREBASE_API_KEY`             | Firebase Web API Key  | All         |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         | Firebase Auth Domain  | All         |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`          | Firebase Project ID   | All         |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      | Storage Bucket URL    | All         |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID   | All         |
| `NEXT_PUBLIC_FIREBASE_APP_ID`              | Firebase App ID       | All         |
| `GEMINI_API_KEY`                           | Google Gemini API Key | All         |

### Setting Variables

1. Go to **Project Settings** in Vercel
2. Click **Environment Variables**
3. Add each variable with:
   - Name: Variable name
   - Value: Variable value
   - Environment: Select "Production", "Preview", and "Development"
4. Click **Save**

### Using Different Values Per Environment

You can set different values for Production vs Preview:

```
NEXT_PUBLIC_FIREBASE_PROJECT_ID
├── Production: resume-builder-prod
└── Preview: resume-builder-dev
```

---

## Firebase Production Setup

### 1. Create Production Project

For production, create a separate Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create new project: `resume-builder-prod`
3. Configure Auth and Firestore (same as development)

### 2. Security Rules

Deploy production-ready security rules:

```bash
# In project directory
firebase use production-project-id
firebase deploy --only firestore:rules
```

### 3. Firestore Indexes

If you have complex queries, create indexes:

1. Go to **Firestore > Indexes**
2. Add composite indexes as needed
3. Or deploy from `firestore.indexes.json`

### 4. Authentication Settings

Configure authorized domains:

1. Go to **Authentication > Settings**
2. Under **Authorized domains**, add:
   - `your-app.vercel.app`
   - `your-custom-domain.com`

---

## Domain Configuration

### Custom Domain on Vercel

1. Go to **Project Settings > Domains**
2. Add your domain: `resume.yourdomain.com`
3. Configure DNS:
   - **A Record**: `76.76.19.19`
   - **CNAME**: `cname.vercel-dns.com`
4. Wait for SSL certificate (automatic)

### Update Firebase Auth Domain

After adding custom domain:

1. Go to Firebase Console > Authentication > Settings
2. Add custom domain to authorized domains
3. Update environment variable:
   ```
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=resume.yourdomain.com
   ```

---

## Performance Optimization

### 1. Image Optimization

Next.js automatically optimizes images. Ensure you use:

```tsx
import Image from "next/image";

<Image
  src="/hero.png"
  alt="Hero"
  width={800}
  height={600}
  priority // For above-fold images
/>;
```

### 2. Bundle Analysis

Analyze bundle size:

```bash
npm install @next/bundle-analyzer

# Add to next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

# Run analysis
ANALYZE=true npm run build
```

### 3. Caching Headers

The `vercel.json` includes caching configuration:

```json
{
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 4. Firestore Connection Optimization

The app includes network optimization:

- Automatic retry on connection errors
- Proper cleanup on component unmount
- Connection reuse across components

---

## Monitoring

### Vercel Analytics

1. Go to **Project > Analytics**
2. Enable **Web Vitals**
3. Monitor:
   - Page load times
   - Core Web Vitals (LCP, FID, CLS)
   - Error rates

### Firebase Monitoring

1. Go to Firebase Console > **Performance**
2. Monitor:
   - Screen rendering times
   - Network request latencies
   - Custom traces

### Error Tracking

Consider adding error tracking:

```bash
npm install @sentry/nextjs
```

---

## Troubleshooting

### Build Failures

#### "Module not found"

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

#### TypeScript Errors

```bash
# Check for type errors
npx tsc --noEmit
```

### Runtime Errors

#### Firebase Connection Issues

- Check environment variables are set correctly
- Verify authorized domains in Firebase Console
- Check Firestore security rules

#### API Errors

- Verify `GEMINI_API_KEY` is set
- Check API quotas in Google Cloud Console
- Review API route logs in Vercel

### Performance Issues

#### Slow Initial Load

- Enable ISR for static pages
- Check for large dependencies
- Use dynamic imports for heavy components

```tsx
import dynamic from "next/dynamic";

const HeavyComponent = dynamic(() => import("./Heavy"), {
  loading: () => <Skeleton />,
});
```

#### Memory Issues

- Check for memory leaks in useEffect
- Ensure proper cleanup of subscriptions
- Monitor Vercel function logs

---

## Production Checklist

Before going live:

- [ ] All environment variables set in Vercel
- [ ] Firebase security rules deployed
- [ ] Custom domain configured (if using)
- [ ] Authorized domains added to Firebase
- [ ] Admin user created
- [ ] Test all user flows
- [ ] Monitor initial traffic for errors
- [ ] Set up error alerting

---

## Rollback

If deployment causes issues:

1. Go to **Vercel > Deployments**
2. Find the last working deployment
3. Click **"..." > "Promote to Production"**

---

## Next Steps

- [Architecture Guide](ARCHITECTURE.md) - Understand the codebase
- [API Reference](API.md) - API documentation
- [Contributing](CONTRIBUTING.md) - Contribution guidelines
