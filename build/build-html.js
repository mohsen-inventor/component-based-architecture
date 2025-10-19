/**
 * Build HTML from components using posthtml-include
 */
const fs = require('fs');
const path = require('path');
const posthtml = require('posthtml');
const include = require('posthtml-include');
const extend = require('posthtml-extend');

// Configuration
const srcDir = path.join(__dirname, '..', '_pages');
const distDir = path.join(__dirname, '..', 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// Get all page directories (each page is now a folder with index.html)
const pageList = [];
const entries = fs.readdirSync(srcDir, { withFileTypes: true });

entries.forEach(entry => {
    if (entry.isDirectory()) {
        const indexPath = path.join(srcDir, entry.name, 'index.html');
        if (fs.existsSync(indexPath)) {
            pageList.push({
                name: entry.name,
                inputPath: indexPath,
                outputName: entry.name === 'home' ? 'index.html' : `${entry.name}.html`
            });
        }
    } else if (entry.name.endsWith('.html')) {
        // Support old flat structure too
        pageList.push({
            name: entry.name.replace('.html', ''),
            inputPath: path.join(srcDir, entry.name),
            outputName: entry.name
        });
    }
});

console.log(`📦 Building ${pageList.length} page(s)...\n`);

// Process each page
const buildPromises = pageList.map(page => {
    const { inputPath, outputName } = page;
    const outputPath = path.join(distDir, outputName);
    
    // Read the source file
    const html = fs.readFileSync(inputPath, 'utf-8');
    
    // Process with posthtml (order matters: extend first, then include)
    // Use parent directory as root since build scripts are in build/ folder
    const projectRoot = path.join(__dirname, '..');
    
    return posthtml([
        extend({
            root: projectRoot,
            encoding: 'utf-8'
        }),
        include({
            root: projectRoot,
            encoding: 'utf-8'
        })
    ])
    .process(html)
    .then(result => {
        // Write the output
        fs.writeFileSync(outputPath, result.html);
        console.log(`✓ Built: ${page.name} → dist/${outputName}`);
        return page;
    })
    .catch(error => {
        console.error(`✗ Error building ${page}:`, error.message);
        throw error;
    });
});

// Copy assets to dist
function copyAssets() {
    const assetsDir = ['css', 'js', 'images', 'videos'];
    const projectRoot = path.join(__dirname, '..');
    
    assetsDir.forEach(dir => {
        const src = path.join(projectRoot, 'assets', dir);
        const dest = path.join(distDir, dir);
        
        if (fs.existsSync(src)) {
            // Copy recursively (preserves component folders)
            fs.cpSync(src, dest, { recursive: true });
        }
    });
    
    console.log('📦 Copied assets from assets/ to dist/\n');
}

// Wait for all builds to complete
Promise.all(buildPromises)
    .then(() => {
        copyAssets();
        console.log('✨ Build complete!\n');
    })
    .catch(error => {
        console.error('\n❌ Build failed:', error.message);
        process.exit(1);
    });

