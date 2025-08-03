# Metafuel.AI Website - Complete Setup & Maintenance Guide
# ======================================================

## 📋 PROJECT OVERVIEW
=====================
Metafuel.AI is an AI-powered influencer marketing platform website built with React.
- Multi-page React application with dark theme
- AI-powered influencer marketing focus
- Professional branding with custom logo
- Responsive design for all devices

## 🚀 QUICK START
=================

### 1. Initial Setup
```bash
# Clone repository (if using Git)
git clone [your-repo-url]
cd metafuel

# Install dependencies
npm install

# Start development server
npm start
```

### 2. Build for Production
```bash
npm run build
```

### 3. Deploy to Netlify
- Go to netlify.com
- Drag & drop the 'build' folder
- OR connect GitHub repository for auto-deploy

## 📁 PROJECT STRUCTURE
=======================

metafuel/
├── public/
│   ├── assets/
│   │   └── logo.jpeg          # Your Metafuel.AI logo
│   ├── index.html             # Main HTML file
│   └── manifest.json          # PWA manifest
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation component
│   │   ├── Navbar.css         # Navbar styles
│   │   ├── Footer.js          # Footer component
│   │   └── Footer.css         # Footer styles
│   ├── pages/
│   │   ├── Home.js            # Homepage
│   │   ├── Home.css           # Homepage styles
│   │   ├── About.js           # About page
│   │   ├── About.css          # About page styles
│   │   ├── Services.js        # Services page
│   │   ├── Services.css       # Services page styles
│   │   ├── Technology.js      # Technology page
│   │   ├── Technology.css     # Technology page styles
│   │   ├── Contact.js         # Contact page
│   │   └── Contact.css        # Contact page styles
│   ├── App.js                 # Main app component
│   ├── App.css                # App styles
│   ├── index.js               # React entry point
│   └── index.css              # Global styles
├── package.json               # Dependencies & scripts
├── netlify.toml              # Netlify configuration
└── README.txt                # This file

## 🎨 CUSTOMIZATION GUIDE
=========================

### 1. CHANGE LOGO
------------------
**File:** `src/components/Navbar.js`
**Current:** `<img src="/assets/logo.jpeg" />`

**Steps:**
1. Replace `public/assets/logo.jpeg` with your new logo
2. Update the src path if filename changes
3. Adjust size in `src/components/Navbar.css` if needed

### 2. UPDATE BRANDING
---------------------
**Files to modify:**
- `src/components/Navbar.js` - Logo and navigation
- `src/components/Footer.js` - Footer branding
- `src/pages/Home.js` - Hero section content
- `src/pages/About.js` - Company information

