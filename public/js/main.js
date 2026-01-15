/**
 * Main Application Module
 * Initializes all modules and handles global functionality
 */

class App {
    constructor() {
        this.init();
    }
    
    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onReady());
        } else {
            this.onReady();
        }
    }
    
    onReady() {
        console.log('NEW BAND Landing Page initialized');
        
        // Initialize Lucide Icons
        this.initLucideIcons();
        
        // Initialize smooth scrolling for anchor links
        this.initSmoothScroll();
        
        // Initialize mobile menu
        this.initMobileMenu();
        
        // Add scroll to top functionality
        this.initScrollToTop();
        
        // Initialize background animation
        this.initBackgroundAnimation();
        
        // Add intersection observer for fade-in animations
        this.initFadeInAnimations();
        
        // Handle window resize events
        this.initResizeHandler();
    }
    
    initLucideIcons() {
        // Initialize Lucide icons if library is loaded
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                // Skip if href is just "#"
                if (href === '#') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without scrolling
                    history.pushState(null, null, href);
                    
                    // Close mobile menu if open
                    this.closeMobileMenu();
                }
            });
        });
    }
    
    initMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenuBtn.classList.toggle('active');
                mobileMenu.classList.toggle('active');
                document.body.classList.toggle('mobile-menu-open');
            });
            
            // Close menu on link click
            const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenuBtn.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    document.body.classList.remove('mobile-menu-open');
                });
            });
        }
    }
    
    closeMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('mobile-menu-open');
        }
    }
    
    initScrollToTop() {
        // Create scroll to top button
        const scrollBtn = document.createElement('button');
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 15l-6-6-6 6"/>
            </svg>
        `;
        scrollBtn.setAttribute('aria-label', 'Scroll to top');
        
        document.body.appendChild(scrollBtn);
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top on click
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    initBackgroundAnimation() {
        const particlesContainer = document.querySelector('.hero__particles');
        const outlinesContainer = document.querySelector('.hero__outlines');
        
        if (particlesContainer) {
            this.createParticles(particlesContainer, 15);
        }
        
        if (outlinesContainer) {
            this.createHarmonicaOutlines(outlinesContainer);
        }
    }
    
    createParticles(container, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'background-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            container.appendChild(particle);
        }
    }
    
    createHarmonicaOutlines(container) {
        const positions = [
            { left: '10%', top: '20%', rotation: -15 },
            { left: '80%', top: '30%', rotation: 20 },
            { left: '20%', top: '70%', rotation: 10 },
            { left: '70%', top: '80%', rotation: -10 }
        ];
        
        positions.forEach((pos, i) => {
            const outline = document.createElement('div');
            outline.className = 'harmonica-outline';
            outline.style.left = pos.left;
            outline.style.top = pos.top;
            outline.style.transform = `rotate(${pos.rotation}deg)`;
            outline.style.animationDelay = i * 3 + 's';
            outline.innerHTML = this.getHarmonicaSVG();
            container.appendChild(outline);
        });
    }
    
    getHarmonicaSVG() {
        return `
            <svg viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="20" width="180" height="60" rx="5" stroke="#D4AF37" stroke-width="1"/>
                <rect x="20" y="30" width="160" height="40" rx="3" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="30" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="55" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="80" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="105" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="130" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
                <rect x="155" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            </svg>
        `;
    }
    
    initFadeInAnimations() {
        // Add fade-in animation to elements with data-fade-in attribute
        const fadeElements = document.querySelectorAll('[data-fade-in]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        fadeElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    initResizeHandler() {
        let resizeTimer;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                // Refresh ScrollTrigger if available
                if (window.scrollAnimation && window.scrollAnimation.refresh) {
                    window.scrollAnimation.refresh();
                }
                
                // Handle any other resize-dependent logic
                this.handleResize();
            }, 250);
        });
    }
    
    handleResize() {
        // Add any resize-specific logic here
        // For example: repositioning elements, recalculating dimensions, etc.
        
        // Check if we're on mobile
        const isMobile = window.innerWidth < 768;
        
        // Add mobile class to body
        if (isMobile) {
            document.body.classList.add('is-mobile');
        } else {
            document.body.classList.remove('is-mobile');
        }
    }
    
    // Utility method to check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Utility method to debounce function calls
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Utility method to throttle function calls
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Add scroll to top styles
const style = document.createElement('style');
style.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--color-accent);
        color: var(--color-primary-dark);
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        box-shadow: var(--shadow-glow);
        z-index: 1000;
    }
    
    .scroll-to-top.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .scroll-to-top:hover {
        background: var(--color-accent-light);
        transform: translateY(-4px);
        box-shadow: 0 0 60px rgba(212, 175, 55, 0.5);
    }
    
    .scroll-to-top:active {
        transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    
    // Initialize Lucide icons after a short delay to ensure library is loaded
    setTimeout(() => {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
            console.log('Lucide icons initialized');
        }
    }, 100);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}
