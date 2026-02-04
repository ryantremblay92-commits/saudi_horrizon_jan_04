# Website Redesign Plan - Saudi Horizon

## Overview
Complete website redesign based on the reference image to achieve a modern, professional industrial machinery marketplace look with an orange color scheme (similar to Caterpillar equipment brand).

---

## Design Direction

### Color Palette (New)
Based on the reference image's industrial orange theme:
```css
/* New Industrial Orange Palette */
--primary: 25 100% 50%;           /* #FF6B00 - Vibrant Orange */
--primary-foreground: 0 0% 100%;  /* White text on orange */
--primary-hover: 25 95% 45%;      /* Slightly darker for hover */
--secondary: 0 0% 15%;            /* Dark charcoal */
--background: 0 0% 100%;          /* Light background */
--foreground: 0 0% 10%;           /* Dark text */
--accent: 25 85% 60%;             /* Lighter orange accent */
```

### Typography
- **Headings**: Bold, modern sans-serif (Inter or Roboto)
- **Body**: Clean, readable sans-serif
- **Weight**: Strong contrast between headings and body text

---

## Components to Redesign

### 1. Header (`Header.tsx`)
- [ ] Full-width navigation bar with sticky positioning
- [ ] Logo on left with new styling
- [ ] Clean navigation links (Home, Products, Machinery, About, Contact)
- [ ] CTA buttons (Get Quote, Contact Us) in orange
- [ ] Mobile responsive hamburger menu
- [ ] Search bar integration

### 2. Hero Section (`HeroScene.tsx` + Home.tsx)
- [ ] Full-width hero with industrial machinery background image
- [ ] Overlay gradient for text readability
- [ ] Bold headline with orange accent
- [ ] Two CTA buttons (primary orange, secondary outlined)
- [ ] Stats/counter section (Years in Business, Happy Clients, etc.)

### 3. Featured Categories Section
- [ ] Grid layout with icon cards
- [ ] Hover effects with orange accent
- [ ] Category images with overlay text

### 4. Product Cards (`ProductCard.tsx`)
- [ ] Redesign card layout with new styling
- [ ] Product image on top
- [ ] Product name and price clearly visible
- [ ] "Add to Cart" and "Get Quote" buttons
- [ ] Hover lift effect

### 5. Machinery Cards (`MachineryCard.tsx`)
- [ ] Larger cards with equipment images
- [ ] Equipment name, model, specifications
- [ ] "View Details" and "Request Quote" buttons
- [ ] Status badges (Available, In Stock)

### 6. Why Choose Us / Services Section
- [ ] Feature icons with descriptions
- [ ] Clean grid layout
- [ ] Orange accent colors for icons and headings

### 7. Stats Section
- [ ] Background image with overlay
- [ ] Counter animations
- [ ] Large numbers with labels

### 8. Footer (`Footer.tsx`)
- [ ] Multi-column layout
- [ ] Company info and contact
- [ ] Quick links
- [ ] Social media icons
- [ ] Newsletter signup

### 9. Global Styles
- [ ] Update `index.css` with new color palette
- [ ] Update `tailwind.config.js` theme colors
- [ ] Define new button styles
- [ ] Add new animation classes

---

## Implementation Phases

### Phase 1: Foundation
1. Update color palette in `index.css`
2. Update `tailwind.config.js` with new theme
3. Test color changes across all components

### Phase 2: Core Components
1. Redesign Header with new styling
2. Redesign Footer
3. Update Hero section

### Phase 3: Cards and Sections
1. Redesign ProductCard
2. Redesign MachineryCard
3. Update Category section

### Phase 4: Supporting Sections
1. Add Stats section
2. Redesign Why Choose Us section
3. Update Contact section

### Phase 5: Polish
1. Review and refine animations
2. Ensure mobile responsiveness
3. Test all interactive elements

---

## File Changes Summary

| File | Changes |
|------|---------|
| `client/src/index.css` | Update color palette to orange theme |
| `client/tailwind.config.js` | Update theme colors |
| `client/src/components/Header.tsx` | Full redesign |
| `client/src/components/Footer.tsx` | Redesign |
| `client/src/pages/Home.tsx` | Update hero and sections |
| `client/src/components/ProductCard.tsx` | Redesign card |
| `client/src/components/MachineryCard.tsx` | Redesign card |
| `client/src/components/3d/HeroScene.tsx` | Simplify or replace with image |

---

## Reference Image Analysis

The reference image shows:
- ✅ Orange CTA buttons
- ✅ Clean white/dark sections
- ✅ Professional product cards
- ✅ Stats counter section
- ✅ Modern typography
- ✅ Industrial machinery focus
