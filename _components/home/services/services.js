/**
 * Services Component JavaScript
 * Handles service card interactions and animations
 * Refactored with jQuery for cleaner code
 */
(function($) {
    'use strict';
    
    // Cache DOM Elements
    const $servicesSection = $('.services');
    const $serviceCards = $('.service-card');
    
    /**
     * Initialize Service Card Animations
     */
    function initCardAnimations() {
        if (!$serviceCards.length || typeof gsap === 'undefined') return;
        
        $serviceCards.each(function() {
            const $card = $(this);
            const $button = $card.find('.service-card__btn');
            
            // Card click to toggle active state
            $card.on('click', function(e) {
                if ($(e.target).closest('.service-card__btn').length) return;
                
                const isActive = $card.hasClass('active');
                
                if (!isActive) {
                    // Remove active from all cards
                    $serviceCards.not($card).filter('.active').each(function() {
                        $(this).removeClass('active');
                        gsap.to(this, {
                            scale: 1,
                            duration: 0.4,
                            ease: 'power2.out'
                        });
                    });
                    
                    // Add active to clicked card
                    $card.addClass('active');
                    gsap.fromTo($card[0], 
                        { scale: 0.98 },
                        { 
                            scale: 1,
                            duration: 0.5,
                            ease: 'elastic.out(1, 0.6)'
                        }
                    );
                } else {
                    $card.removeClass('active');
                    gsap.to($card[0], {
                        scale: 1,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                }
            });
            
            // Button hover animation
            if ($button.length) {
                const $gradientOverlay = $button.find('.btn__gradient-overlay');
                
                if ($gradientOverlay.length) {
                    $button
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
            }
        });
    }
    
    /**
     * Initialize Scroll Animations
     */
    function initScrollAnimations() {
        if (!$servicesSection.length || typeof gsap === 'undefined') return;
        
        const $header = $servicesSection.find('.services__header');
        const $cards = $servicesSection.find('.service-card');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: $servicesSection[0],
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
        
        if ($cards.length) {
            tl.fromTo($cards.toArray(),
                { opacity: 0, y: 20 },
                { 
                    opacity: 1, 
                    y: 0, 
                    duration: 0.3, 
                    ease: 'power2.out',
                    stagger: 0.08
                },
                '-=0.2'
            );
        }
    }
    
    /**
     * Initialize Component
     */
    function init() {
        if (!$servicesSection.length) return;
        
        initCardAnimations();
        initScrollAnimations();
        
        console.log('✓ Services component initialized');
    }
    
    // Initialize when DOM is ready
    $(init);
    
    // Expose public API
    window.ServicesComponent = {
        init
    };
    
})(jQuery);

