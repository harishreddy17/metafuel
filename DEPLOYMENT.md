# 🚀 Deploy Metafuel.AI to Netlify

## Prerequisites
- Your React app is ready and working locally
- You have a GitHub account
- Your code is pushed to a GitHub repository

## Method 1: Deploy via Netlify UI (Recommended)

### Step 1: Build Your Project Locally
```bash
npm run build
```
This creates a `build` folder with your production-ready files.

### Step 2: Deploy to Netlify
1. **Go to [netlify.com](https://netlify.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New site from Git"**
4. **Choose GitHub** and select your repository
5. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
6. **Click "Deploy site"**

### Step 3: Configure Custom Domain (Optional)
1. **Go to Site settings > Domain management**
2. **Add custom domain:** `metafuel.ai` or `www.metafuel.ai`
3. **Follow DNS instructions** from Netlify

## Method 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Login to Netlify
```bash
netlify login
```

### Step 3: Deploy
```bash
# Build your project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=build
```

## Method 3: Drag & Drop Deployment

### Step 1: Build Your Project
```bash
npm run build
```

### Step 2: Drag & Drop
1. **Go to [netlify.com](https://netlify.com)**
2. **Drag your `build` folder** to the deployment area
3. **Your site is live!**

## 🔧 Configuration Files

### netlify.toml (Already created)
```toml
[build]
  command = "npm run build"
  publish = "build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Environment Variables (if needed)
Add these in Netlify dashboard under Site settings > Environment variables:
- `REACT_APP_API_URL` (if you have backend APIs)
- `REACT_APP_GA_ID` (for Google Analytics)

## 🎯 Post-Deployment Checklist

### ✅ Verify Your Site
- [ ] Homepage loads correctly
- [ ] All pages work (About, Services, Technology, Contact)
- [ ] Logo displays properly
- [ ] Navigation works on mobile
- [ ] Forms submit correctly
- [ ] LinkedIn links work

### ✅ Performance Optimization
- [ ] Images are optimized
- [ ] CSS/JS are minified
- [ ] Loading speed is good
- [ ] Mobile responsive

### ✅ SEO Setup
- [ ] Meta tags are set
- [ ] Title tags are correct
- [ ] Open Graph tags added
- [ ] Sitemap generated (optional)

## 🚨 Troubleshooting

### Common Issues:

**1. Build Fails**
```bash
# Check for errors
npm run build
# Fix any dependency issues
npm install
```

**2. Routing Issues**
- Ensure `netlify.toml` has the redirect rule
- Check that React Router is working

**3. Images Not Loading**
- Verify image paths are correct
- Check that images are in the `public` folder

**4. Styling Issues**
- Clear browser cache
- Check CSS imports

## 📊 Analytics Setup (Optional)

### Google Analytics
1. **Create GA4 property**
2. **Add tracking code** to `public/index.html`
3. **Verify tracking** in Netlify

### Netlify Analytics
- **Enable** in Site settings
- **View** real-time analytics

## 🔄 Continuous Deployment

### Automatic Deploys
- **Every push** to main branch triggers deploy
- **Preview deployments** for pull requests
- **Rollback** to previous versions

### Branch Deployments
- **Main branch:** Production site
- **Feature branches:** Preview URLs

## 🎉 Success!

Your Metafuel.AI website is now live on Netlify with:
- ✅ Professional domain
- ✅ SSL certificate
- ✅ CDN distribution
- ✅ Automatic deployments
- ✅ Performance optimization

**Your site URL:** `https://your-site-name.netlify.app`

---

## 📞 Support

If you encounter issues:
1. **Check Netlify logs** in the dashboard
2. **Verify build locally** with `npm run build`
3. **Review deployment guide** above
4. **Contact Netlify support** if needed

**Happy deploying! 🚀** 