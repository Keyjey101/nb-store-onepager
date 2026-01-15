/**
 * Scroll Animation Module
 * Handles GSAP ScrollTrigger animations
 */

class ScrollAnimation {
    constructor() {
        this.init();
    }
    
    init() {
        // Wait for GSAP and ScrollTrigger to be loaded
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
            console.error('GSAP or ScrollTrigger not loaded');
            return;
        }
        
        // Register ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);
        
        // Initialize all animations
        this.initHeroAnimation();
        this.initFeaturesAnimation();
        this.initAboutAnimation();
        this.initSpecsAnimation();
        this.initContactAnimation();
        this.initHeaderAnimation();
    }
    
    initHeroAnimation() {
        // Animate hero content on load
        const heroContent = document.querySelector('.hero__content');
        if (heroContent) {
            gsap.from(heroContent, {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out'
            });
        }
        
        // Animate hero subtitle
        const heroSubtitle = document.querySelector('.hero__subtitle');
        if (heroSubtitle) {
            gsap.from(heroSubtitle, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.3,
                ease: 'power3.out'
            });
        }
        
        // Animate hero description
        const heroDescription = document.querySelector('.hero__description');
        if (heroDescription) {
            gsap.from(heroDescription, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.5,
                ease: 'power3.out'
            });
        }
        
        // Animate hero CTA buttons
        const heroCta = document.querySelector('.hero__cta');
        if (heroCta) {
            gsap.from(heroCta, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.7,
                ease: 'power3.out'
            });
        }
    }
    
    initFeaturesAnimation() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        if (featureCards.length > 0) {
            featureCards.forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    },
                    opacity: 0,
                    y: 60,
                    duration: 0.8,
                    delay: index * 0.15,
                    ease: 'power3.out'
                });
            });
        }
    }
    
    initAboutAnimation() {
        const aboutContent = document.querySelector('.about__content');
        if (aboutContent) {
            gsap.from(aboutContent, {
                scrollTrigger: {
                    trigger: aboutContent,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // Animate about text paragraphs
        const aboutTexts = document.querySelectorAll('.about__text p');
        aboutTexts.forEach((text, index) => {
            gsap.from(text, {
                scrollTrigger: {
                    trigger: text,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 30,
                duration: 0.6,
                delay: index * 0.1,
                ease: 'power3.out'
            });
        });
    }
    
    initSpecsAnimation() {
        // Animate specs table
        const specsTable = document.querySelector('.specs-table');
        if (specsTable) {
            gsap.from(specsTable, {
                scrollTrigger: {
                    trigger: specsTable,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                x: -50,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // Animate specs materials
        const specsMaterials = document.querySelector('.specs__materials');
        if (specsMaterials) {
            gsap.from(specsMaterials, {
                scrollTrigger: {
                    trigger: specsMaterials,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                x: 50,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });
        }
        
        // Animate material items
        const materialItems = document.querySelectorAll('.specs__material-item');
        materialItems.forEach((item, index) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 20,
                duration: 0.4,
                delay: index * 0.05,
                ease: 'power2.out'
            });
        });
    }
    
    initContactAnimation() {
        // Animate contact form
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            gsap.from(contactForm, {
                scrollTrigger: {
                    trigger: contactForm,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // Animate contact info card
        const contactInfo = document.querySelector('.contact__info');
        if (contactInfo) {
            gsap.from(contactInfo, {
                scrollTrigger: {
                    trigger: contactInfo,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });
        }
    }
    
    initHeaderAnimation() {
        const header = document.querySelector('.header');
        let lastScroll = 0;
        
        // Hide/show header on scroll
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > lastScroll && currentScroll > 100) {
                header.classList.add('header--hidden');
            } else {
                header.classList.remove('header--hidden');
            }
            
            lastScroll = currentScroll;
        });
        
        // Add glass effect on scroll
        ScrollTrigger.create({
            start: 'top -50',
            end: 99999,
            toggleClass: { className: 'header--scrolled', targets: header }
        });
    }
    
    // Refresh ScrollTrigger on window resize
    refresh() {
        ScrollTrigger.refresh();
    }
}

// Initialize scroll animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.scrollAnimation = new ScrollAnimation();
    
    // Refresh on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.scrollAnimation) {
                window.scrollAnimation.refresh();
            }
        }, 250);
    });
});
