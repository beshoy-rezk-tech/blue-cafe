// Language Switcher JavaScript with Mobile Optimizations
class LanguageSwitcher {
    constructor() {
        this.currentLang = 'en';
        this.isMobile = this.detectMobile();
        this.init();
    }

    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
               window.innerWidth <= 768;
    }

    init() {
        this.setupEventListeners();
        this.loadSavedLanguage();
        this.updatePageDirection();
        this.setupMobileOptimizations();
    }

    setupEventListeners() {
        const langButtons = document.querySelectorAll('.lang-btn');
        
        langButtons.forEach(button => {
            // Touch events for mobile
            if (this.isMobile) {
                button.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.handleTouchStart(button);
                });
                
                button.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    const lang = button.getAttribute('data-lang');
                    this.switchLanguage(lang);
                });
            }
            
            // Click events for desktop
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = button.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });
    }

    handleTouchStart(button) {
        // Add visual feedback for touch
        button.style.transform = 'scale(0.95)';
        button.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            button.style.transform = '';
        }, 100);
    }

    setupMobileOptimizations() {
        if (this.isMobile) {
            // Optimize performance for mobile
            this.setupMobilePerformance();
            
            // Add mobile-specific features
            this.setupMobileFeatures();
        }
    }

    setupMobilePerformance() {
        // Reduce animation complexity on mobile
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 767px) {
                .floating-icon {
                    animation-duration: 30s !important;
                }
                .confetti {
                    animation-duration: 2s !important;
                }
                .typing-effect {
                    animation-duration: 1.5s !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    setupMobileFeatures() {
        // Add mobile-specific language detection
        this.detectPreferredLanguage();
        
        // Optimize touch targets
        this.optimizeTouchTargets();
        
        // Add mobile gesture support
        this.setupMobileGestures();
    }

    detectPreferredLanguage() {
        // Check browser language preference
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('ar') && this.currentLang === 'en') {
            // Auto-switch to Arabic if browser prefers it
            setTimeout(() => {
                this.showLanguageSuggestion('ar');
            }, 2000);
        }
    }

    showLanguageSuggestion(lang) {
        const suggestion = document.createElement('div');
        suggestion.className = 'language-suggestion';
        suggestion.innerHTML = `
            <div class="suggestion-content">
                <span>${lang === 'ar' ? 'عرض الموقع باللغة العربية؟' : 'View site in English?'}</span>
                <button class="suggestion-btn" data-lang="${lang}">
                    ${lang === 'ar' ? 'نعم' : 'Yes'}
                </button>
                <button class="suggestion-close">✕</button>
            </div>
        `;
        
        suggestion.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 1rem;
            right: 1rem;
            background: var(--card);
            backdrop-filter: blur(20px);
            border-radius: 1rem;
            padding: 1rem;
            box-shadow: var(--shadow);
            z-index: 1000;
            animation: slideUp 0.3s ease;
        `;
        
        document.body.appendChild(suggestion);
        
        // Add event listeners
        suggestion.querySelector('.suggestion-btn').addEventListener('click', () => {
            this.switchLanguage(lang);
            suggestion.remove();
        });
        
        suggestion.querySelector('.suggestion-close').addEventListener('click', () => {
            suggestion.remove();
        });
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (suggestion.parentNode) {
                suggestion.remove();
            }
        }, 10000);
    }

    optimizeTouchTargets() {
        // Ensure minimum touch target size
        const touchTargets = document.querySelectorAll('.lang-btn, .landing-btn, .menu-item');
        touchTargets.forEach(target => {
            const rect = target.getBoundingClientRect();
            if (rect.width < 44 || rect.height < 44) {
                target.style.minHeight = '44px';
                target.style.minWidth = '44px';
            }
        });
    }

    setupMobileGestures() {
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Swipe left/right to switch language
            if (Math.abs(diffX) > 50 && Math.abs(diffY) < 30) {
                const newLang = diffX > 0 ? 'ar' : 'en';
                if (newLang !== this.currentLang) {
                    this.switchLanguage(newLang);
                }
            }
        });
    }

    loadSavedLanguage() {
        const savedLang = localStorage.getItem('blue-cafe-language');
        if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
            this.switchLanguage(savedLang);
        }
    }

    switchLanguage(lang) {
        if (lang === this.currentLang) return;

        this.currentLang = lang;
        localStorage.setItem('blue-cafe-language', lang);

        // Update button states with mobile-optimized animation
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // Update page direction
        this.updatePageDirection();

        // Update all translatable elements
        this.updateContent();

        // Add mobile-optimized transition effect
        document.body.classList.add('language-switch');
        setTimeout(() => {
            document.body.classList.remove('language-switch');
        }, this.isMobile ? 200 : 300);

        // Update document language
        document.documentElement.lang = lang;

        // Dispatch language change event
        document.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));

        // Fallback: ensure text is correct after a delay
        setTimeout(() => {
            this.ensureCorrectText();
        }, 1000);

        // Mobile-specific updates
        if (this.isMobile) {
            this.updateMobileLayout();
        }
    }

    ensureCorrectText() {
        // Ensure all translatable elements have correct text
        const translatableElements = document.querySelectorAll('[data-en], [data-ar]');
        
        translatableElements.forEach(element => {
            const translation = element.getAttribute(`data-${this.currentLang}`);
            if (translation && element.textContent !== translation) {
                if (element.classList.contains('typing-effect')) {
                    // For typing effect elements, just set the text directly
                    element.textContent = translation;
                    element.classList.remove('js-typing');
                    element.style.animation = '';
                } else if (!element.classList.contains('menu-item')) {
                    // For regular elements, update text
                    element.textContent = translation;
                }
            }
        });
    }

    updateMobileLayout() {
        // Adjust layout for mobile after language switch
        setTimeout(() => {
            this.optimizeTouchTargets();
            this.updateMobileAnimations();
        }, 100);
    }

    updateMobileAnimations() {
        // Reduce animation intensity on mobile
        if (this.isMobile) {
            const animatedElements = document.querySelectorAll('.floating-icon, .confetti');
            animatedElements.forEach(el => {
                el.style.animationDuration = '30s';
            });
        }
    }

    updatePageDirection() {
        if (this.currentLang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
            document.body.classList.add('rtl');
        } else {
            document.body.removeAttribute('dir');
            document.body.classList.remove('rtl');
        }
    }

    updateContent() {
        // Update all elements with data attributes
        const translatableElements = document.querySelectorAll('[data-en], [data-ar]');
        
        translatableElements.forEach(element => {
            const translation = element.getAttribute(`data-${this.currentLang}`);
            if (translation) {
                // Special handling for menu items
                if (element.classList.contains('menu-item')) {
                    this.updateMenuItem(element, translation);
                } else if (element.classList.contains('typing-effect')) {
                    // Special handling for typing effect elements
                    this.updateTypingEffect(element, translation);
                } else {
                    // Update the text content for regular elements
                    element.textContent = translation;
                }
            }
        });

        // Update tooltips
        this.updateTooltips();

        // Update page title
        this.updatePageTitle();

        // Update meta tags
        this.updateMetaTags();

        // Update language toggle button text
        this.updateLanguageToggleText();

        // Mobile-specific updates
        if (this.isMobile) {
            this.updateMobileContent();
        }
    }

    updateTypingEffect(element, translation) {
        // Clear any existing timeouts to prevent conflicts
        if (element.typingTimeout) {
            clearTimeout(element.typingTimeout);
        }
        
        // Add class to indicate JavaScript is handling typing
        element.classList.add('js-typing');
        
        // Clear any existing typing animation
        element.style.animation = 'none';
        
        // Reset typing effect for brand name
        element.textContent = '';
        let i = 0;
        const speed = this.isMobile ? 120 : 100;
        
        function typeWriter() {
            if (i < translation.length) {
                element.textContent += translation.charAt(i);
                i++;
                element.typingTimeout = setTimeout(typeWriter, speed);
            } else {
                // Remove js-typing class and restore animation after typing is complete
                setTimeout(() => {
                    element.classList.remove('js-typing');
                    element.style.animation = '';
                    delete element.typingTimeout;
                }, 500);
            }
        }
        
        // Start typing immediately
        typeWriter();
    }

    updateLanguageToggleText() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(button => {
            const lang = button.getAttribute('data-lang');
            const buttonText = button.getAttribute(`data-${this.currentLang}`);
            if (buttonText) {
                button.textContent = buttonText;
            }
        });
    }

    updateMobileContent() {
        // Optimize content for mobile after language switch
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            // Ensure proper text wrapping on mobile
            item.style.wordBreak = 'break-word';
            item.style.hyphens = 'auto';
        });
    }

    updateMenuItem(element, translation) {
        const price = element.getAttribute('data-price');
        const priceText = price ? ` ${price} L.E` : '';
        
        // Clear existing content
        element.innerHTML = '';
        
        // Add translated text
        const textSpan = document.createElement('span');
        textSpan.textContent = translation;
        element.appendChild(textSpan);
        
        // Add dot leader
        const dotLeader = document.createElement('span');
        dotLeader.className = 'dot-leader';
        element.appendChild(dotLeader);
        
        // Add price
        const priceSpan = document.createElement('span');
        priceSpan.textContent = priceText;
        element.appendChild(priceSpan);
    }

    updateTooltips() {
        const socialButtons = document.querySelectorAll('.social-btn');
        
        socialButtons.forEach(button => {
            const tooltipKey = `data-tooltip-${this.currentLang}`;
            const tooltip = button.getAttribute(tooltipKey);
            if (tooltip) {
                button.setAttribute('data-tooltip', tooltip);
            }
        });
    }

    updatePageTitle() {
        const titles = {
            en: {
                index: 'Blue - Cafe',
                drinks: 'Drinks Menu - Blue Cafe'
            },
            ar: {
                index: 'بلو - كافيه',
                drinks: 'قائمة المشروبات - كافيه بلو'
            }
        };

        const currentPage = window.location.pathname.includes('drinks') ? 'drinks' : 'index';
        document.title = titles[this.currentLang][currentPage];
    }

    updateMetaTags() {
        const descriptions = {
            en: 'Welcome to Blue Cafe - Experience the finest coffee and beverages in a cozy atmosphere.',
            ar: 'مرحباً بكم في كافيه بلو - استمتع بأفضل القهوة والمشروبات في أجواء مريحة.'
        };

        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = descriptions[this.currentLang];
    }

    // Get current language
    getCurrentLanguage() {
        return this.currentLang;
    }

    // Check if RTL
    isRTL() {
        return this.currentLang === 'ar';
    }

    // Check if mobile
    isMobileDevice() {
        return this.isMobile;
    }

    // Format numbers based on language
    formatNumber(number) {
        if (this.currentLang === 'ar') {
            // Convert to Arabic numerals if needed
            return number.toString();
        }
        return number.toString();
    }

    // Format currency based on language
    formatCurrency(amount) {
        const currency = this.currentLang === 'ar' ? 'ج.م' : 'L.E';
        return `${amount} ${currency}`;
    }
}

// Initialize language switcher
document.addEventListener('DOMContentLoaded', function() {
    window.languageSwitcher = new LanguageSwitcher();
    
    // Add mobile-specific CSS
    if (window.languageSwitcher.isMobileDevice()) {
        const mobileStyle = document.createElement('style');
        mobileStyle.textContent = `
            @keyframes slideUp {
                from { transform: translateY(100%); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .language-suggestion {
                font-size: 0.9rem;
                line-height: 1.4;
            }
            
            .suggestion-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                flex-wrap: wrap;
            }
            
            .suggestion-btn {
                background: var(--accent);
                color: white;
                border: none;
                padding: 0.5rem 1rem;
                border-radius: 0.5rem;
                font-size: 0.8rem;
                cursor: pointer;
            }
            
            .suggestion-close {
                background: transparent;
                border: none;
                color: var(--text-light);
                font-size: 1rem;
                cursor: pointer;
                margin-left: auto;
            }
        `;
        document.head.appendChild(mobileStyle);
    }
});

// Enhanced typing effect for Arabic with mobile support
function updateTypingEffect() {
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement && window.languageSwitcher) {
        const currentLang = window.languageSwitcher.getCurrentLanguage();
        const text = typingElement.getAttribute(`data-${currentLang}`);
        
        if (text) {
            typingElement.textContent = '';
            let i = 0;
            const speed = window.languageSwitcher.isMobileDevice() ? 120 : 100;
            
            function typeWriter() {
                if (i < text.length) {
                    typingElement.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, speed);
                }
            }
            
            setTimeout(typeWriter, 500);
        }
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LanguageSwitcher;
} 