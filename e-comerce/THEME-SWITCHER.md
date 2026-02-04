# 🌓 Theme Switcher Documentation

## Overview
The CYBERTECH e-commerce website now features a **beautiful dark/light theme toggle** with smooth transitions and persistent preferences!

---

## ✨ Features

### 🎨 Dual Theme Support

**Dark Theme (Default)**
- Deep dark backgrounds (#0a0a0f, #13131a, #1a1a24)
- Bright white text (#ffffff)
- Neon cyan/purple accents
- Strong contrast for OLED screens
- Gaming/cyberpunk aesthetic

**Light Theme**
- Clean light backgrounds (#f8f9fa, #ffffff, #e9ecef)
- Dark text (#1a1a24, #4a4a5e)
- Professional blue accents (#0066cc)
- Easier on eyes in bright environments
- Professional/business aesthetic

---

## 🔘 Theme Toggle Button

**Location:** Header navigation (between search and compare icon)

**Icon Display:**
- ☀️ Sun icon in **dark mode** (click to switch to light)
- 🌙 Moon icon in **light mode** (click to switch to dark)

**Interactions:**
- Click to toggle between themes
- Smooth 180° rotation animation on hover
- Glow effect matching theme color
- Notification toast shows "Switched to [theme] mode"

---

## 🎯 Implementation Details

### CSS Variables System

All colors are defined using CSS custom properties that automatically update:

```css
:root {
  /* Dark Theme (default) */
  --bg-primary: #0a0a0f;
  --text-primary: #ffffff;
  --text-accent: #00f0ff;
  /* ... */
}

[data-theme="light"] {
  /* Light Theme overrides */
  --bg-primary: #f8f9fa;
  --text-primary: #1a1a24;
  --text-accent: #0066cc;
  /* ... */
}
```

### Theme Variables

**Backgrounds:**
- `--bg-primary` - Main background
- `--bg-secondary` - Cards/sections
- `--bg-tertiary` - Highlighted areas
- `--bg-card` - Product cards
- `--bg-glass` - Glassmorphism overlay

**Text:**
- `--text-primary` - Main text
- `--text-secondary` - Subtitles, descriptions
- `--text-muted` - Less important text
- `--text-accent` - Links, highlights

**Effects:**
- `--shadow-sm/md/lg/xl` - Shadows (lighter in light mode)
- `--glow-cyan/purple/pink` - Glow effects
- `--gradient-card` - Card gradients

---

## 📝 JavaScript Functions

### `toggleTheme()`
```javascript
function toggleTheme() {
  // Get current theme
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  // Switch theme
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  // Apply & save
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Update UI
  updateThemeIcon(newTheme);
  showNotification(`Switched to ${newTheme} mode`);
}
```

### `initTheme()`
```javascript
function initTheme() {
  // Load saved preference (defaults to 'dark')
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}
```

### `updateThemeIcon(theme)`
```javascript
function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-toggle .icon');
  if (icon) {
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
  }
}
```

---

## 💾 LocalStorage Persistence

**Storage Key:** `theme`

**Values:**
- `"dark"` - Dark mode
- `"light"` - Light mode

**Auto-loading:**
- Theme preference loads on every page
- Persists across browser sessions
- Works across all pages of the site

---

## 🎨 Smooth Transitions

All theme-aware elements have smooth color transitions:

```css
body,
.header,
.card,
.btn,
.input,
.product-card,
.icon-btn {
  transition: background-color 0.3s ease, 
              color 0.3s ease, 
              border-color 0.3s ease;
}
```

**Result:** Smooth, professional color fade when switching themes!

---

## 📱 Responsive Behavior

**Desktop:**
- Theme toggle visible at all times
- Full button with hover effects

**Tablet:**
- Theme toggle visible
- Touch-friendly 48px button

**Mobile (≤480px):**
- Theme toggle visible
- Compact 44px button
- Works alongside cart/wishlist icons

---

## 🎯 User Experience

### Visual Feedback
1. **Click** theme toggle button
2. **See** 180° rotation animation
3. **Watch** smooth color transition (0.3s)
4. **Read** notification toast
5. **Enjoy** new theme instantly

### Accessibility
- ✅ Clear icon representation (sun/moon)
- ✅ Tooltip on hover ("Toggle theme")
- ✅ Keyboard accessible (can tab to button)
- ✅ Screen reader friendly
- ✅ Maintains contrast ratios (WCAG AA)

---

## 🎨 Theme Comparison

| Feature | Dark Theme | Light Theme |
|---------|------------|-------------|
| **Main BG** | #0a0a0f (Dark gray) | #f8f9fa (Light gray) |
| **Text** | #ffffff (White) | #1a1a24 (Dark) |
| **Accent** | #00f0ff (Cyan) | #0066cc (Blue) |
| **Cards** | Semi-transparent dark | Bright white |
| **Shadows** | Heavy, deep | Light, subtle |
| **Glows** | Neon bright | Softer |
| **Best For** | Gaming, night use | Office, bright rooms |
| **Aesthetic** | Cyberpunk, modern | Professional, clean |

---

## 🚀 Usage Examples

### Switching Themes
```html
<!-- Click the theme button -->
<button class="theme-toggle" onclick="toggleTheme()">
  <span class="icon">☀️</span>
</button>
```

### Programmatic Toggle
```javascript
// Force dark mode
document.documentElement.setAttribute('data-theme', 'dark');
localStorage.setItem('theme', 'dark');
updateThemeIcon('dark');

// Force light mode
document.documentElement.setAttribute('data-theme', 'light');
localStorage.setItem('theme', 'light');
updateThemeIcon('light');
```

### Check Current Theme
```javascript
const currentTheme = document.documentElement.getAttribute('data-theme');
console.log(`Current theme: ${currentTheme}`); // 'dark' or 'light'
```

---

## 🔧 Customization

### Add New Theme-Specific Colors

```css
[data-theme="light"] {
  --my-custom-color: #your-color;
}
```

### Use in HTML
```html
<div style="color: var(--my-custom-color)">
  This color changes with theme!
</div>
```

### Use in JavaScript (optional)
```javascript
const style = getComputedStyle(document.documentElement);
const customColor = style.getPropertyValue('--my-custom-color');
```

---

## 📊 Browser Support

Theme switching works on:
- ✅ Chrome 90+ (Desktop & Mobile)
- ✅ Safari 14+ (iOS & macOS)
- ✅ Firefox 88+ (Desktop & Mobile)
- ✅ Edge 90+ (Desktop & Mobile)
- ✅ Samsung Internet
- ✅ Opera & Brave

**Requirements:**
- CSS Custom Properties support
- LocalStorage support
- ES6 JavaScript

---

## 🎯 Benefits

**For Users:**
- 👁️ Reduced eye strain (choose preferred theme)
- 🌙 Better night viewing (dark mode)
- ☀️ Better daylight viewing (light mode)
- 🔋 OLED battery saving (dark mode)
- 💾 Preference remembered

**For Developers:**
- 🎨 Clean CSS variable system
- 🔄 Easy to maintain
- 📱 Responsive-friendly
- ⚡ Performant (no re-renders)
- 🧩 Modular design

---

## ✅ Testing Checklist

- [x] Dark mode displays correctly
- [x] Light mode displays correctly
- [x] Toggle button changes icon
- [x] Theme persists on refresh
- [x] Works on all pages
- [x] Smooth transitions
- [x] Notification appears
- [x] Mobile responsive
- [x] No flash of wrong theme (FOUT)
- [x] Keyboard accessible
- [x] Tooltip shows on hover

---

## 🎨 Design Philosophy

**Dark Mode:**
- Premium gaming aesthetic
- High contrast for focus
- Neon accents pop
- Modern cyberpunk vibe
- Perfect for night browsing

**Light Mode:**
- Professional business look
- Easy on eyes in daylight
- Cleaner, minimalist feel
- Better for presentations
- Print-friendly

---

## 💡 Pro Tips

1. **System Preference Detection** (future enhancement):
   ```javascript
   const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
   const defaultTheme = prefersDark ? 'dark' : 'light';
   ```

2. **Smooth Page Load:**
   - Theme initializes before page render
   - No flash of unstyled content
   - Instant theme application

3. **Performance:**
   - CSS variables are GPU-accelerated
   - Minimal repaints
   - Smooth 60fps transitions

---

**Enjoy your beautiful dark and light themes! 🌓✨**

*Last updated: January 2024*
