# Estate - Premium Real Estate Astro Template

A modern, production-ready real estate website template built with Astro and Tailwind CSS. Features luxury design, content collections for property management, SEO optimization, and full GDPR compliance.

![Estate Preview](https://via.placeholder.com/1200x600/F5F3EF/2B2B2B?text=Estate+Real+Estate+Template)

## ✨ Features

### Core Functionality
- 🏠 **Property Listings** - Dynamic property pages with content collections
- 🔍 **Advanced Filtering** - Filter by location, type, price, and bedrooms
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎨 **Luxury Design** - Elegant, professional aesthetic with premium feel
- 🚀 **Performance Optimized** - Fast loading with Astro's static generation

### SEO & Discoverability
- 🔎 **SEO Optimized** - Complete meta tags, Open Graph, Twitter Cards
- 📊 **Schema.org Markup** - Structured data for property listings
- 🗺️ **Automatic Sitemap** - Generated sitemap for search engines
- 🤖 **robots.txt** - Search engine crawling configuration
- 🍞 **Breadcrumbs** - Hierarchical navigation with Schema markup

### Legal & Compliance
- 📜 **Privacy Policy** - Comprehensive GDPR-compliant privacy page
- ⚖️ **Terms of Service** - Complete terms and conditions
- 🍪 **Cookie Consent** - GDPR/CCPA compliant cookie banner with preferences
- 🏡 **Fair Housing** - Fair Housing Act compliance information

### Analytics & Tracking
- 📈 **Google Analytics** - GA4 integration with consent mode
- 🎯 **Event Tracking** - Ready for conversion tracking
- 🔒 **Privacy-First** - Consent management before tracking

### User Experience
- ♿ **Accessibility** - WCAG compliant with skip links and ARIA labels
- 🖼️ **Image Gallery** - Lightbox with keyboard navigation
- 💌 **Newsletter Signup** - Email subscription component
- 📧 **Contact Forms** - Inquiry forms on property pages
- 💬 **Testimonials** - Client reviews and ratings

### Developer Experience
- ⚡ **TypeScript** - Type-safe development
- 🎯 **Content Collections** - Easy property management
- 🔧 **Environment Variables** - Secure configuration management
- 📦 **Modern Stack** - Astro 5, Tailwind CSS 4

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm, pnpm, or yarn

### Installation

1. **Clone or download the template**
   ```bash
   # If using git
   git clone <your-repo-url>
   cd real-estate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration (see [Configuration](#configuration))

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:4321](http://localhost:4321) in your browser

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
/
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   └── robots.txt          # Search engine configuration
├── src/
│   ├── components/
│   │   ├── Breadcrumb.astro       # Hierarchical navigation
│   │   ├── Button.astro           # Reusable button component
│   │   ├── card.astro             # Property card
│   │   ├── CookieConsent.astro    # GDPR cookie banner
│   │   ├── ctaSection.astro       # Call-to-action sections
│   │   ├── footer.astro           # Site footer
│   │   ├── hero.astro             # Hero section
│   │   ├── navbar.astro           # Navigation bar
│   │   ├── Newsletter.astro       # Email signup
│   │   ├── PropertyFilter.astro   # Filter interface
│   │   ├── StatsCounter.astro     # Statistics display
│   │   ├── testimonials.astro     # Client reviews
│   │   └── textSection.astro      # Content sections
│   ├── content/
│   │   ├── config.ts              # Content collection config
│   │   └── properties/            # Property markdown files
│   │       ├── luxury-villa-beverly-hills.md
│   │       ├── modern-apartment-new-york.md
│   │       └── ...
│   ├── layouts/
│   │   └── base.astro             # Base HTML layout
│   ├── pages/
│   │   ├── index.astro            # Homepage
│   │   ├── about.astro            # About page
│   │   ├── faq.astro              # FAQ page
│   │   ├── privacy.astro          # Privacy policy
│   │   ├── terms.astro            # Terms of service
│   │   ├── 404.astro              # 404 error page
│   │   └── properties/
│   │       └── [slug].astro       # Dynamic property pages
│   └── styles/
│       └── global.css             # Global styles
├── astro.config.mjs               # Astro configuration
├── package.json
├── tsconfig.json
├── .env.example                   # Environment variables template
└── README.md
```

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

#### Required
```env
PUBLIC_SITE_URL=https://yourdomain.com
```

#### Optional - Analytics
```env
# Google Analytics (GA4)
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

#### Optional - Email Services
```env
# For contact forms
EMAIL_SERVICE_API_KEY=your_api_key
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
EMAIL_TO_ADDRESS=info@yourdomain.com
```

#### Optional - Newsletter
```env
# Mailchimp
MAILCHIMP_API_KEY=your_api_key
MAILCHIMP_LIST_ID=your_list_id

# Or ConvertKit
CONVERTKIT_API_KEY=your_api_key
CONVERTKIT_FORM_ID=your_form_id
```

#### Optional - Maps
```env
# Google Maps
PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key

# Or Mapbox
PUBLIC_MAPBOX_ACCESS_TOKEN=your_token
```

### Astro Configuration

Update `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://yourdomain.com', // Your actual domain
  integrations: [sitemap()],
  // ... other config
});
```

## 📝 Content Management

### Adding Properties

Create a new markdown file in `src/content/properties/`:

```markdown
---
title: "Luxury Villa in Beverly Hills"
location: "Beverly Hills, CA"
price: 8500000
beds: 5
baths: 7
sqft: 7200
type: villa
image: "https://images.unsplash.com/..."
gallery:
  - "https://images.unsplash.com/..."
  - "https://images.unsplash.com/..."
