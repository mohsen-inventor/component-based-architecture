/**
 * Build Page-Specific Bundles
 * Creates CSS and JS bundles for each page with only the components it needs
 */
const fs = require('fs');
const path = require('path');
const sass = require('sass');

const componentsDir = path.join(__dirname, '..', '_components');
const cssOutputDir = path.join(__dirname, '..', 'dist/css/pages');
const jsOutputDir = path.join(__dirname, '..', 'dist/js/pages');

// Ensure output directories exist
[cssOutputDir, jsOutputDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Define page configurations
// Components are now organized by page: components/[page]/[component-name]
const pageConfigs = {
    home: {
        components: ['home/hero', 'home/services', 'home/solutions', 'home/process']
    },
    about: {
        components: ['home/hero'] // Reuse hero from home, add about-specific later
    },
    services: {
        components: ['home/hero', 'home/services'] // Reuse from home
    }
};

console.log('\n📦 Building page-specific bundles...\n');

// Build bundles for each page
Object.entries(pageConfigs).forEach(([pageName, config]) => {
    console.log(`Building ${pageName} page bundle...`);
    
    // Collect CSS from all components used on this page
    let combinedCSS = '';
    let combinedJS = '';
    
    config.components.forEach(componentName => {
        const componentDir = path.join(componentsDir, componentName);
        const componentBaseName = path.basename(componentName); // Extract component name from path
        const cssFile = path.join(componentDir, `${componentBaseName}.scss`);
        const jsFile = path.join(componentDir, `${componentBaseName}.js`);
        
        // Add CSS
        if (fs.existsSync(cssFile)) {
            try {
                const result = sass.compile(cssFile, {
                    style: 'compressed',
                    loadPaths: [path.join(__dirname, '..')]
                });
                combinedCSS += result.css + '\n';
                console.log(`  ✓ Added CSS: ${componentName}`);
            } catch (error) {
                console.error(`  ✗ CSS Error in ${componentName}:`, error.message);
            }
        }
        
        // Add JS
        if (fs.existsSync(jsFile)) {
            const js = fs.readFileSync(jsFile, 'utf-8');
            combinedJS += js + '\n';
            console.log(`  ✓ Added JS:  ${componentName}`);
        }
    });
    
    // Write page CSS bundle
    if (combinedCSS) {
        const cssPath = path.join(cssOutputDir, `${pageName}.min.css`);
        fs.writeFileSync(cssPath, combinedCSS);
        console.log(`  → Generated: pages/${pageName}.min.css (${(combinedCSS.length / 1024).toFixed(1)}KB)`);
    }
    
    // Write page JS bundle
    if (combinedJS) {
        const jsPath = path.join(jsOutputDir, `${pageName}.min.js`);
        fs.writeFileSync(jsPath, combinedJS);
        console.log(`  → Generated: pages/${pageName}.min.js (${(combinedJS.length / 1024).toFixed(1)}KB)`);
    }
    
    console.log();
});

console.log('✨ Page bundles complete!\n');

