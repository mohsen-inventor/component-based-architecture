/**
 * Unified Watch Script
 * Watches all source files and rebuilds accordingly
 */
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const chokidar = require('chokidar');
const http = require('http');

// Directories to watch
const watchConfig = {
  html: {
    paths: ['_components/**/*.html', '_pages/**/*.html', '_layouts/**/*.html'],
    buildCommand: 'node build/build-html.js',
    type: 'HTML'
  },
  scss: {
    paths: ['_components/**/*.scss', '_sass/**/*.scss'],
    buildCommands: [
      'node build/build-global.js',
      'node build/build-pages.js'
    ],
    type: 'SCSS'
  },
  js: {
    paths: ['_components/**/*.js'],
    buildCommands: [
      'node build/build-global.js',
      'node build/build-pages.js'
    ],
    type: 'JS'
  }
};

let isBuilding = false;
let buildQueue = [];
let browserSyncReady = false;

// Wait for browser-sync to be ready
setTimeout(() => {
  browserSyncReady = true;
  console.log('   ✓ Browser-sync connection ready\n');
}, 3000);

// Function to trigger browser-sync reload manually
function triggerBrowserSyncReload() {
  if (!browserSyncReady) return;
  
  try {
    const req = http.request({
      hostname: 'localhost',
      port: 3001,
      path: '/api/reload',
      method: 'GET'
    }, (res) => {
      // Request completed
    });
    
    req.on('error', (e) => {
      // Silently fail if browser-sync not ready yet
    });
    
    req.end();
  } catch (err) {
    // Silently fail
  }
}

function executeBuild(commands, changedFile) {
  // Add to queue if currently building
  if (isBuilding) {
    const commandsArray = Array.isArray(commands) ? commands : [commands];
    buildQueue.push({ commands: commandsArray, file: changedFile });
    return;
  }
  
  isBuilding = true;
  const commandArray = Array.isArray(commands) ? commands : [commands];
  const timestamp = new Date().toLocaleTimeString();
  
  console.log(`\n🔨 [${timestamp}] Building...`);
  if (changedFile) {
    console.log(`   Changed: ${changedFile}`);
  }
  
  const runCommands = async () => {
    for (const cmd of commandArray) {
      await new Promise((resolve) => {
        exec(cmd, { cwd: path.join(__dirname, '..') }, (error, stdout, stderr) => {
          if (error) {
            console.error(`❌ Error: ${error.message}`);
          } else if (stdout) {
            // Only log important output
            const lines = stdout.split('\n').filter(line => 
              line.includes('✓') || line.includes('→') || line.includes('✨')
            );
            if (lines.length > 0) {
              console.log(lines.join('\n'));
            }
          }
          resolve();
        });
      });
    }
    
    const endTime = new Date().toLocaleTimeString();
    console.log(`✅ [${endTime}] Build complete! Triggering browser reload...\n`);
    
    // Wait a moment for file system to stabilize, then trigger reload
    setTimeout(() => {
      triggerBrowserSyncReload();
      isBuilding = false;
      
      // Process queued builds
      if (buildQueue.length > 0) {
        const next = buildQueue.shift();
        // Clear duplicate builds
        buildQueue = [];
        executeBuild(next.commands, next.file);
      }
    }, 200);
  };
  
  runCommands();
}

// Set up watchers for each type using chokidar
console.log('👀 Setting up file watchers...\n');

Object.entries(watchConfig).forEach(([key, config]) => {
  const watcher = chokidar.watch(config.paths, {
    ignored: /(^|[\/\\])\../, // ignore dotfiles
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: 100,
      pollInterval: 50
    }
  });

  watcher.on('ready', () => {
    console.log(`   ✓ Watching ${config.type} files`);
  });

  watcher.on('change', (filepath) => {
    const relativePath = path.relative(process.cwd(), filepath);
    executeBuild(config.buildCommands || config.buildCommand, relativePath);
  });

  watcher.on('add', (filepath) => {
    const relativePath = path.relative(process.cwd(), filepath);
    console.log(`\n➕ New file: ${relativePath}`);
    executeBuild(config.buildCommands || config.buildCommand, relativePath);
  });
});

setTimeout(() => {
  console.log('\n✨ Watch mode active! Edit files and see them rebuild automatically.\n');
}, 500);