**Key branding elements:**
- Company name: "MetafuelAI" → "Your Company"
- Tagline: "AI-Powered Influencer Marketing"
- Colors: Blue theme (#3b82f6, #1d4ed8)
- Logo: Custom M-shaped design

### 3. MODIFY CONTENT
--------------------
**Homepage:** `src/pages/Home.js`
- Hero title and subtitle
- Services grid
- Statistics numbers
- Call-to-action text

**About Page:** `src/pages/About.js`
- Company mission
- Team information
- Company history
- Office locations

**Services Page:** `src/pages/Services.js`
- Service offerings
- Pricing information
- Process steps
- Industry focus

**Technology Page:** `src/pages/Technology.js`
- Tech stack
- AI capabilities
- Architecture details
- Research information

**Contact Page:** `src/pages/Contact.js`
- Contact information
- Form fields
- FAQ content
- Social links

### 4. UPDATE COLORS & THEME
----------------------------
**Primary files:**
- `src/index.css` - Global color variables
- `src/App.css` - App-wide styles
- Individual page CSS files

**Current color scheme:**
- Background: #0a0a0a (dark)
- Primary: #3b82f6 (blue)
- Secondary: #1d4ed8 (darker blue)
- Text: #ffffff (white)
- Gray: #9ca3af (light gray)

**To change colors:**
1. Update CSS variables in `src/index.css`
2. Modify gradient colors throughout
3. Update button and link colors
4. Test on all pages

### 5. ADD NEW PAGES
-------------------
**Steps:**
1. Create new file in `src/pages/` (e.g., `NewPage.js`)
2. Create corresponding CSS file (e.g., `NewPage.css`)
3. Add route in `src/App.js`:
   ```jsx
   <Route path="/newpage" element={<NewPage />} />
   ```
4. Add navigation link in `src/components/Navbar.js`
5. Add footer link in `src/components/Footer.js`

### 6. MODIFY NAVIGATION
-----------------------
**File:** `src/components/Navbar.js`

**Current menu items:**
- Home
- About
- Services
- Technology
- Contact

**To add/remove items:**
1. Update the `<ul className="nav-menu">` section
2. Add/remove `<li>` elements
3. Update corresponding routes in `App.js`

### 7. UPDATE FOOTER
-------------------
**File:** `src/components/Footer.js`

**Sections to modify:**
- Company description
- Services list
- Company links
- Social media links
- Newsletter signup

### 8. CHANGE IMAGES
-------------------
**Logo:** `public/assets/logo.jpeg`
**Other images:** Add to `public/assets/` folder

**To add new images:**
1. Place in `public/assets/`
2. Reference as `/assets/filename.ext`
3. Use in components with `<img src="/assets/filename.ext" />`

## 🔧 TECHNICAL MODIFICATIONS
=============================

### 1. ADD NEW DEPENDENCIES
---------------------------
```bash
npm install package-name
```

### 2. UPDATE REACT ROUTER
-------------------------
**Current version:** react-router-dom ^6.3.0
**To update:** `npm install react-router-dom@latest`

### 3. MODIFY BUILD CONFIGURATION
--------------------------------
**File:** `package.json`
- Update scripts
- Modify dependencies
- Change project name/version

### 4. UPDATE NETLIFY DEPLOYMENT
--------------------------------
**File:** `netlify.toml`
- Build command
- Publish directory
- Environment variables
- Redirects

## 📱 RESPONSIVE DESIGN
=======================

### Breakpoints:
- Desktop: > 768px
- Tablet: 768px - 480px
- Mobile: < 480px

### Key responsive elements:
- Navigation menu (hamburger on mobile)
- Logo size scaling
- Grid layouts (1 column on mobile)
- Text size adjustments
- Button layouts

## 🎯 SEO OPTIMIZATION
======================

### Meta tags in `public/index.html`:
- Title: "MetafuelAI - Revolutionary AI Solutions"
- Description: "AI-powered influencer marketing platform"
- Keywords: "AI, influencer marketing, content creation"

### To update SEO:
1. Modify `public/index.html` meta tags
2. Update page titles in each component
3. Add Open Graph tags for social sharing
4. Create sitemap.xml (optional)

## 🚀 DEPLOYMENT STEPS
=======================

### 1. Local Testing
```bash
npm start
# Test all pages and functionality
```

### 2. Build Production
```bash
npm run build
# Creates optimized build folder
```

### 3. Deploy to Netlify
**Option A: Drag & Drop**
1. Go to netlify.com
2. Drag 'build' folder to deployment area

**Option B: GitHub Integration**
1. Push code to GitHub
2. Connect repository in Netlify
3. Auto-deploy on every push

### 4. Custom Domain Setup
1. In Netlify dashboard: Site settings > Domain management
2. Add custom domain
3. Update DNS records as instructed

## 🐛 TROUBLESHOOTING
======================

### Common Issues:

**1. Build Errors**
```bash
npm install
npm run build
```

**2. Routing Issues**
- Check `netlify.toml` redirects
- Verify React Router setup

**3. Styling Problems**
- Clear browser cache
- Check CSS imports
- Verify responsive breakpoints

**4. Image Loading Issues**
- Verify image paths
- Check file names and extensions
- Ensure images are in public folder

**5. Deployment Issues**
- Check Netlify build logs
- Verify build command and publish directory
- Test build locally first

## 📊 ANALYTICS SETUP
======================

### Google Analytics:
1. Create GA4 property
2. Add tracking code to `public/index.html`
3. Verify tracking in Netlify

### Netlify Analytics:
1. Enable in Site settings
2. View real-time analytics

## 🔄 MAINTENANCE TASKS
========================

### Regular Updates:
- [ ] Update dependencies: `npm update`
- [ ] Test all pages after changes
- [ ] Verify mobile responsiveness
- [ ] Check form functionality
- [ ] Test social media links
- [ ] Review performance metrics

### Performance Optimization:
- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Enable compression
- [ ] Use CDN for assets

## 📞 SUPPORT & RESOURCES
==========================

### Documentation:
- React: https://reactjs.org/docs/
- React Router: https://reactrouter.com/
- Netlify: https://docs.netlify.com/

### Key Files for Quick Reference:
- `src/App.js` - Main app structure
- `src/components/Navbar.js` - Navigation
- `src/pages/Home.js` - Homepage content
- `package.json` - Dependencies
- `netlify.toml` - Deployment config

### Color Palette Reference:
- Primary Blue: #3b82f6
- Dark Blue: #1d4ed8
- Background: #0a0a0a
- Text: #ffffff
- Gray: #9ca3af

## 🎉 SUCCESS CHECKLIST
========================

After any modifications, verify:
- [ ] All pages load correctly
- [ ] Navigation works on all devices
- [ ] Forms submit properly
- [ ] Images display correctly
- [ ] Links function properly
- [ ] Mobile responsive design
- [ ] Build completes without errors
- [ ] Deployment successful

---

**Last Updated:** [Current Date]
**Version:** 1.0.0
**Maintainer:** [Your Name]

For questions or issues, refer to the troubleshooting section above or check the deployment guide in DEPLOYMENT.md 