/**
 * Watch HTML files and rebuild on changes
 */
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const watchDirs = [
    path.join(__dirname, '..', '_components'),
    path.join(__dirname, '..', '_pages'),
    path.join(__dirname, '..', '_layouts')
];

console.log('👀 Watching HTML files for changes...\n');

// Watch all directories
watchDirs.forEach(dir => {
fs.watch(dir, { recursive: true }, (eventType, filename) => {
    if (filename && filename.endsWith('.html')) {
        console.log(`\n🔄 Detected change: ${filename}`);
        console.log('📦 Rebuilding...\n');
        
        exec('npm run build:html', (error, stdout, stderr) => {
            if (error) {
                console.error(`❌ Error: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`⚠️  Warning: ${stderr}`);
            }
            console.log(stdout);
            console.log('✅ Ready! Watching for changes...\n');
        });
    }
});
});

console.log('✅ Ready! Watching for changes...\n');

