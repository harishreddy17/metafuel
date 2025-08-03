# MetafuelAI - React Website

A professional, multi-page React website for MetafuelAI startup with a modern dark theme. Built with React, React Router, and CSS.

## 🌟 Features

- **Multi-page Navigation**: Separate pages for Home, About, Services, Technology, and Contact
- **Dark Theme**: Professional dark design with blue accents
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean, professional layout with smooth animations
- **Interactive Elements**: Hover effects, form handling, and smooth transitions
- **React Router**: Client-side routing for seamless navigation

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── Navbar.css         # Navigation styles
│   ├── Footer.js          # Footer component
│   └── Footer.css         # Footer styles
├── pages/
│   ├── Home.js            # Home page
│   ├── Home.css           # Home page styles
│   ├── About.js           # About page with company info
│   ├── About.css          # About page styles
│   ├── Services.js        # Services page
│   ├── Services.css       # Services page styles
│   ├── Technology.js      # Technology page
│   ├── Technology.css     # Technology page styles
│   ├── Contact.js         # Contact page with form
│   └── Contact.css        # Contact page styles
├── App.js                 # Main app component
├── App.css                # App-specific styles
├── index.js               # React entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📄 Pages Overview

### 🏠 Home Page (`/`)
- Hero section with animated neural network
- Featured services showcase
- Company statistics
- Call-to-action sections

### 👥 About Page (`/about`)
- Company mission and values
- Leadership team profiles
- Company timeline/history
- Global office locations
- Company statistics

### 🛠️ Services Page (`/services`)
- Detailed service offerings with pricing
- Implementation process
- Industry-specific solutions
- Service features and benefits

### 🔬 Technology Page (`/technology`)
- Tech stack showcase
- AI capabilities
- System architecture
- Research and innovation

### 📞 Contact Page (`/contact`)
- Contact form with validation
- Multiple contact methods
- FAQ section
- Social media links

## 🎨 Design Features

### Color Scheme
- **Primary**: Dark backgrounds (#0a0a0a, #1a1a1a)
- **Accent**: Blue gradients (#3b82f6, #1d4ed8)
- **Text**: White (#ffffff) and gray (#9ca3af)
- **Cards**: Dark cards with subtle borders

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Animations
- Smooth hover effects
- Card lift animations
- Gradient text effects
- Neural network animation

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-bg: #0a0a0a;
  --secondary-bg: #1a1a1a;
  --accent-blue: #3b82f6;
  --text-primary: #ffffff;
  --text-secondary: #9ca3af;
}
```

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route in `src/App.js`
3. Create corresponding CSS file
4. Update navigation in `src/components/Navbar.js`

### Modifying Content
- Update text content in respective `.js` files
- Replace placeholder data with your actual information
- Update contact details and social links

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options

#### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

#### Vercel
1. Connect your GitHub repository
2. Vercel will auto-detect React settings
3. Deploy automatically

#### GitHub Pages
1. Add `"homepage": "https://yourusername.github.io/repo-name"` to package.json
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deploy scripts to package.json
4. Run `npm run deploy`

## 🛠️ Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 📦 Dependencies

- **React**: 18.2.0
- **React Router DOM**: 6.3.0
- **Font Awesome**: 6.0.0 (CDN)
- **Google Fonts**: Inter (CDN)

## 🎯 Features Included

### ✅ Multi-page Navigation
- Smooth page transitions
- Active link highlighting
- Mobile hamburger menu

### ✅ Dark Theme Design
- Professional dark color scheme
- Blue accent colors
- Gradient effects

### ✅ Interactive Elements
- Hover animations
- Form validation
- Loading states
- Success messages

### ✅ Responsive Layout
- Mobile-first design
- Flexible grid systems
- Adaptive typography

### ✅ Performance Optimized
- Minimal dependencies
- Optimized CSS
- Fast loading times

## 🔮 Future Enhancements

- Add animations on scroll
- Implement dark/light theme toggle
- Add blog section
- Integrate with CMS
- Add portfolio/case studies
- Implement chat widget

## 📞 Support

For questions or customization needs:
- Email: hello@metafuelai.com
- GitHub: Create an issue
- Documentation: Check inline comments

---

**MetafuelAI** - Revolutionizing business with artificial intelligence. 