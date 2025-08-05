// Micro-interactions JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Loading Screen
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Typing Effect
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        // Store the original text for language switching
        typingElement.setAttribute('data-original-en', typingElement.textContent);
        
        function startTypingEffect() {
            const currentLang = window.languageSwitcher ? window.languageSwitcher.getCurrentLanguage() : 'en';
            const text = typingElement.getAttribute(`data-${currentLang}`) || typingElement.textContent;
            
            // Clear any existing timeouts to prevent conflicts
            if (typingElement.typingTimeout) {
                clearTimeout(typingElement.typingTimeout);
            }
            
            // Add class to indicate JavaScript is handling typing
            typingElement.classList.add('js-typing');
            
            // Clear any existing animation
            typingElement.style.animation = 'none';
            
            typingElement.textContent = '';
            let i = 0;
            const speed = window.languageSwitcher && window.languageSwitcher.isMobileDevice() ? 120 : 100;
            
            function typeWriter() {
                if (i < text.length) {
                    typingElement.textContent += text.charAt(i);
                    i++;
                    typingElement.typingTimeout = setTimeout(typeWriter, speed);
                } else {
                    // Remove js-typing class and restore animation after typing is complete
                    setTimeout(() => {
                        typingElement.classList.remove('js-typing');
                        typingElement.style.animation = '';
                        delete typingElement.typingTimeout;
                    }, 500);
                }
            }
            
            // Start typing immediately
            typeWriter();
        }
        
        // Start typing after loading screen
        setTimeout(startTypingEffect, 2500);
        
        // Listen for language changes
        document.addEventListener('languageChanged', () => {
            // Clear any existing typing and restart
            if (typingElement.typingTimeout) {
                clearTimeout(typingElement.typingTimeout);
            }
            // Small delay to ensure language switcher has finished
            setTimeout(startTypingEffect, 100);
        });
    }

    // Ripple Effect for Buttons
    const buttons = document.querySelectorAll('.landing-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Confetti Effect
    function createConfetti() {
        const confettiContainer = document.querySelector('.confetti-container');
        const colors = ['#4299e1', '#667eea', '#764ba2', '#48bb78', '#ed8936'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }

    // Trigger confetti on special events
    const menuBtn = document.querySelector('.menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', createConfetti);
    }

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.scroll-fade-in').forEach(el => {
        observer.observe(el);
    });

    // Parallax Effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.brand, .landing-buttons');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateZ(${50 - index * 10}px) translateY(${yPos}px)`;
        });
    });

    // Floating Elements Interaction
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.opacity = '0.8';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.opacity = '';
        });
    });

    // Enhanced Tooltips
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const tooltip = this.getAttribute('data-tooltip');
            if (tooltip) {
                // Create enhanced tooltip
                const enhancedTooltip = document.createElement('div');
                enhancedTooltip.className = 'enhanced-tooltip';
                enhancedTooltip.textContent = tooltip;
                enhancedTooltip.style.cssText = `
                    position: absolute;
                    bottom: 120%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: linear-gradient(135deg, #4299e1, #667eea);
                    color: white;
                    padding: 0.8rem 1.2rem;
                    border-radius: 0.8rem;
                    font-size: 0.9rem;
                    white-space: nowrap;
                    z-index: 1000;
                    box-shadow: 0 10px 30px rgba(66, 153, 225, 0.3);
                    animation: tooltipFadeIn 0.3s ease;
                `;
                
                this.appendChild(enhancedTooltip);
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.enhanced-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });

    // Menu Item Hover Effects
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.02)';
            this.style.boxShadow = '0 8px 25px rgba(66, 153, 225, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });

    // Special Menu Items (for featured items)
    function addSpecialClass() {
        const specialItems = ['Cappuccino', 'Mojito', 'Mango'];
        menuItems.forEach(item => {
            const itemText = item.textContent;
            if (specialItems.some(special => itemText.includes(special))) {
                item.classList.add('special');
            }
        });
    }
    
    addSpecialClass();

    // Keyboard Navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement.classList.contains('landing-btn')) {
            createConfetti();
        }
    });

    // Touch Device Optimizations
    if ('ontouchstart' in window) {
        // Add touch-specific interactions
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            button.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }

    // Performance Optimization
    let ticking = false;
    
    function updateParallax() {
        if (!ticking) {
            requestAnimationFrame(() => {
                // Parallax update logic here
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', updateParallax);

    // Add CSS for enhanced tooltip animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes tooltipFadeIn {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize all micro-interactions
    console.log('🎉 Micro-interactions loaded successfully!');
}); 