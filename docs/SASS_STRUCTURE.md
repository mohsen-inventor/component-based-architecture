# Sass Structure with Centralized Index

## Overview
The Sass files are now organized with a centralized index system using absolute paths from the project root, eliminating complex relative path navigation.

---

## 📁 Sass Folder Structure

```
_sass/
├── global.scss         ← Main entry point (no underscore)
├── index.scss          ← Central export (no underscore)
├── _variables.scss     ← Variables partial (underscore = imported)
├── _mixins.scss        ← Mixins partial (underscore = imported)
└── _base.scss          ← Base styles partial (underscore = imported)
```

### Naming Convention (Sass Standard)
**Files WITHOUT underscores:**
- `global.scss` - Main stylesheet entry point (compiled directly)
- `index.scss` - Module export/forwarding file (used as import path)

**Files WITH underscores (`_`):**
- `_variables.scss` - Partial (never compiled directly, only imported)
- `_mixins.scss` - Partial (never compiled directly, only imported)
- `_base.scss` - Partial (never compiled directly, only imported)

**Why this convention?**
- Sass partials (files starting with `_`) are never compiled to CSS on their own
- They must be imported by another file
- Main files without `_` can be compiled directly
- This is the standard Sass naming convention

---

## 🎯 How It Works

### 1. **Centralized Index (`index.scss`)**

```scss
// _sass/index.scss
// Central export point for Sass configuration

@forward '_variables';
@forward '_mixins';

// Note: '_base' is NOT forwarded here
// It contains actual CSS and should only be imported in global.scss
```

**Why separate?**
- `variables` and `mixins` = Configuration (safe to import anywhere)
- `base` = Actual CSS rules (only import once in global.scss)

---

### 2. **Component Usage - Absolute Paths**

All component SCSS files now use **absolute paths** from project root:

```scss
// _components/home/hero/hero.scss
@use '_sass' as *;

.hero {
  background: $bg-dark;        // From variables
  @include flex-center;         // From mixins
  padding: $spacing-xl;
}
```

**Before (relative paths):**
```scss
@use '../../../_sass/variables' as *;
@use '../../../_sass/mixins' as *;
```

**After (absolute paths):**
```scss
@use '_sass' as *;
```

**Benefits:**
- ✅ No complex relative paths (`../../../`)
- ✅ Same import regardless of file depth
- ✅ Easy to move components around
- ✅ Cleaner, more maintainable code

---

## 🛠️ Build Configuration

### NPM Scripts (package.json)
```json
{
  "scripts": {
    "build:css": "sass --load-path=. _sass/global.scss ...",
    "watch:css": "sass --load-path=. --watch _sass/global.scss:..."
  }
}
```

**`--load-path=.`** tells Sass to treat the project root as a module path.

### Build Scripts (Node.js)
```javascript
// build/build-global.js, build/build-pages.js
const result = sass.compile(cssFile, {
    style: 'compressed',
    loadPaths: [path.join(__dirname, '..')]  // Project root
});
```

This allows Sass to resolve `@use '_sass'` from anywhere.

---

## 📝 Usage Patterns

### Pattern 1: Component Styles
**Use when:** Creating component-specific styles

```scss
// _components/[page]/[component]/[component].scss
@use '_sass' as *;

.component {
  color: $primary-color;
  @include transition;
}
```

### Pattern 2: Global Styles
**Use when:** Creating the main global stylesheet

```scss
// _sass/global.scss
@use '_sass/_variables' as *;
@use '_sass/_mixins' as *;
@use '_sass/_base' as *;      // Import base once

// Font imports, etc.
```

### Pattern 3: Sass Config Files (Partials)
**Use when:** One Sass config file needs another

```scss
// _sass/_mixins.scss
@use '_sass/_variables' as *;

@mixin custom-mixin {
  color: $primary-color;  // Use variables
}
```

```scss
// _sass/_base.scss
@use '_sass/_variables' as *;
@use '_sass/_mixins' as *;

body {
  color: $text-color;
  @include body-text;
}
```

---

## 🎨 What Each File Contains

