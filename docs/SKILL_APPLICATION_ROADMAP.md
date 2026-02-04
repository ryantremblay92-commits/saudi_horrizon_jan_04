# Saudi Horizon Website - Skill Application Implementation Roadmap

## Executive Summary

This roadmap provides a systematic approach to transform the Saudi Horizon website from its current state to a polished, professional industrial machinery marketplace. It prioritizes skill application in a logical sequence, starting with foundational improvements and advancing to sophisticated capabilities.

**Current State**: Functional dark-themed website with 720 ANC products, basic responsiveness, limited animations
**Target State**: Professional industrial marketplace with cohesive design, smooth interactions, and accessibility compliance

---

## Phase 1: Foundation (Week 1)

### Skill 1.1: `visual-design-foundations`
**Priority**: Critical | **Effort**: Medium (4-6 hours) | **Dependencies**: None

#### Website Areas
- Global color system
- Typography hierarchy
- Spacing infrastructure
- Iconography consistency

#### Concrete Improvements

##### 1. Color Palette Implementation
**File**: `client/src/index.css`

Current (gray/yellow):
```css
--primary: 46 100% 50%; /* Yellow */
```

Target (industrial orange per redesign plan):
```css
--primary: 25 100% 50%;           /* #FF6B00 - Vibrant Orange */
--primary-hover: 25 95% 45%;      /* Slightly darker for hover */
--primary-foreground: 0 0% 100%;  /* White text on orange */
--secondary: 0 0% 15%;            /* Dark charcoal */
--accent: 25 85% 60%;            /* Lighter orange accent */
```

**Impact**: Aligns with Caterpillar-style industrial branding, improves visual hierarchy

##### 2. Typography Scale
**File**: `client/src/index.css`

Add semantic font sizes:
```css
:root {
  --font-size-xs: 0.75rem;   /* 12px - captions */
  --font-size-sm: 0.875rem;  /* 14px - body small */
  --font-size-base: 1rem;    /* 16px - body */
  --font-size-lg: 1.125rem;  /* 18px - body large */
  --font-size-xl: 1.25rem;   /* 20px - headings small */
  --font-size-2xl: 1.5rem;   /* 24px - headings */
  --font-size-3xl: 1.875rem; /* 30px - headings large */
  --font-size-4xl: 2.25rem;  /* 36px - hero */
  --font-size-5xl: 3rem;     /* 48px - hero large */
  
  --line-height-tight: 1.2;   /* Headings */
  --line-height-normal: 1.5; /* Body */
  --line-height-relaxed: 1.7; /* Long content */
}
```

**Impact**: Consistent text sizing across all pages

##### 3. Spacing System (8-point grid)
**File**: `client/src/index.css`

```css
:root {
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  --space-20: 5rem;    /* 80px */
  --space-24: 6rem;    /* 96px */
}
```

**Impact**: Consistent vertical rhythm, easier maintenance

##### 4. Iconography System
**Files**: `client/src/components/*.tsx` (all components using icons)

Standardize icon sizes:
```css
.icon-xs { width: 12px; height: 12px; }
.icon-sm { width: 16px; height: 16px; }
.icon-md { width: 20px; height: 20px; }
.icon-lg { width: 24px; height: 24px; }
.icon-xl { width: 32px; height: 32px; }
```

**Impact**: Consistent icon rendering across components

#### Deliverables
- [ ] Updated `index.css` with complete design tokens
- [ ] Color palette applied to all components
- [ ] Typography scale documented
- [ ] Spacing system verified across pages

---

### Skill 1.2: `tailwind-design-system`
**Priority**: Critical | **Effort**: Medium (3-5 hours) | **Dependencies**: `visual-design-foundations`

#### Website Areas
- Tailwind configuration
- Theme extension
- Custom utilities
- Animation utilities

#### Concrete Improvements

