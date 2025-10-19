# 🧪 Testing Live Reload

## ✅ Server is Running

Your development server is now active with:
- ✅ **Chokidar** - Reliable file watcher (better than native fs.watch)
- ✅ **Browser-sync** - Improved configuration with proper debouncing
- ✅ **Build queue** - Prevents duplicate builds

## 🔬 How to Test Live Reload

### Test 1: HTML Changes (Component)
1. **Open** `_components/home/hero/hero.html`
2. **Change** the headline text (line ~10)
3. **Save** the file (`Ctrl+S`)
4. **Watch**:
   - Terminal shows: `🔨 Building...` → `✅ Build complete!`
   - Browser-sync logs: `🔄 Browser-sync: index.html changed`
   - Browser **automatically refreshes**

### Test 2: SCSS Changes
1. **Open** `_components/_shared/search-modal/search-modal.scss`
2. **Change** a style (e.g., change background opacity on line ~27)
3. **Save** the file
4. **Watch**:
   - Terminal shows build logs
   - Browser **injects CSS** without full page reload (faster!)
   - Search modal reflects changes immediately

### Test 3: Shared Component HTML
1. **Open** `_components/_shared/site-header/site-header.html`
2. **Change** some text (e.g., nav item)
3. **Save** the file
4. **Watch**: Same rebuild → refresh cycle

## 📊 What You Should See in Terminal

```
🚀 Starting development server...

📦 Building all files...
Building Global bundle...
✓ Added CSS: shared/search-modal
✓ Added JS:  shared/search-modal
...
✅ Initial build complete!

👀 Starting watch mode...
   ✓ Watching HTML files
   ✓ Watching SCSS files
   ✓ Watching JS files

✨ Watch mode active! Edit files and see them rebuild automatically.

🌐 Starting browser-sync...
[BS] Access URLs:
 --------------------------------------
       Local: http://localhost:3000
    External: http://192.168.1.2:3000
 --------------------------------------
          UI: http://localhost:3001
 UI External: http://192.168.1.2:3001
 --------------------------------------
[BS] Serving files from: dist
[BS] Watching files...
```

**Then when you edit a file:**

```
🔨 [8:50:44 PM] Building...
   Changed: _components/home/hero/hero.html
✓ Built: home → dist/index.html
✅ [8:50:44 PM] Build complete! Browser will refresh...

[BS] 🔄 Browser-sync: index.html changed
[BS] Reloading Browsers...
```

## 🎯 Expected Behavior

| File Type | Build Target | Browser Action | Speed |
|-----------|-------------|----------------|-------|
| **HTML** | `dist/index.html` | Full page reload | ~1-2s |
| **SCSS** | `dist/css/*.min.css` | CSS injection (no reload) | <1s |
| **JS** | `dist/js/*.min.js` | Full page reload | ~1-2s |

## 🐛 Troubleshooting Live Reload

### Changes Not Showing?

**Check 1: Is watch running?**
- Look for `✨ Watch mode active!` in terminal
- If not, restart: `Ctrl+C` then `npm start`

**Check 2: Did the build complete?**
- Look for `✅ Build complete!` after saving
- If you see errors, fix the syntax issue in your file

**Check 3: Did browser-sync detect the change?**
- Look for `[BS] 🔄 Browser-sync: ... changed`
- If not, check browser-sync is running (should see `[BS] Watching files...`)

**Check 4: Browser cache**
- Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Or open DevTools → Network tab → Disable cache

### Build Errors?

**SCSS Errors:**
- Check for syntax errors (missing semicolons, braces)
- Check for typos in variable names
- Look at the line number in the error message

**HTML Errors:**
- Check for unclosed tags
- Check for invalid PostHTML syntax

**JS Errors:**
- Check for syntax errors
- Make sure you're not using arrow functions if targeting old browsers

### Still Not Working?

**Nuclear Option:**
1. Stop the dev server (`Ctrl+C`)
2. Delete `dist/` folder
3. Run `npm run build`
4. Run `npm start`

## 💡 Pro Tips

1. **Keep terminal visible** - You'll see exactly what's happening
2. **CSS changes are instant** - Browser-sync injects CSS without reload
3. **Multiple saves = One build** - Build queue prevents duplicate builds
4. **Check browser-sync UI** - Visit http://localhost:3001 for advanced options

## 🎬 Quick Demo Test

Run this test to verify everything works:

1. **Start dev server:**
   ```bash
   npm start
   ```

2. **Open browser** to http://localhost:3000

3. **Edit** `_components/home/hero/hero.html`
   - Change line ~10: `<h1 class="hero__headline">TEST - Design and build with ease.</h1>`
   - **Save**

4. **Watch terminal** - Should see build → complete → reload

5. **Watch browser** - Should refresh and show "TEST - Design..."

6. **Success!** 🎉 Live reload is working!

---

**Note:** The dev server window must stay open. Don't close it while coding!