### `_variables.scss`
- Colors (`$primary-color`, `$secondary-color`)
- Typography (`$font-primary`, `$font-size-*`)
- Spacing (`$spacing-sm`, `$spacing-md`, `$spacing-lg`)
- Z-indexes (`$z-index-modal`, `$z-index-fixed`)
- Breakpoints (`$breakpoint-sm`, `$breakpoint-md`)

### `_mixins.scss`
- Responsive breakpoints (`respond-to`, `respond-to-max`)
- Layout utilities (`flex-center`, `container`)
- Typography (`heading-style`, `body-text`)
- Animations (`transition`)
- Requires `_variables.scss` for breakpoint values

### `_base.scss`
- CSS Reset
- Base HTML element styles
- Typography defaults
- Utility classes
- Contains actual CSS (not just configuration)

### `global.scss` (Main File)
- Main entry point for global styles
- Imports configuration partials and base
- Adds font imports
- Only base styles, no component styles
- Can be compiled directly (no underscore)

### `index.scss` (Module Export)
- Central export point for component imports
- Forwards only `_variables` and `_mixins`
- Does NOT forward `_base` (to avoid duplication)
- Used when components do `@use '_sass' as *;`

---

## 🚀 Benefits of This Structure

### 1. **Simplified Imports**
```scss
// Old way
@use '../../../_sass/variables' as *;
@use '../../../_sass/mixins' as *;

// New way
@use '_sass' as *;
```

### 2. **Location Independent**
Move components anywhere without changing imports:
```
_components/home/hero/          → @use '_sass' as *;
_components/about/hero/         → @use '_sass' as *;
_components/shared/card/        → @use '_sass' as *;
```

### 3. **No Duplication**
The `index.scss` only forwards `_variables` and `_mixins`, preventing `_base.scss` styles from being duplicated in every component bundle.

### 4. **Maintainable**
- Single source of truth for configuration
- Easy to add new variables or mixins
- Clear separation of concerns

### 5. **Bundle Optimization**
**Before optimization (including base in index):**
- global.min.css: 14.6KB
- pages/home.min.css: 38.2KB

**After optimization (excluding base from index):**
- global.min.css: 5.8KB ✅
- pages/home.min.css: 20.6KB ✅

---

## 📊 Import Flow

```
Component SCSS
    ↓
@use '_sass'
    ↓
_sass/index.scss
    ↓
├─ @forward '_variables'  → _sass/_variables.scss
└─ @forward '_mixins'     → _sass/_mixins.scss
                                ↓
                          @use '_sass/_variables'
```

**Result:** Component gets access to all variables and mixins with a single import!

---

## ⚠️ Important Notes

1. **Never import `_base.scss` in components**
   - It contains actual CSS rules that would duplicate
   - Only import it once in `global.scss`

2. **Underscore naming convention matters**
   - Files with `_` prefix are partials (never compiled alone)
   - Files without `_` can be compiled directly
   - This is standard Sass convention

3. **Use `@use` not `@import`**
   - `@use` is modern Sass (modules system)
   - `@import` is deprecated and will be removed

4. **The `as *` part is important**
   - Without it: `$sass.primary-color`
   - With it: `$primary-color`

5. **Load paths must be configured**
   - CLI: `--load-path=.`
   - Node: `loadPaths: [projectRoot]`

---

## 🔄 Migration Checklist

If adding a new component:

- [x] Create component folder structure
- [x] Add `@use '_sass' as *;` at the top of SCSS file
- [x] Use variables and mixins directly
- [x] No need for relative paths like `../../../`

If adding a new Sass variable/mixin:

- [x] Add to `_sass/_variables.scss` or `_sass/_mixins.scss`
- [x] It's automatically available to all components via `index.scss`
- [x] No need to update any component files

---

## ✨ Summary

**Old way:**
```scss
@use '../../../_sass/variables' as *;
@use '../../../_sass/mixins' as *;
```

**New way:**
```scss
@use '_sass' as *;
```

**Benefits:**
- ✅ Cleaner code
- ✅ Easier maintenance
- ✅ Better organization
- ✅ Optimal bundle sizes
- ✅ Location independent

---

**🎉 Centralized, clean, and maintainable Sass architecture!**

