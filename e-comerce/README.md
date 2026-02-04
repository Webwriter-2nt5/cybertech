# CYBERTECH - Premium Gaming Hardware E-Commerce Demo

A modern, aesthetic, dark-theme e-commerce website showcasing high-quality web design and development skills. This is a **portfolio/demo project** — not for real transactions.

![CYBERTECH](https://img.shields.io/badge/Status-Demo%20Project-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🎯 Project Overview

CYBERTECH is a premium e-commerce platform focused on computer hardware and gaming accessories. The project demonstrates modern web development practices, premium UI/UX design, and interactive features.

### Store Focus
- Graphics Cards
- Processors (CPUs)
- Monitors
- Keyboards & Mice
- RAM & Storage
- Cooling Systems
- PC Cases
- Gaming Accessories

## ✨ Features

### Design & Aesthetics
- ✅ **Dark Theme** with neon cyan/purple accents
- ✅ **Light Theme** with professional blue accents
- ✅ **Theme Switcher** with smooth transitions
- ✅ **Glassmorphism** effects and soft shadows
- ✅ **Gradient highlights** throughout the UI
- ✅ **Smooth animations** and hover effects
- ✅ **Fully responsive** layout (desktop + mobile)
- ✅ **Premium typography** (Inter + Outfit fonts)
- ✅ **Micro-interactions** for enhanced UX

### Functionality
- ✅ **Advanced filtering** (brand, price, performance tier, category)
- ✅ **Smart search** with live suggestions
- ✅ **Product comparison** (up to 4 products side-by-side)
- ✅ **Wishlist system** with local storage
- ✅ **Shopping cart** with quantity controls
- ✅ **Product detail pages** with specs tables
- ✅ **Featured builds** and recommended setups
- ✅ **Blog/Tech guides** section
- ✅ **Admin dashboard** mockup
- ✅ **Loading skeletons** for smooth UX
- ✅ **SEO-friendly** structure

### Technical Features
- ✅ Component-based architecture
- ✅ Local storage for cart/wishlist/compare
- ✅ URL parameter support for filters
- ✅ Modular JavaScript with ES6+
- ✅ No framework dependencies (vanilla JS)
- ✅ Performance-optimized
- ✅ Easy to expand and maintain

## 📁 Project Structure

```
e-comerce/
├── index.html              # Home page
├── shop.html               # Products listing with filters
├── product-detail.html     # Individual product page
├── categories.html         # Category browse page
├── compare.html            # Product comparison
├── wishlist.html           # Saved products
├── cart.html               # Shopping cart
├── about.html              # About page
├── contact.html            # Contact form
├── blog.html               # Tech guides/blog
├── admin.html              # Admin dashboard mockup
│
├── css/
│   └── main.css            # Complete design system
│
└── js/
    ├── products.js         # Product database (26+ products)
    ├── utils.js            # Utility functions & app logic
    └── components.js       # Reusable UI components
```

## 🎨 Design System

### Color Palette
- **Primary Neon**: Cyan (#00f0ff)
- **Secondary Neon**: Purple (#a855f7)
- **Accent**: Pink (#ff006e)
- **Backgrounds**: Dark grays (#0a0a0f, #13131a, #1a1a24)
- **Text**: White, light gray, semi-transparent

### Typography
- **Headings**: Outfit (700-900 weight)
- **Body**: Inter (400-800 weight)
- **Premium, clean, modern aesthetic**

### Components
- Glassmorphic cards with backdrop blur
- Gradient overlays and borders
- Glow effects on hover
- Smooth transitions (0.3s ease)
- Loading skeletons for async content

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools or dependencies required!

### Installation

1. Clone or download the repository
2. Open `index.html` in your browser
3. That's it! No build process needed.

### Running Locally

Simply open any HTML file in your browser:

```bash
# Option 1: Direct open
start index.html

# Option 2: Use a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000

# Option 3: VS Code Live Server
# Install "Live Server" extension and click "Go Live"
```

## 📄 Pages Overview

| Page | Description | Features |
|------|-------------|----------|
| **Home** | Landing page with hero, categories, featured products | Stats, builds, blog preview, newsletter |
| **Shop** | Product listing with filters | Advanced filters, sorting, URL params |
| **Product Detail** | Individual product view | Image gallery, specs table, related products |
| **Categories** | Browse by category | All 10 categories with counts |
| **Compare** | Side-by-side comparison | Up to 4 products, spec comparison |
| **Wishlist** | Saved favorite products | Persistent storage, quick actions |
| **Cart** | Shopping cart | Quantity controls, order summary |
| **About** | Company information | Mission, values, stats |
| **Contact** | Contact form | FAQ, business hours, contact info |
| **Blog** | Tech guides and reviews | Article cards, categories |
| **Admin** | Dashboard mockup | Stats, orders, inventory |

## 🛠️ Customization

### Adding Products
Edit `js/products.js` and add new product objects:

```javascript
{
  id: 'unique-id',
  name: 'Product Name',
  category: 'Category',
  brand: 'Brand',
  price: 299.99,
  originalPrice: 349.99, // optional
  image: 'image-url',
  rating: 4.8,
  reviews: 150,
  badge: 'new', // 'new', 'sale', 'hot', or null
  inStock: true,
  specs: {
    key: 'value'
  },
  tags: ['Tag1', 'Tag2'],
  description: 'Product description',
  performance: 'extreme', // 'extreme', 'high', 'medium', 'entry'
  featured: true
}
```

### Modifying Colors
Edit CSS custom properties in `css/main.css`:

```css
:root {
  --neon-cyan: #00f0ff;
  --neon-purple: #a855f7;
  /* ... customize colors */
}
```

### Adding Pages
1. Create new HTML file
2. Include required scripts and CSS
3. Use existing components from `js/components.js`
4. Add navigation link in header component

## 🎯 Use Cases

This project is perfect for:
- **Portfolio showcase** of web development skills
- **Learning modern CSS** techniques (glassmorphism, gradients, animations)
- **E-commerce template** for similar projects
- **Design inspiration** for dark-themed websites
- **Component library** reference

## 📱 Responsive Design

- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adjusted grids (3-column → 2-column)
- **Mobile**: Single column, hamburger menu, optimized touch targets

## ⚡ Performance

- Vanilla JavaScript (no framework overhead)
- CSS-only animations (GPU accelerated)
- Lazy loading ready
- Optimized selectors
- Debounced search
- Efficient local storage usage

## 🔒 Data Storage

All user data (cart, wishlist, comparison) is stored in browser `localStorage`:
- Persists across sessions
- No server required
- Privacy-friendly (client-side only)

## 🎨 Design Inspiration

**Style Keywords**: Futuristic, premium, tech, gaming, cyber, clean, high-contrast, elegant

**Inspiration Sources**:
- Modern gaming websites
- Tech product showcases
- Premium e-commerce platforms
- Cyberpunk aesthetics

## 📝 Notes

### Demo Mode Notice
This is a **portfolio demonstration project**. Key points:
- No real transactions are processed
- All products and data are fictional/demo
- Checkout is simulated
- Contact form doesn't send emails
- Admin dashboard shows mock data

### Browser Support
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 Contributing

This is a demo project, but feel free to:
- Fork and customize for your own use
- Use components in your projects
- Learn from the code structure
- Provide feedback or suggestions

## 📜 License

This project is created as a portfolio demonstration. Feel free to use the code for learning and personal projects.

## 👨‍💻 Developer

Created as a showcase of modern web development skills, demonstrating:
- Clean, semantic HTML5
- Advanced CSS3 (custom properties, gradients, animations)
- Vanilla JavaScript (ES6+)
- Component-based architecture
- Responsive design principles
- UI/UX best practices

---

**Built with ❤️ for the gaming community**

*Last updated: January 2024*
