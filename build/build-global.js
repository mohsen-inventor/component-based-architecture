/**
 * Build Global CSS/JS
 * Components used on ALL pages (header, footer, etc.)
 */
const fs = require('fs');
const path = require('path');
const sass = require('sass');

const sharedDir = path.join(__dirname, '..', '_components/_shared');
const cssOutput = path.join(__dirname, '..', 'dist/css/global.min.css');
const jsOutput = path.join(__dirname, '..', 'dist/js/global.min.js');

console.log('\n📦 Building global bundle (shared components)...\n');

// Ensure output directories exist
const cssDir = path.dirname(cssOutput);
const jsDir = path.dirname(jsOutput);
if (!fs.existsSync(cssDir)) fs.mkdirSync(cssDir, { recursive: true });
if (!fs.existsSync(jsDir)) fs.mkdirSync(jsDir, { recursive: true });

let combinedCSS = '';
let combinedJS = '';

// Get all shared components
if (fs.existsSync(sharedDir)) {
    const sharedComponents = fs.readdirSync(sharedDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);
    
    sharedComponents.forEach(componentName => {
        const componentDir = path.join(sharedDir, componentName);
        const cssFile = path.join(componentDir, `${componentName}.scss`);
        const jsFile = path.join(componentDir, `${componentName}.js`);
        
        // Add CSS
        if (fs.existsSync(cssFile)) {
            try {
                const result = sass.compile(cssFile, {
                    style: 'compressed',
                    loadPaths: [path.join(__dirname, '..')]
                });
                combinedCSS += result.css + '\n';
                console.log(`✓ Added CSS: shared/${componentName}`);
            } catch (error) {
                console.error(`✗ CSS Error in ${componentName}:`, error.message);
            }
        }
        
        // Add JS
        if (fs.existsSync(jsFile)) {
            const js = fs.readFileSync(jsFile, 'utf-8');
            combinedJS += js + '\n';
            console.log(`✓ Added JS:  shared/${componentName}`);
        }
    });
}

// Write global CSS
if (combinedCSS) {
    fs.writeFileSync(cssOutput, combinedCSS);
    console.log(`\n→ Generated: global.min.css (${(combinedCSS.length / 1024).toFixed(1)}KB)`);
}

// Write global JS
if (combinedJS) {
    fs.writeFileSync(jsOutput, combinedJS);
    console.log(`→ Generated: global.min.js (${(combinedJS.length / 1024).toFixed(1)}KB)`);
}

console.log('\n✨ Global bundle complete!\n');

