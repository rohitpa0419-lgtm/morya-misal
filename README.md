# Morya Misal – Website Assets README

## 📁 Project Structure
```
morya-misal/
├── index.html              ← Main website file
├── css/
│   ├── style.css           ← Core styles (colors, layout, components)
│   └── animations.css      ← All animations & micro-interactions
├── js/
│   └── main.js             ← All JavaScript (AOS, Swiper, interactions)
├── images/
│   └── (place your images here)
├── assets/
│   └── (place additional assets here)
└── README.md
```

---

## 🚀 Deployment

### Netlify (Recommended)
1. Drag & drop this entire folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Your site is LIVE instantly!

### Vercel
1. Run `npx vercel` in this folder
2. Follow prompts — site deploys in seconds

### GitHub Pages
1. Push this folder to a GitHub repo
2. Go to Settings > Pages > Deploy from main branch

---

## 🖼️ Replacing Images

The website uses **Unsplash placeholder images** by default.
To use your own images:

1. Place image files in the `/images/` folder
2. In `index.html`, find `src="https://images.unsplash.com/..."` 
3. Replace with `src="images/your-photo.jpg"`

### Recommended Image Sizes
| Use Case | Size |
|---|---|
| Hero background | 1600×900px |
| Dish cards | 600×400px |
| Gallery items | 800×600px |
| About section main | 600×500px |
| Menu images | 800×1000px (portrait) |

---

## 📋 Customization Guide

### Update Phone Number
Search for `+91XXXXXXXXXX` in `index.html` and replace with actual number.

### Update Google Maps Link
Search for `maps.google.com/?q=Morya+Misal` and update coordinates.

### Update Colors
In `css/style.css`, find `:root` and change:
- `--saffron: #FF6B00` → Primary orange
- `--deep-red: #C0392B` → Accent red  
- `--warm-yellow: #F5B800` → Highlight yellow

### Add Menu Images
Replace the two menu card images with actual menu photos:
```html
<div class="menu-card" href="images/menu-page-1.jpg">
  <img src="images/menu-page-1.jpg" alt="Menu Page 1">
```

---

## ✨ Features Included

- ✅ Loading screen with progress bar
- ✅ Sticky animated navbar
- ✅ Parallax hero with particles
- ✅ Counter animation (About section)
- ✅ Scroll-triggered fade animations (AOS)
- ✅ 3D hover tilt on dish cards
- ✅ Review carousel (Swiper.js)
- ✅ Lightbox gallery (GLightbox)
- ✅ Menu fullscreen viewer
- ✅ Google Maps embed
- ✅ Mobile sticky action bar
- ✅ Back-to-top button
- ✅ Smooth scroll
- ✅ Ripple click effects
- ✅ Hero typewriter effect
- ✅ Scroll progress bar
- ✅ SEO meta tags
- ✅ Lazy loading images
- ✅ Fully responsive (mobile-first)

---

## 📞 Support
Website built for Morya Misal, Kalwa, Thane.
For modifications or updates, consult your web developer.
