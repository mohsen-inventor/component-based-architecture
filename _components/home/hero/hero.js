/**
 * Hero Component JavaScript
 * Handles hero section animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Cache DOM Elements
    const $hero = $('.hero');
    const $heroContent = $('.hero__content');
    const $heroVideo = $('.hero__video');
    
    /**
     * Initialize Hero Animations
     */
    function initAnimations() {
        if (!$hero.length || typeof gsap === 'undefined') return;
        
        // Fade in hero content on load
        gsap.from($heroContent[0], {
            opacity: 0,
            y: 30,
            duration: 1.2,
            ease: 'power2.out',
            delay: 0.3
        });
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$hero.length) return;
        
        initAnimations();
        
        console.log('✓ Hero component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.HeroComponent = {
        init
    };
    
})(jQuery);