amenities:
  - Private pool
  - Home theater
  - Wine cellar
yearBuilt: 2019
---

Property description goes here. Write as much detail as needed.
Supports full markdown formatting.
```

### Property Types

Available property types (defined in `src/content.config.ts`):
- `villa`
- `apartment`
- `cottage`
- `bungalow`
- `loft`
- `chalet`

### Property Schema

All fields:
- `title` (required): Property name
- `location` (required): City, State
- `price` (required): Price in USD (number)
- `beds` (required): Number of bedrooms
- `baths` (required): Number of bathrooms
- `sqft` (required): Square footage
- `type` (required): Property type (see above)
- `image` (required): Main property image URL
- `gallery` (optional): Array of image URLs
- `amenities` (optional): Array of amenity strings
- `yearBuilt` (optional): Year constructed

## 🎨 Customization

### Colors

Edit colors in `src/styles/global.css`:

```css
@theme {
  --color-primary: #C9A961;        /* Gold */
  --color-primary-dark: #A68B4D;   /* Darker gold */
  --color-charcoal: #2B2B2B;       /* Dark gray */
  --color-cream: #F5F3EF;          /* Background */
  /* ... */
}
```

### Fonts

Current fonts (in `global.css`):
- **Serif**: Cormorant (headings)
- **Sans**: Inter (body text)

To change fonts, update the Google Fonts import:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

### Site Information

Update in multiple files:
- `src/layouts/base.astro` - Meta tags defaults
- `src/components/footer.astro` - Footer contact info
- `src/components/navbar.astro` - Navigation items
- `astro.config.mjs` - Site URL

## 🚢 Deployment

### Build Command
```bash
npm run build
```

Output directory: `dist/`

### Deployment Platforms

#### Vercel
1. Connect your repository
2. Framework: Astro
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

#### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

#### Cloudflare Pages
```bash
npm run build
```
Deploy the `dist` folder

#### Other Platforms
Any static hosting service that supports Node.js builds works:
- GitHub Pages
- GitLab Pages
- AWS S3 + CloudFront
- Google Cloud Storage
- Render
- Railway

### Post-Deployment Checklist

- [ ] Update `PUBLIC_SITE_URL` in environment variables
- [ ] Update `site` in `astro.config.mjs`
- [ ] Update robots.txt sitemap URL
- [ ] Configure Google Analytics
- [ ] Test all forms
- [ ] Verify sitemap generation
- [ ] Check cookie consent functionality
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Set up error monitoring (optional)

## 📧 Email Integration

The template includes contact form UI but requires backend integration.

### Options:

1. **Formspree** (easiest)
   ```html
   <form action="https://formspree.io/f/your-form-id" method="POST">
   ```

2. **SendGrid/Mailgun** (via API routes)
   Create `src/pages/api/contact.ts`

3. **Netlify Forms**
   Add `netlify` attribute to forms

4. **Email services**
   - ConvertKit (newsletter)
   - Mailchimp (newsletter)
   - SendGrid (transactional)

## 🔍 SEO Best Practices

### Implemented
- ✅ Semantic HTML structure
- ✅ Meta tags (title, description)
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ Schema.org structured data
- ✅ Automatic sitemap
- ✅ robots.txt
- ✅ Canonical URLs
- ✅ Breadcrumb navigation

### Recommendations
1. Add unique meta descriptions for each page
2. Use descriptive alt text for all images
3. Create high-quality property descriptions
4. Build quality backlinks
5. Submit sitemap to Google Search Console
6. Set up Google Business Profile
7. Create location-specific content
8. Monitor with Google Analytics
9. Regular content updates

## ♿ Accessibility

### Implemented Features
- ✅ Skip to main content link
- ✅ Semantic HTML elements
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Focus visible states
- ✅ Alt text support for images
- ✅ Color contrast compliance
- ✅ Responsive text sizing

### Testing
Run accessibility audits:
```bash
# Using Lighthouse in Chrome DevTools
# Or install axe DevTools browser extension
```

## 🐛 Troubleshooting

### Common Issues

**Sitemap not generating:**
- Ensure `site` is set in `astro.config.mjs`
- Check that `@astrojs/sitemap` is installed

**Cookie banner not showing:**
- Clear browser cookies and localStorage
- Check console for JavaScript errors

**Images not loading:**
- Verify image URLs are accessible
- Check CORS settings for external images

**Build fails:**
- Clear cache: `rm -rf .astro node_modules`
- Reinstall: `npm install`
- Check Node.js version (18+)

## 📄 License

This template is provided as-is for both personal and commercial use.

## 🤝 Support

For issues, questions, or customization requests:
- Open an issue in the repository
- Check the documentation
- Review Astro docs: [docs.astro.build](https://docs.astro.build)

## 🙏 Credits

- Built with [Astro](https://astro.build)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Heroicons](https://heroicons.com)
- Fonts from [Google Fonts](https://fonts.google.com)
- Images from [Unsplash](https://unsplash.com) (demo only)

---

**Made with ❤️ for real estate professionals**
