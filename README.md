# 🏡 Estate - Premium Real Estate Template

A modern, production-ready real estate template built with Astro 5, Tailwind CSS 4, and TypeScript. Features favorites system, property comparison, mortgage calculator, and advanced image gallery. Feel free to contribute! All contributions welcome!

[![Built with Astro](https://astro.badg.es/v2/built-with-astro/tiny.svg)](https://astro.build)

## ✨ Features

- 🎨 **Elegant Design** - Luxury real estate aesthetic with premium typography
- ❤️ **Favorites/Wishlist** - Save properties with localStorage persistence
- 📊 **Property Comparison** - Compare up to 4 properties side-by-side
- 💰 **Mortgage Calculator** - Interactive payment estimator with fees
- 🖼️ **Enhanced Gallery** - Zoom, pan, fullscreen, touch gestures
- 🔍 **Advanced Filtering** - Dynamic property search and sorting
- ♿ **Accessibility** - WCAG compliant with ARIA labels and keyboard navigation
- 🔒 **GDPR Compliant** - Cookie consent with granular preferences
- 📱 **Fully Responsive** - Mobile-first design approach
- ⚡ **Performance** - Optimized static site generation
- 🎯 **SEO Optimized** - Schema.org markup, sitemap, meta tags
- 📈 **Analytics Ready** - Google Analytics GA4 with consent mode
- 🌐 **WordPress Ready** - All features work with WordPress REST API

## 🚀 Project Structure

```text
real-estate/
├── public/
│   ├── robots.txt
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Breadcrumb.astro
│   │   ├── Button.astro
│   │   ├── card.astro
│   │   ├── CookieConsent.astro
│   │   ├── ctaSection.astro
│   │   ├── FavoritesButton.astro
│   │   ├── footer.astro
│   │   ├── hero.astro
│   │   ├── MortgageCalculator.astro
│   │   ├── navbar.astro
│   │   ├── Newsletter.astro
│   │   ├── PropertyFilter.astro
│   │   ├── StatsCounter.astro
│   │   ├── testimonials.astro
│   │   └── textSection.astro
│   ├── content/
│   │   └── properties/       # Property markdown files
│   ├── layouts/
│   │   └── base.astro        # Main layout template
│   ├── pages/
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   ├── compare.astro     # Property comparison
│   │   ├── faq.astro
│   │   ├── favorites.astro   # Saved properties
│   │   ├── index.astro
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   └── properties/
│   │       └── [slug].astro  # Dynamic property pages
│   ├── styles/
│   │   └── global.css        # Tailwind + custom styles
│   └── content.config.ts     # Content collections schema
├── .env.example              # Environment variables template
├── DOCUMENTATION.md          # Comprehensive guide
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 🧞 Commands

All commands are run from the root of the project:

| Command           | Action                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start dev server at `localhost:4321`          |
| `npm run build`   | Build production site to `./dist/`            |
| `npm run preview` | Preview production build locally              |
| `npm run astro`   | Run Astro CLI commands                        |

## 🎯 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 Configuration

### Site URL
Update `astro.config.mjs` with your domain:
```javascript
export default defineConfig({
  site: 'https://yourdomain.com',
  // ...
});
```

### Google Analytics
Add your GA4 tracking ID to `.env`:
```bash
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Content Management
- **Content Collections**: Edit properties in `src/content/properties/`
- **WordPress Integration**: Ready to connect via REST API (see DOCUMENTATION.md)

## 🎨 Customization

### Colors
Edit theme variables in `src/styles/global.css`:
```css
@theme {
  --color-primary: #C9A961;  /* Your brand color */
  --font-serif: 'Cormorant', serif;
  /* ... */
}
```

### Components
All components are in `src/components/` and fully customizable.

## 🚀 Deployment

See **DOCUMENTATION.md** for detailed deployment guides:
- Netlify
- Vercel
- Cloudflare Pages
- GitHub Pages
- Custom server

## 📚 Documentation

For comprehensive setup, customization, and deployment instructions, see:
- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Full technical documentation
- **[Astro Docs](https://docs.astro.build)** - Astro framework docs

## 🔒 Security

- GDPR-compliant cookie consent
- No hardcoded secrets
- Environment variables for sensitive data
- CSP headers recommended (see DOCUMENTATION.md)

## 🤝 WordPress Integration

All frontend features (favorites, comparison, calculator) work client-side and are fully compatible with WordPress backend. Simply connect to WordPress REST API for property data.

## 📄 License

This template is free to use for personal and commercial projects.

## 🙏 Support

For issues or questions, please refer to DOCUMENTATION.md or create an issue in your repository.

---

**Built with ❤️ using Astro, Tailwind CSS, and TypeScript**
