# Right Media - Theme Guide

## Overview
This document outlines the consistent theming system for Right Media's news platform, ensuring cohesive branding and smooth theme switching between light and dark modes.

## Brand Colors

### Primary Colors
- **Navy Blue**: `#001F54` (Custom color: `navy-blue`)
- **Maroon**: `#800000` (Custom color: `maroon`)

### Color Scales
Both colors are available in full scales (50-900) in the Tailwind config:

```css
navy-blue: {
  50: '#e6f1ff',
  100: '#b3d9ff',
  200: '#80c1ff',
  300: '#4da8ff',
  400: '#1a90ff',
  500: '#0078e6',
  600: '#005fb3',
  700: '#004680',
  800: '#002d4d',
  900: '#001F54', // Default
  DEFAULT: '#001F54',
}

maroon: {
  50: '#fff5f5',
  100: '#ffe0e0',
  200: '#ffb3b3',
  300: '#ff8080',
  400: '#ff4d4d',
  500: '#e60000',
  600: '#cc0000',
  700: '#b30000',
  800: '#990000',
  900: '#800000', // Default
  DEFAULT: '#800000',
}
```

## Component Theming Patterns

### Navigation & Active States
```css
/* Active navigation items */
bg-navy-blue text-white dark:bg-maroon

/* Hover states */
hover:text-navy-blue hover:bg-gray-100 
dark:hover:text-white dark:hover:bg-gray-800
```

### Buttons
- **Primary**: `bg-navy-blue hover:bg-navy-blue/90`
- **Secondary**: `bg-maroon hover:bg-maroon/90`
- **Outline**: `border-navy-blue text-navy-blue hover:bg-navy-blue hover:text-white`
- **Dark mode outline**: `dark:border-maroon dark:text-maroon dark:hover:bg-maroon`

### Links & Interactive Elements
```css
/* Links */
text-navy-blue dark:text-maroon

/* Focus states */
focus-visible:ring-navy-blue dark:focus-visible:ring-maroon
```

### Gradients
```css
/* Primary brand gradient */
bg-gradient-to-r from-navy-blue to-maroon

/* Button gradients */
from-navy-blue-600 to-maroon-600 
hover:from-navy-blue-700 hover:to-maroon-700

/* Text gradients */
bg-gradient-to-r from-white to-navy-blue-200 bg-clip-text text-transparent
```

### Category Colors
```css
university: 'from-navy-blue-500 to-navy-blue-700'
regional: 'from-green-500 to-green-700'
national: 'from-maroon-500 to-maroon-700'
world: 'from-purple-500 to-purple-700'
sports: 'from-orange-500 to-orange-700'
jokes: 'from-yellow-500 to-yellow-600'
```

## Updated Components

### ✅ Components Already Using Brand Colors

1. **Navbar** (`components/navbar.js`)
   - Logo gradient: `from-navy-blue to-maroon`
   - Active states: `bg-navy-blue dark:bg-maroon`
   - Hover states follow pattern

2. **Button** (`components/ui/button.js`)
   - Primary: `bg-navy-blue`
   - Secondary: `bg-maroon`
   - Outline variants with brand colors

3. **Card** (`components/ui/card.js`)
   - Base card styling with proper dark mode support

### ✅ Recently Updated Components

1. **Footer** (`components/footer.js`)
   - Social links: Updated Facebook hover to `hover:text-navy-blue`
   - Scroll-to-top button: Updated to brand gradient

2. **Utils** (`lib/utils.js`)
   - Category colors: Changed national from `bg-blue-600` to `bg-maroon`

3. **Safe Image** (`components/safe-image.js`)
   - Category gradients: Updated to use brand colors
   - University: `from-navy-blue-500 to-navy-blue-700`
   - National: `from-maroon-500 to-maroon-700`

## Theme Switching

### Dark Mode Support
All components should follow this pattern:

```css
/* Light mode styles */
text-gray-900 bg-white border-gray-200

/* Dark mode styles */
dark:text-white dark:bg-gray-900 dark:border-gray-800
```

### Brand Color Usage in Dark Mode
```css
/* Primary interactions */
text-navy-blue dark:text-navy-blue-400
bg-navy-blue dark:bg-navy-blue-600

/* Secondary interactions */
text-maroon dark:text-maroon-400
bg-maroon dark:bg-maroon-600
```

## Implementation Guidelines

### DO's
✅ Use `navy-blue` and `maroon` for primary brand elements
✅ Implement proper dark mode variants
✅ Use gradients for prominent UI elements
✅ Follow the established hover/focus patterns
✅ Use semantic color names (navy-blue, maroon)

### DON'Ts
❌ Use generic blue colors (`blue-500`, `blue-600`) for brand elements
❌ Mix different blue shades with navy-blue
❌ Use hardcoded hex colors in components
❌ Forget dark mode variants
❌ Use purple for brand elements (reserve for world news category)

## File Locations

### Core Theme Files
- `/lib/theme.js` - Theme provider and context
- `/tailwind.config.js` - Color definitions and theme configuration
- `/app/globals.css` - Global styles and CSS variables

### Component Files
- `/components/navbar.js` - Navigation theming
- `/components/footer.js` - Footer theming
- `/components/ui/button.js` - Button variants
- `/components/ui/card.js` - Card component
- `/components/safe-image.js` - Image component with category theming
- `/lib/utils.js` - Utility functions including category colors

## Future Considerations

### Theme Expansion
If additional themes are needed:
- Create theme variants in `tailwind.config.js`
- Update `lib/theme.js` to support multiple themes
- Consider using CSS custom properties for dynamic theming

### Accessibility
- Ensure all color combinations meet WCAG contrast requirements
- Test theme switching with screen readers
- Provide high-contrast theme option if needed

### Performance
- Use CSS custom properties for frequently changed values
- Consider preloading theme assets
- Minimize layout shift during theme transitions

## Quick Reference

### Most Common Classes
```css
/* Backgrounds */
bg-navy-blue dark:bg-navy-blue-600
bg-maroon dark:bg-maroon-600

/* Text Colors */
text-navy-blue dark:text-navy-blue-400
text-maroon dark:text-maroon-400

/* Borders */
border-navy-blue dark:border-navy-blue-600
border-maroon dark:border-maroon-600

/* Gradients */
from-navy-blue to-maroon
from-navy-blue-600 to-maroon-600
```

### Theme Toggle
The theme toggle is available via `useTheme()` hook:
```javascript
import { useTheme } from '@/lib/theme';

const { theme, toggleTheme } = useTheme();
```

This theming system provides consistent branding across all components while maintaining excellent UX with smooth theme transitions and proper accessibility support.
