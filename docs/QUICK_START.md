# 🚀 Quick Start Guide

## One Command to Rule Them All

```bash
npm start
```

That's it! This single command:
- ✅ Builds all your components (HTML, SCSS, JS)
- ✅ Starts watching for file changes  
- ✅ Launches browser-sync with live reload on **http://localhost:3000**
- ✅ Auto-opens your browser

## What You Get

### 📝 Automatic Rebuilding
Edit any file and save - the site rebuilds automatically:
- **SCSS files** → Rebuilds CSS bundles instantly
- **HTML files** → Rebuilds pages
- **JS files** → Rebuilds JS bundles

### 🔄 Live Browser Reload (FIXED & IMPROVED!)
- **HTML component changes** → Automatically rebuild & reload browser
- **SCSS changes** → CSS injection without page reload (instant!)
- **JS changes** → Rebuild & reload browser
- **All file types now properly watched** with chokidar (reliable!)
- **Build debouncing** - Multiple quick saves = one rebuild

### 👀 What's Being Watched
```
_components/          → All your component files
  _shared/           → Shared components (header, search modal, etc.)
    search-modal/
      search-modal.html
      search-modal.scss    ← Edit this, save, see changes!
      search-modal.js
  home/              → Page-specific components
    hero/
    services/
    ...

_sass/               → Global styles
  _variables.scss
  _mixins.scss
  _base.scss
  global.scss

_layouts/            → HTML templates
_pages/              → Page definitions
```

## 📋 Other Commands

| Command | What It Does |
|---------|--------------|
| `npm start` | Start development (recommended) |
| `npm run build` | Build once for production |
| `npm run watch` | Watch files only (no server) |
| `npm run serve` | Serve dist/ only (no build/watch) |

## 🎯 Your Workflow

1. **Start your day:**
   ```bash
   npm start
   ```

2. **Code away:**
   - Edit files in `_components/` or `_sass/`
   - Save and watch browser update automatically
   - Check terminal for build status

3. **End your day:**
   - Press `Ctrl+C` in the terminal to stop
   - That's it!

## ✨ The Glassy Search Modal

Your search modal now has a beautiful glassmorphism effect:
- Blurred backdrop overlay (30px blur + 200% saturation)
- Translucent frosted glass content area
- Enhanced multi-layer shadows
- Gradient inner glow
- Subtle white borders

**To see it:**
1. Open http://localhost:3000
2. Click the search icon (magnifying glass) in the header
3. Enjoy the glassy effect! 🎨

## 🐛 Troubleshooting

**"Port 3000 is already in use"**
- Close any other dev servers you have running
- Or: `npx kill-port 3000`

**"Changes not showing up"**
- Check the terminal - watch process should say "✨ Watch mode active!"
- Look for `✅ Build complete!` message after saving
- Check browser-sync logs for `🔄 Browser-sync: ... changed`
- Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

**"npm start fails"**
- Make sure you ran `npm install` first (to get chokidar)
- Check that you're in the project directory

**Need detailed testing guide?**
- See `TEST_LIVE_RELOAD.md` for comprehensive testing steps

## 📁 Output Files

All built files go to `dist/`:
```
dist/
  index.html           ← Your built page
  css/
    global.min.css     ← Shared components (header, search modal)
    pages/
      home.min.css     ← Page-specific styles
  js/
    global.min.js      ← Shared JavaScript
    pages/
      home.min.js      ← Page-specific JavaScript
  images/              ← Copied from assets/
  videos/              ← Copied from assets/
```

---

**Need more details?** Check `DEV_WORKFLOW.md` for the complete guide.

**Happy coding!** 🎨✨