##### 1. Tailwind Theme Extension
**File**: `client/tailwind.config.js`

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B00',
          foreground: '#FFFFFF',
          hover: '#E65C00',
          light: '#FF8533',
        },
        secondary: {
          DEFAULT: '#1F2937',
          foreground: '#F9FAFB',
        },
        accent: {
          DEFAULT: '#FFB347',
          foreground: '#1F2937',
        },
        surface: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          800: '#1F2937',
          900: '#111827',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Match CSS custom properties
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.5rem' }],
        '2xl': ['1.5rem', { lineHeight: '1.25rem' }],
        '3xl': ['1.875rem', { lineHeight: '1.2' }],
        '4xl': ['2.25rem', { lineHeight: '1.1' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
      },
      spacing: {
        // Match CSS custom properties
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'card': '0.75rem',
        'button': '0.5rem',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 12px 24px rgba(0, 0, 0, 0.15)',
        'button': '0 4px 6px rgba(255, 107, 0, 0.3)',
      },
    },
  },
}
```

##### 2. Custom Animation Utilities
**File**: `client/src/index.css`

```css
@layer utilities {
  /* Animation keyframes */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  /* Animation classes */
  .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
  .animate-slideInLeft { animation: slideInLeft 0.4s ease-out; }
  .animate-slideInRight { animation: slideInRight 0.4s ease-out; }
  .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
  
  /* Hover lift effect */
  .hover-lift {
    transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
  }
  .hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }

  /* Button interaction styles */
  .btn-primary {
    @apply bg-primary text-primary-foreground font-semibold py-2 px-6 rounded-button transition-all duration-200;
  }
  .btn-primary:hover {
    @apply bg-primary-hover shadow-button;
  }
}
```

**Impact**: Consistent styling, reduced CSS duplication, theme consistency

#### Deliverables
- [ ] Updated `tailwind.config.js` with extended theme
- [ ] Animation utilities available in all components
- [ ] Color classes (`text-primary`, `bg-primary`, etc.) working
- [ ] Shadow utilities applied consistently

---

## Phase 2: Component Enhancement (Week 2)

### Skill 2.1: `interaction-design`
**Priority**: High | **Effort**: High (8-12 hours) | **Dependencies**: Phase 1 complete

#### Website Areas
- Header navigation
- Product cards
- Buttons and CTAs
- Page transitions
- Scroll animations
- Loading states

#### Concrete Improvements

##### 1. Header Microinteractions
**File**: `client/src/components/Header.tsx`

```tsx
import { motion } from 'framer-motion';

// Navigation link animation
const navVariants = {
  hover: { scale: 1.05, color: '#FF6B00' },
  tap: { scale: 0.98 }
};

// Usage in nav links
<motion.button
  variants={navVariants}
  whileHover="hover"
  whileTap="tap"
  className="text-gray-700 hover:text-primary"
>
  Home
</motion.button>
```

**Impact**: Smooth hover feedback, tactile navigation

##### 2. Button Animations
**Files**: All button components

```tsx
// Industrial button with spring physics
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
  className="bg-primary text-white font-bold py-3 px-8 rounded-lg shadow-button"
>
  Request a Quote
</motion.button>
```

**Timing Guidelines**:
| Interaction | Duration | Easing |
|-------------|----------|--------|
| Button hover | 100-150ms | Spring |
| Button tap | 80-100ms | Quick snap |
| Icon change | 200ms | Ease-out |
| Menu open | 250ms | Ease-out |

##### 3. Product Card Interactions
**File**: `client/src/components/ProductCard.tsx`

```tsx
// Enhanced card with tilt effect
<motion.div
  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)" }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  className="bg-white rounded-xl shadow-card overflow-hidden"
