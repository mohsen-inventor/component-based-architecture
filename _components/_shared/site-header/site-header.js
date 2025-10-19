/**
 * Site Header Component JavaScript
 * Handles navbar scroll effects and animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Configuration
    const CONFIG = {
        scrollThreshold: 100,
        smoothScrollDuration: 1.2,
        smoothScrollEase: 'power2.inOut'
    };
    
    // Cache DOM Elements
    const $header = $('.header');
    const $navbar = $('.navbar');
    const $navLinks = $('.navbar__link');
    const $talkButton = $('.btn--primary');
    
    // State
    let ticking = false;
    let isNavbarCompact = false;
    
    /**
     * Handle Header Scroll Behavior
     */
    function handleHeaderScroll() {
        const scrollY = $(window).scrollTop();
        
        // Animate navbar on scroll
        if (scrollY > CONFIG.scrollThreshold && !isNavbarCompact) {
            // Scrolled down - compact navbar with glass effect
            isNavbarCompact = true;
            $navbar.addClass('navbar--glass');
            
            if (typeof gsap !== 'undefined') {
                gsap.to($navbar[0], {
                    maxWidth: '1100px',
                    duration: 0.6,
                    ease: 'expo.out',
                    overwrite: 'auto'
                });
            }
            
        } else if (scrollY <= CONFIG.scrollThreshold && isNavbarCompact) {
            // Scrolled back up - restore navbar
            isNavbarCompact = false;
            $navbar.removeClass('navbar--glass');
            
            if (typeof gsap !== 'undefined') {
                gsap.to($navbar[0], {
                    maxWidth: '1280px',
                    duration: 0.7,
                    ease: 'back.out(1.2)',
                    overwrite: 'auto'
                });
            }
        }
        
        ticking = false;
    }
    
    /**
     * Request scroll update
     */
    function requestScrollUpdate() {
        if (!ticking) {
            requestAnimationFrame(handleHeaderScroll);
            ticking = true;
        }
    }
    
    /**
     * Smooth scroll to section
     */
    function smoothScrollTo(target) {
        const $target = $(target);
        
        if (!$target.length) {
            console.warn(`Smooth scroll target not found: ${target}`);
            return;
        }
        
        const headerHeight = $header.outerHeight();
        
        if (typeof gsap !== 'undefined' && gsap.plugins.ScrollToPlugin) {
            const targetPosition = $target.offset().top - headerHeight;
            gsap.to(window, {
                duration: CONFIG.smoothScrollDuration,
                scrollTo: {
                    y: targetPosition,
                    autoKill: true
                },
                ease: CONFIG.smoothScrollEase
            });
        } else {
            // Fallback to jQuery animate
            $('html, body').animate({
                scrollTop: $target.offset().top - headerHeight
            }, CONFIG.smoothScrollDuration * 1000);
        }
    }
    
    /**
     * Initialize Talk Button Animation
     */
    function initTalkButtonAnimation() {
        if (!$talkButton.length || typeof gsap === 'undefined') return;
        
        const $gradientOverlay = $talkButton.find('.btn__gradient-overlay');
        if (!$gradientOverlay.length) return;
        
        $talkButton
            .on('mouseenter', function() {
                gsap.to($gradientOverlay[0], {
                    opacity: 1,
                    backgroundPosition: '100% 50%',
                    duration: 0.6,
                    ease: 'power2.out'
                });
            })
            .on('mouseleave', function() {
                gsap.to($gradientOverlay[0], {
                    opacity: 0,
                    backgroundPosition: '0% 50%',
                    duration: 0.6,
                    ease: 'power2.inOut'
                });
            });
    }
    
    /**
     * Initialize Event Listeners
     */
    function initEventListeners() {
        // Navigation links with smooth scroll
        $navLinks.on('click', function(e) {
            const href = $(this).attr('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
        });
        
        // Scroll events with passive flag
        $(window).on('scroll', requestScrollUpdate);
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$header.length) return;
        
        initEventListeners();
        initTalkButtonAnimation();
        
        console.log('✓ Site Header component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.SiteHeaderComponent = {
        smoothScrollTo
    };
    
})(jQuery);

