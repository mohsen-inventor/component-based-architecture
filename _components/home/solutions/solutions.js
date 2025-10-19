/**
 * Solutions Component JavaScript
 * Handles solutions section animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Cache DOM Elements
    const $solutionsSection = $('.solutions');
    
    /**
     * Initialize Scroll Animations
     */
    function initScrollAnimations() {
        if (!$solutionsSection.length || typeof gsap === 'undefined') return;
        
        const $header = $solutionsSection.find('.solutions__header');
        const $problems = $solutionsSection.find('.solutions__problems .solutions__card');
        const $cosmos = $solutionsSection.find('.solutions__cosmos');
        const $solutions = $solutionsSection.find('.solutions__solutions .solutions__card');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: $solutionsSection[0],
                start: 'top 90%',
                end: 'bottom 10%',
                toggleActions: 'play none none reverse'
            }
        });
        
        if ($header.length) {
            tl.fromTo($header[0], 
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
        }
        
        if ($problems.length) {
            tl.fromTo($problems.toArray(),
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 },
                '-=0.2'
            );
        }
        
        if ($cosmos.length) {
            tl.fromTo($cosmos[0],
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' },
                '-=0.15'
            );
        }
        
        if ($solutions.length) {
            tl.fromTo($solutions.toArray(),
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 },
                '-=0.3'
            );
        }
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$solutionsSection.length) return;
        
        initScrollAnimations();
        
        console.log('✓ Solutions component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.SolutionsComponent = { init };
    
})(jQuery);

