/**
 * Standalone Browser-Sync Starter
 * Ensures browser-sync properly injects its script
 */
const browserSync = require('browser-sync').create();

console.log('🌐 Starting browser-sync with proper injection...\n');

browserSync.init({
  server: {
    baseDir: './dist',
    index: 'index.html'
  },
  port: 3000,
  ui: {
    port: 3001
  },
  files: ['dist/**/*.html', 'dist/**/*.css', 'dist/**/*.js'],
  watchOptions: {
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: 300,
      pollInterval: 100
    }
  },
  open: true,
  notify: true,
  logLevel: 'info',
  logPrefix: 'BS',
  reloadDelay: 500,
  reloadDebounce: 500,
  injectChanges: true,
  // Force snippet injection
  snippet: true,
  ghost: false
}, (err, bs) => {
  if (err) {
    console.error('❌ Browser-sync error:', err);
  } else {
    console.log('✅ Browser-sync started successfully!');
    console.log('   Local: http://localhost:3000');
    console.log('   UI: http://localhost:3001');
    console.log('   Snippet injection: ENABLED\n');
  }
});

