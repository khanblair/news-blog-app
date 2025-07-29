# Right Media Theme System

## Overview
This document outlines the comprehensive theming system for Right Media, ensuring consistency across all components and seamless theme switching between light and dark modes.

## ✅ Implementation Status
**COMPLETED**: All blue colors have been successfully replaced with brand navy-blue and maroon colors across the entire application. Theme switching is now fully functional on all components.

### Updated Components:
- ✅ Footer: Complete theme switching with brand colors
- ✅ Navbar: Already had proper theming
- ✅ Cards: Transition effects and theme support
- ✅ Featured Articles: Brand colors and dark mode
- ✅ Article Placeholder: Navy-blue icon colors
- ✅ Reporter Pages: Pitches, dashboard, articles, create
- ✅ Admin Pages: Users page with proper role colors
- ✅ Button Component: Brand color variants
- ✅ Input Component: Dark mode focus states

## Brand Colors

### Primary Colors
- **Navy Blue**: `#001F54` (`navy-blue`)
  - Shades: `navy-blue-50` to `navy-blue-900`
  - Usage: Primary brand color, active states, main CTAs
- **Maroon**: `#800000` (`maroon`)
  - Shades: `maroon-50` to `maroon-900`  
  - Usage: Secondary brand color, accents, dark theme primary

### Usage Guidelines
- Use `navy-blue` for primary elements in light theme
- Use `maroon` for primary elements in dark theme
- Gradients: `from-navy-blue to-maroon` for brand elements

## Theme Pattern Standards

### Backgrounds
```css
/* Light Theme */
bg-white
bg-gray-50 (subtle backgrounds)
bg-gray-100 (cards, sections)

/* Dark Theme */
dark:bg-gray-900
dark:bg-gray-800 (cards, sections)
dark:bg-gray-950 (deepest backgrounds)
```

### Text Colors
```css
/* Primary Text */
text-gray-900 dark:text-white

/* Secondary Text */
text-gray-600 dark:text-gray-300

/* Muted Text */
text-gray-500 dark:text-gray-400

/* Brand Text */
text-navy-blue dark:text-navy-blue-300
```

### Borders
```css
/* Subtle Borders */
border-gray-200 dark:border-gray-800

/* Prominent Borders */
border-gray-300 dark:border-gray-700

/* Active/Focus Borders */
border-navy-blue dark:border-navy-blue-400
```

### Interactive States

#### Hover States
```css
/* Buttons */
hover:bg-navy-blue hover:text-white
dark:hover:bg-maroon dark:hover:text-white

/* Links */
hover:text-navy-blue dark:hover:text-white

/* Cards/Surfaces */
hover:bg-gray-50 dark:hover:bg-gray-800
```

#### Active States
```css
/* Navigation */
bg-navy-blue text-white dark:bg-maroon

/* Buttons */
bg-gradient-to-r from-navy-blue-600 to-maroon-600
hover:from-navy-blue-700 hover:to-maroon-700
```

### Shadows
```css
/* Light Theme */
shadow-sm, shadow-md, shadow-lg

/* Dark Theme - Use borders instead */
dark:border dark:border-gray-800
```

## Component-Specific Patterns

### Cards
```jsx
<Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 transition-colors duration-300">
  <CardHeader>
    <CardTitle className="text-gray-900 dark:text-white">Title</CardTitle>
    <CardDescription className="text-gray-600 dark:text-gray-300">Description</CardDescription>
  </CardHeader>
</Card>
```

### Navigation
```jsx
<nav className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
  {/* Active item */}
  <div className="bg-navy-blue text-white dark:bg-maroon">Active</div>
  
  {/* Hover item */}
  <div className="text-gray-700 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800">
    Hover
  </div>
</nav>
```

### Footer
```jsx
<footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white transition-colors duration-300">
  {/* Content with proper theme-aware styling */}
</footer>
```

### Forms
```jsx
<Input className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-navy-blue-400 focus:ring-navy-blue-400/20" />

<Button className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white">
  Submit
</Button>
```

## Implementation Checklist

### ✅ Completed Components
- [x] Navbar - Full theme support with brand colors
- [x] Footer - Complete theme switching implementation
- [x] Card components - Theme-aware styling
- [x] Button components - Brand color integration

### 🔄 Components to Update
- [ ] Featured articles section
- [ ] Hero component gradients
- [ ] Form components
- [ ] Modal/Dialog components
- [ ] Admin dashboard components
- [ ] Reporter dashboard components

## Best Practices

1. **Always use transition classes**: `transition-colors duration-300`
2. **Test both themes**: Ensure readability in both light and dark modes
3. **Use semantic color names**: Prefer `text-gray-600 dark:text-gray-300` over specific hex codes
4. **Maintain contrast ratios**: Ensure WCAG compliance in both themes
5. **Consistent hover states**: Follow the established pattern for interactive elements

## Brand Gradient Usage

### Primary Gradients
```css
/* Brand gradient */
bg-gradient-to-r from-navy-blue-600 to-maroon-600

/* Text gradient */
bg-gradient-to-r from-gray-900 to-navy-blue dark:from-white dark:to-navy-blue-200 bg-clip-text text-transparent
```

### Background Effects
```css
/* Subtle brand radial */
bg-[radial-gradient(circle_at_50%_50%,rgba(0,31,84,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(0,31,84,0.2),transparent_50%)]

/* Border accents */
bg-gradient-to-r from-transparent via-navy-blue/30 dark:via-navy-blue/50 to-transparent
```

## Usage Examples

### Theme-Aware Section
```jsx
function Section() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Section Title
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Section content with proper theme support.
        </p>
      </div>
    </section>
  );
}
```

### Interactive Card
```jsx
function InteractiveCard() {
  return (
    <Card className="hover:shadow-lg dark:hover:shadow-none dark:hover:border-gray-700 cursor-pointer group transition-all duration-300">
      <CardHeader>
        <CardTitle className="group-hover:text-navy-blue dark:group-hover:text-navy-blue-300">
          Card Title
        </CardTitle>
      </CardHeader>
    </Card>
  );
}
```
