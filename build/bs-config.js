/**
 * BrowserSync Configuration
 * Configures BrowserSync for development with live reload
 */

module.exports = {
    server: {
        baseDir: './dist',
        index: 'index.html'
    },
    port: 3000,
    files: [
        {
            match: ['dist/**/*.html', 'dist/**/*.css', 'dist/**/*.js'],
            fn: function (event, file) {
                if (event === 'change') {
                    console.log(`🔄 Browser-sync: ${file.split('dist/')[1]} changed`);
                }
            }
        }
    ],
    open: true,
    notify: {
        styles: {
            top: 'auto',
            bottom: '0',
            borderRadius: '5px 0 0 0',
            fontSize: '12px'
        }
    },
    ui: {
        port: 3001
    },
    // Snippet injection - default behavior
    snippet: true,
    reloadDelay: 500,
    reloadDebounce: 500,
    watchOptions: {
        ignoreInitial: true,
        awaitWriteFinish: {
            stabilityThreshold: 300,
            pollInterval: 100
        }
    },
    // Reload on any change to these files
    reloadOnRestart: true,
    // Inject CSS changes without full page reload
    injectChanges: true,
    // Log level
    logLevel: 'info',
    // Log file changes
    logFileChanges: true,
    // Log prefix
    logPrefix: 'BS'
};

