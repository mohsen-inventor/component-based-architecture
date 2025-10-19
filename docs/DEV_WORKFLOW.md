# Development Workflow Guide

## 🚀 Quick Start

### First Time Setup
```bash
npm install
```

### Start Development
```bash
npm start
```
or
```bash
npm run dev
```

**That's it!** This single command will:
1. ✅ Build all components (HTML, SCSS, JS)
2. ✅ Start watching for file changes
3. ✅ Launch browser-sync with live reload
4. ✅ Open your browser automatically

## 📝 What Gets Watched

The dev server automatically watches and rebuilds:

- **HTML files** in `_components/`, `_pages/`, `_layouts/`
  - Changes trigger HTML rebuild
  
- **SCSS files** in `_components/` and `_sass/`
  - Changes trigger CSS bundle rebuild
  
- **JS files** in `_components/`
  - Changes trigger JS bundle rebuild

## 🛠 Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development (same as `npm run dev`) |
| `npm run dev` | Build + Watch + Serve with live reload |
| `npm run build` | Build everything once (production) |
| `npm run watch` | Watch files and rebuild (no server) |
| `npm run serve` | Serve dist/ with browser-sync (no build) |

## 📂 File Structure

```
_components/           ← Edit your component HTML/SCSS/JS here
  _shared/
    search-modal/
      search-modal.html
      search-modal.scss
      search-modal.js
  home/
    hero/
    services/
    ...

_sass/                 ← Global SCSS (base styles, variables)
_layouts/              ← HTML templates
_pages/                ← Page entry points

dist/                  ← Built files (auto-generated)
  index.html
  css/
  js/
  images/
  videos/
```

## 🔄 How It Works

1. **Build Process:**
   - `build-global.js` → Compiles shared components into `dist/css/global.min.css` and `dist/js/global.min.js`
   - `build-pages.js` → Compiles page-specific bundles into `dist/css/pages/` and `dist/js/pages/`
   - `build-html.js` → Assembles HTML from components/layouts into `dist/`

2. **Watch Process:**
   - Monitors all source files
   - Automatically rebuilds when you save changes
   - Debounced to prevent multiple builds

3. **Serve Process:**
   - Browser-sync serves `dist/` folder
   - Watches `dist/**/*` for changes
   - Auto-reloads browser when files change

## 💡 Tips

- **Live reload works automatically** - just save your files!
- **CSS changes** reflect instantly (no full page reload)
- **HTML/JS changes** trigger a page reload
- **All builds are logged** in the terminal

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
# Kill any process on port 3000
npx kill-port 3000
```

**Build errors?**
- Check the terminal output for specific errors
- SCSS errors usually point to the line number
- HTML errors might be from unclosed tags

**Browser-sync not opening?**
- Manually open http://localhost:3000
- Check if port 3000 is available

**Changes not reflecting?**
- Check if watch process is running (you should see "Watching..." in terminal)
- Try hard refresh in browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check terminal for build errors

## 🎯 Recommended Workflow

1. Run `npm start` once at the beginning of your session
2. Edit your files in `_components/` or `_sass/`
3. Save and watch the browser auto-update
4. Press `Ctrl+C` when done to stop the dev server

**Happy coding!** 🎨

