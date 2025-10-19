/**
 * Development Server Script
 * Builds everything, starts watch mode, and launches browser-sync
 */
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting development server...\n');

// Step 1: Initial build
console.log('📦 Building all files...\n');

const buildSteps = [
  { cmd: 'node', args: ['build/build-global.js'], name: 'Global bundle' },
  { cmd: 'node', args: ['build/build-pages.js'], name: 'Page bundles' },
  { cmd: 'node', args: ['build/build-html.js'], name: 'HTML files' }
];

async function runBuild() {
  for (const step of buildSteps) {
    console.log(`Building ${step.name}...`);
    await new Promise((resolve) => {
      const proc = spawn(step.cmd, step.args, { stdio: 'inherit', shell: true });
      proc.on('close', resolve);
    });
  }
}

runBuild().then(() => {
  console.log('\n✅ Initial build complete!\n');
  
  // Step 2: Start watch mode
  console.log('👀 Starting watch mode...\n');
  const watcher = spawn('node', ['build/watch.js'], { stdio: 'inherit', shell: true });
  
  // Step 3: Start browser-sync with proper injection
  setTimeout(() => {
    const browserSync = spawn('node', ['build/start-bs.js'], {
      stdio: 'inherit',
      shell: true,
      cwd: path.join(__dirname, '..')
    });
    
    browserSync.on('error', (err) => {
      console.error('❌ Browser-sync error:', err);
    });
    
    // Handle cleanup on exit
    process.on('SIGINT', () => {
      console.log('\n\n👋 Shutting down...');
      watcher.kill();
      browserSync.kill();
      process.exit(0);
    });
    
    process.on('SIGTERM', () => {
      watcher.kill();
      browserSync.kill();
      process.exit(0);
    });
  }, 2000);
});