>
  {/* Image zoom on hover */}
  <motion.img
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.4 }}
    src={product.image}
    alt={product.name}
    className="w-full h-48 object-cover"
  />
  
  {/* Quick action buttons reveal */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileHover={{ opacity: 1, y: 0 }}
    className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent"
  >
    <Button className="w-full bg-primary">Add to Cart</Button>
  </motion.div>
</motion.div>
```

**Impact**: Engaging product browsing experience, increased click-through

##### 4. Page Transitions
**File**: `client/src/App.tsx`

```tsx
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          {/* ... */}
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
```

**Impact**: Smooth navigation between pages, maintains user context

##### 5. Scroll-Triggered Animations
**File**: `client/src/pages/Home.tsx`

```tsx
import { motion, useScroll, useTransform } from 'framer-motion';

// Hero section with parallax
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <motion.div style={{ y, opacity }} className="relative h-screen">
      {/* Background image with parallax */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(hero-image.jpg)' }}
      />
    </motion.div>
  );
}

// Section reveal animation
function SectionReveal({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
```

**Impact**: Engaging scroll experience, guides user attention

##### 6. Loading States (Skeleton Screens)
**File**: `client/src/components/ui/shimmer.tsx`

```tsx
// Existing shimmer component enhancement
function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden animate-pulse">
      {/* Image placeholder */}
      <div className="h-48 bg-gray-200" />
      
      {/* Text placeholders */}
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-6 bg-gray-200 rounded w-1/4 mt-4" />
      </div>
    </div>
  );
}
```

**Impact**: Perceived performance improvement, reduced bounce rate

##### 7. Toast/Notification System
**File**: `client/src/hooks/useToast.ts`

```tsx
// Enhanced toast with animation
function Toast({ title, message, type = 'info' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.9 }}
      className={`fixed bottom-4 right-4 p-4 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-green-500' : 'bg-primary'
      }`}
    >
      <h4 className="font-bold text-white">{title}</h4>
      <p className="text-white/90">{message}</p>
    </motion.div>
  );
}
```

**Impact**: Clear user feedback, improved UX

#### Deliverables
- [ ] Animated header navigation
- [ ] Interactive product cards with hover effects
- [ ] Smooth page transitions
- [ ] Scroll-triggered section reveals
- [ ] Loading skeleton screens
- [ ] Toast notification system

---

### Skill 2.2: `design-system-patterns`
**Priority**: High | **Effort**: Medium (5-7 hours) | **Dependencies**: Phase 1 complete

#### Website Areas
- Design token hierarchy
- Component variants
- Theme switching
- Documentation

#### Concrete Improvements

##### 1. Token Hierarchy Structure
**File**: `client/src/tokens/index.ts`

```typescript
// Primitive tokens (raw values)
export const primitiveTokens = {
  colors: {
    orange: {
      50: '#FFF3E0',
      100: '#FFE0B2',
      200: '#FFCC80',
      300: '#FFB74D',
      400: '#FFA726',
      500: '#FF6B00', // Primary
      600: '#E65100',
      700: '#BF360C',
      800: '#9A2608',
      900: '#7D1D06',
    },
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      // ... full scale
      900: '#111827',
    },
  },
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    // ... full scale
  },
};

// Semantic tokens (purpose-based)
export const semanticTokens = {
  colors: {
    background: { default: 'var(--gray-50)', dark: 'var(--gray-900)' },
    surface: { default: 'white', dark: 'var(--gray-800)' },
    text: {
      primary: { default: 'var(--gray-900)', dark: 'var(--gray-50)' },
      secondary: { default: 'var(--gray-600)', dark: 'var(--gray-400)' },
    },
    border: { default: 'var(--gray-200)', dark: 'var(--gray-700)' },
    primary: {
      DEFAULT: 'var(--orange-500)',
      hover: 'var(--orange-600)',
      foreground: 'white',
    },
  },
};

