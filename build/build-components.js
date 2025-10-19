/**
 * Build Component SCSS and JS
 * Compiles each component's styles and scripts
 */
const fs = require('fs');
const path = require('path');
const sass = require('sass');

const componentsDir = path.join(__dirname, '..', '_components');
const cssOutputDir = path.join(__dirname, '..', 'dist/css/components');
const jsOutputDir = path.join(__dirname, '..', 'dist/js/components');

// Ensure output directories exist
[cssOutputDir, jsOutputDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Get all component directories
const components = fs.readdirSync(componentsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

console.log(`\n📦 Building ${components.length} component(s)...\n`);

let successCount = 0;
let errorCount = 0;

// Process each component
components.forEach(component => {
    const componentDir = path.join(componentsDir, component);
    const scssFile = path.join(componentDir, `${component}.scss`);
    const jsFile = path.join(componentDir, `${component}.js`);
    
    // Build SCSS if exists
    if (fs.existsSync(scssFile)) {
        try {
            const result = sass.compile(scssFile, {
                style: 'compressed',
                loadPaths: [path.join(__dirname, '..')]
            });
            
            const outputPath = path.join(cssOutputDir, `${component}.min.css`);
            fs.writeFileSync(outputPath, result.css);
            console.log(`✓ CSS: ${component}/${component}.scss → components/${component}.min.css`);
            successCount++;
        } catch (error) {
            console.error(`✗ CSS Error in ${component}:`, error.message);
            errorCount++;
        }
    }
    
    // Copy JS if exists
    if (fs.existsSync(jsFile)) {
        try {
            const js = fs.readFileSync(jsFile, 'utf-8');
            const outputPath = path.join(jsOutputDir, `${component}.js`);
            fs.writeFileSync(outputPath, js);
            console.log(`✓ JS:  ${component}/${component}.js → components/${component}.js`);
            successCount++;
        } catch (error) {
            console.error(`✗ JS Error in ${component}:`, error.message);
            errorCount++;
        }
    }
});

console.log(`\n✨ Component build complete!`);
console.log(`   Success: ${successCount}`);
if (errorCount > 0) {
    console.log(`   Errors: ${errorCount}`);
}
console.log();

