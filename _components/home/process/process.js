/**
 * Process Component JavaScript
 * Handles process timeline animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Cache DOM Elements
    const $processSection = $('.process');
    
    /**
     * Initialize Scroll Animations
     */
    function initScrollAnimations() {
        if (!$processSection.length) return;
        
        const observerOptions = {
            threshold: 0.05,
            rootMargin: '0px 0px -10% 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const $target = $(entry.target);
                if (entry.isIntersecting) {
                    $target.addClass('animate-in');
                } else {
                    $target.removeClass('animate-in');
                }
            });
        }, observerOptions);
        
        const $header = $processSection.find('.process__header');
        const $functions = $processSection.find('.process__function');
        const $wave = $processSection.find('.process__wave');
        
        // Observe elements
        if ($header.length) observer.observe($header[0]);
        $functions.each(function() {
            observer.observe(this);
        });
        if ($wave.length) observer.observe($wave[0]);
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$processSection.length) return;
        
        initScrollAnimations();
        
        console.log('✓ Process component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.ProcessComponent = { init };
    
})(jQuery);