// Component tokens (specific usage)
export const componentTokens = {
  button: {
    primary: {
      background: 'var(--color-primary)',
      foreground: 'var(--color-primary-foreground)',
      padding: '0.5rem 1.5rem',
      radius: '0.5rem',
      shadow: '0 4px 6px rgba(255, 107, 0, 0.3)',
    },
  },
  card: {
    background: 'var(--color-surface)',
    radius: '0.75rem',
    shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    shadowHover: '0 20px 40px rgba(0, 0, 0, 0.15)',
  },
};
```

##### 2. Variant System for Components
**File**: `client/src/components/ui/button.tsx`

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover shadow-button',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border-2 border-primary text-primary hover:bg-primary/10',
        ghost: 'hover:bg-primary/10 text-primary',
        destructive: 'bg-red-500 text-white hover:bg-red-600',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}
```

**Impact**: Consistent component API, easy theme updates

##### 3. Dark Mode Support
**File**: `client/src/components/ui/theme-provider.tsx`

```tsx
// Existing theme provider enhancement
export function ThemeProvider({ children }) {
  // Apply semantic tokens based on theme
  useEffect(() => {
    const root = document.documentElement;
    
    // Set data-theme attribute
    root.setAttribute('data-theme', theme);
    
    // Apply semantic tokens
    Object.entries(semanticTokens.colors).forEach(([key, value]) => {
      if (typeof value === 'object' && 'default' in value) {
        root.style.setProperty(`--color-${key}`, value[theme] || value.default);
      }
    });
  }, [theme]);
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

**Impact**: Full dark mode support, easy theme extensions

#### Deliverables
- [ ] Token hierarchy documentation
- [ ] CVA variant system for all components
- [ ] Dark mode with semantic tokens
- [ ] Theme switching infrastructure

---

## Phase 3: Accessibility & Polish (Week 3)

### Skill 3.1: `accessibility-compliance`
**Priority**: Critical | **Effort**: Medium (4-6 hours) | **Dependencies**: Phase 1-2 complete

#### Website Areas
- Color contrast
- Focus states
- Keyboard navigation
- Screen reader support
- Motion preferences

#### Concrete Improvements

##### 1. Color Contrast Audit
**Files**: All CSS files

```css
/* Ensure minimum 4.5:1 contrast for text */
.text-primary { color: var(--gray-900); } /* ✓ Pass */
.text-secondary { color: var(--gray-600); } /* ✓ Pass */

/* Large text minimum 3:1 */
.text-lg.text-secondary { color: var(--gray-700); } /* ✓ Pass */

/* Interactive components minimum 3:1 */
.btn-primary { background: var(--primary); color: white; } /* ✓ Pass */
```

**Tools**: Use webaim.org contrast checker

##### 2. Focus States
**Files**: All interactive components

```css
/* Visible focus indicators */
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Remove default outline, replace with custom */
button:focus:not(:focus-visible) {
  outline: none;
}

button:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}
```

**Impact**: Keyboard users can navigate effectively

##### 3. Skip Links
**File**: `client/src/components/Layout.tsx`

```tsx
function Layout() {
  return (
    <>
      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg z-9999"
      >
        Skip to main content
      </a>
      
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
```

**Impact**: Keyboard users can bypass navigation

##### 4. Reduced Motion Support
**Files**: `client/src/index.css`

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Motion-safe alternative classes */
.motion-safe-fadeIn {
  animation: fadeIn 0.3s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .motion-safe-fadeIn {
    animation: none;
    opacity: 1;
  }
}
```

**Impact**: Users with vestibular disorders have comfortable experience

##### 5. ARIA Labels
**Files**: All components with icons or unclear interactions

```tsx
// Button with icon - needs aria-label
<Button aria-label="Add to cart">
  <ShoppingCart className="w-5 h-5" />
  <span className="sr-only">Add to cart</span>
</Button>

// Navigation - needs landmarks
<nav aria-label="Main navigation">
  <NavigationMenu />
</nav>

// Filter - needs proper labeling
<Select aria-label="Sort products by">
  <SelectItem value="price-low">Price: Low to High</SelectItem>
</Select>
```

**Impact**: Screen reader users understand the interface

##### 6. Error State Accessibility
**Files**: Forms, inputs, validation

```tsx
// Input with error message
<Input
  id="email"
  aria-invalid={!!errors.email}
  aria-describedby={errors.email ? 'email-error' : undefined}
/>
{errors.email && (
  <p id="email-error" role="alert" className="text-red-500 text-sm mt-1">
    {errors.email.message}
  </p>
)}
```

**Impact**: Users with disabilities receive clear error feedback

#### Accessibility Checklist

| Criterion | Current | Target | Priority |
|-----------|---------|--------|----------|
| Color contrast | Partial | 4.5:1 | Critical |
| Focus visible | Minimal | Always | High |
| Keyboard navigation | Partial | Full | High |
| Skip links | None | Present | High |
| Reduced motion | None | Supported | Medium |
| ARIA labels | Partial | Complete | Medium |
| Error identification | Basic | Clear | Medium |

#### Deliverables
- [ ] Color contrast audit and fixes
- [ ] Focus indicators on all interactive elements
- [ ] Skip link for main content
- [ ] Reduced motion support
- [ ] ARIA labels on all components
- [ ] Accessible error states

---

## Phase 4: Advanced Features (Week 4)

### Skill 4.1: `web-component-design`
**Priority**: Medium | **Effort**: High (8-10 hours) | **Dependencies**: Phase 1-2 complete

#### Website Areas
- Reusable component library
- Compound components
- Slot-based composition
- Headless UI patterns

#### Concrete Improvements

##### 1. Reusable Card System
**File**: `client/src/components/ui/card.tsx`

```tsx
import { cn } from '@/lib/utils';

// Compound component pattern
export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-gray-200 bg-white shadow-card transition-all duration-200',
        'hover:shadow-card-hover hover:-translate-y-1',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('p-6 pb-0', className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return <h3 className={cn('text-xl font-semibold text-gray-900', className)} {...props} />;
}

export function CardDescription({ className, ...props }) {
  return <p className={cn('text-sm text-gray-500 mt-1', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return <div className={cn('p-6 pt-0 flex gap-2', className)} {...props} />;
}

// Usage
<Card>
  <CardHeader>
    <CardTitle>Product Name</CardTitle>
    <CardDescription>Category</CardDescription>
  </CardHeader>
  <CardContent>
    <img src="product.jpg" alt="Product" />
    <p className="mt-4">Description</p>
  </CardContent>
  <CardFooter>
    <Button>Add to Cart</Button>
  </CardFooter>
</Card>
```

##### 2. Accordion Component (Headless UI Pattern)
**File**: `client/src/components/ui/accordion.tsx`

```tsx
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn('border-b', className)} {...props} />
));

const AccordionTrigger = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header ref={ref}>
    <AccordionPrimitive.Trigger
      className={cn(
        'flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline',
        '[&[data-state=open]>svg]:rotate-180',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));

const AccordionContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn('pb-4 pt-0', className)}>{children}</div>
  </AccordionPrimitive.Content>
));

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
```

##### 3. Slot-Based Layout Component
**File**: `client/src/components/ui/layout.tsx`

```tsx
interface StackProps {
  children: React.ReactNode;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  direction?: 'row' | 'column';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  className?: string;
}

const gapMap = {
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

export function Stack({
  children,
  gap = 'md',
  direction = 'column',
  align,
  justify,
  className,
}: StackProps) {
  return (
    <div
      className={cn(
        'flex',
        direction === 'column' ? 'flex-col' : 'flex-row',
        gapMap[gap],
        align && `items-${align}`,
        justify && `justify-${justify}`,
        className
      )}
    >
      {children}
    </div>
  );
}
```

**Impact**: Consistent layouts, reduced CSS duplication

#### Deliverables
- [ ] Compound component library (Card, Accordion, etc.)
- [ ] Slot-based layout components
- [ ] Headless UI integrations
- [ ] Component documentation

---

### Skill 4.2: `responsive-design`
**Priority**: Medium | **Effort**: Medium (5-7 hours) | **Dependencies**: Phase 1 complete

#### Website Areas
- Container queries
- Fluid typography
- Advanced breakpoints
- Mobile optimizations

#### Concrete Improvements

##### 1. Container Queries
**File**: `client/src/index.css`

```css
@supports (container-type: inline-size) {
  .card-grid {
    container-type: inline-size;
    container-name: card;
  }
}

@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 200px 1fr;
  }
}

@container card (min-width: 600px) {
  .card {
    grid-template-columns: 250px 1fr;
  }
}
```

##### 2. Fluid Typography
**File**: `client/src/index.css`

```css
/* Clamp-based fluid typography */
h1 {
  font-size: clamp(2rem, 5vw + 1rem, 4rem);
  line-height: 1.1;
}

h2 {
  font-size: clamp(1.5rem, 4vw + 0.75rem, 3rem);
  line-height: 1.2;
}

h3 {
  font-size: clamp(1.25rem, 3vw + 0.5rem, 2rem);
  line-height: 1.3;
}

p {
  font-size: clamp(1rem, 2vw + 0.5rem, 1.125rem);
  line-height: 1.6;
  max-width: 65ch; /* Optimal reading width */
}
```

##### 3. Mobile Navigation Drawer
**File**: `client/src/components/Header.tsx`

```tsx
// Sheet-based mobile navigation
<Sheet>
  <SheetTrigger asChild>
    <Button variant="ghost" size="icon" className="md:hidden">
      <Menu className="h-6 w-6" />
    </Button>
  </SheetTrigger>
  <SheetContent side="left" className="w-80">
    <nav className="flex flex-col gap-4 mt-8">
      <Link to="/" className="text-lg font-medium hover:text-primary">
        Home
      </Link>
      <Link to="/products" className="text-lg font-medium hover:text-primary">
        Products
      </Link>
      {/* ... */}
    </nav>
  </SheetContent>
</Sheet>
```

#### Deliverables
- [ ] Container queries for responsive cards
- [ ] Fluid typography across all pages
- [ ] Enhanced mobile navigation
- [ ] Touch-friendly interactive elements

---

## Skill Application Priority Matrix

| Skill | Priority | Effort | Phase | Dependencies | Impact |
|-------|----------|--------|-------|--------------|--------|
| `visual-design-foundations` | Critical | Medium | 1 | None | Foundation |
| `tailwind-design-system` | Critical | Medium | 1 | visual-design | Foundation |
| `interaction-design` | High | High | 2 | Phase 1 | UX |
| `design-system-patterns` | High | Medium | 2 | Phase 1 | Consistency |
| `accessibility-compliance` | Critical | Medium | 3 | Phase 1-2 | Legal/UX |
| `web-component-design` | Medium | High | 4 | Phase 2 | Maintainability |
| `responsive-design` | Medium | Medium | 4 | Phase 1 | Mobile |

---

## Estimated Timeline

| Week | Phase | Skills | Deliverables |
|------|-------|--------|--------------|
| 1 | Foundation | `visual-design-foundations`, `tailwind-design-system` | Design tokens, theme |
| 2 | Component Enhancement | `interaction-design`, `design-system-patterns` | Animated components, variants |
| 3 | Accessibility | `accessibility-compliance` | WCAG compliance |
| 4 | Advanced | `web-component-design`, `responsive-design` | Component library, mobile |

**Total Estimated Effort**: 35-50 hours

---

## Success Metrics

1. **Design Consistency**: 100% of components use design tokens
2. **Performance**: Page load < 2s, animation FPS > 60
3. **Accessibility**: Lighthouse Accessibility score > 90
4. **Mobile**: Responsive testing pass on iOS/Android
5. **User Satisfaction**: Reduced bounce rate by 20%
