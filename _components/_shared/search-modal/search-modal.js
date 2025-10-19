/**
 * Search Modal Component JavaScript
 * Handles modal open/close with GSAP animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Cache DOM Elements
    const $searchBtn = $('.navbar__search');
    const $searchModal = $('#searchModal');
    const $searchClose = $('#searchClose');
    const $searchInput = $('#searchInput');
    const $searchOverlay = $searchModal.find('.search-modal__overlay');
    
    let isAnimating = false;
    
    /**
     * Open Search Modal
     */
    function openSearchModal() {
        if (!$searchModal.length || isAnimating || typeof gsap === 'undefined') return;
        
        isAnimating = true;
        $searchModal.addClass('search-modal--active').attr('aria-hidden', 'false');
        
        // Set initial state and animate
        gsap.set($searchModal[0], { 
            display: 'block', 
            y: '-100%' 
        });
        
        gsap.timeline({
            onComplete: () => {
                $searchInput.focus();
                isAnimating = false;
            }
        })
        .to($searchModal[0], {
            y: '0%',
            duration: 0.4,
            ease: 'power2.out'
        });
    }
    
    /**
     * Close Search Modal
     */
    function closeSearchModal() {
        if (!$searchModal.length || isAnimating || typeof gsap === 'undefined') return;
        
        isAnimating = true;
        
        gsap.timeline({
            onComplete: () => {
                $searchModal.removeClass('search-modal--active').attr('aria-hidden', 'true');
                gsap.set($searchModal[0], { display: 'none' });
                isAnimating = false;
            }
        })
        .to($searchModal[0], {
            y: '-100%',
            duration: 0.3,
            ease: 'power2.in'
        });
    }
    
    /**
     * Initialize Event Listeners
     */
    function initEventListeners() {
        if (!$searchModal.length || !$searchBtn.length) {
            console.warn('Search modal elements not found');
            return;
        }
        
        // Open button
        $searchBtn.on('click', function(e) {
            e.preventDefault();
            openSearchModal();
        });
        
        // Close button
        $searchClose.on('click', closeSearchModal);
        
        // ESC key (removed overlay click to match original)
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape' && $searchModal.hasClass('search-modal--active')) {
                closeSearchModal();
            }
        });
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$searchModal.length) {
            console.warn('Search modal not found');
            return;
        }
        
        initEventListeners();
        
        console.log('✓ Search Modal component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.SearchModalComponent = {
        open: openSearchModal,
        close: closeSearchModal
    };
    
})(jQuery);

