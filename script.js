// Enhanced JavaScript for CURTECH Website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initScrollAnimations();
    initNavbarScroll();
    initContactForm();
    initCounterAnimation();
    initTypingEffect();
    initTeamPhotos();
    initParallaxEffects();
    initPreloader();
});

// Preloader
function initPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-logo">CURTECH</div>
            <div class="preloader-spinner"></div>
        </div>
    `;
    document.body.appendChild(preloader);
    
    const style = document.createElement('style');
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1e90ff, #87ceeb);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        .preloader-content {
            text-align: center;
            color: white;
        }
        .preloader-logo {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 2rem;
            animation: pulse 2s ease-in-out infinite;
        }
        .preloader-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 1s ease-in-out infinite;
            margin: 0 auto;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.05); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        setTimeout(() => preloader.remove(), 500);
    }, 1500);
}

// Enhanced Mobile Menu
function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate menu items
        if (navMenu.classList.contains('active')) {
            navLinks.forEach((link, index) => {
                link.style.animation = `slideInRight 0.3s ease forwards ${index * 0.1}s`;
            });
        }
    });

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !navMenu.contains(event.target)) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Add slide animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced Smooth Scrolling with easing
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 75;
                const startPosition = window.pageYOffset;
                const distance = offsetTop - startPosition;
                const duration = 1000;
                let start = null;

                function animateScroll(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const ease = easeInOutCubic(progress / duration);
                    window.scrollTo(0, startPosition + distance * ease);
                    
                    if (progress < duration) {
                        requestAnimationFrame(animateScroll);
                    }
                }
                
                requestAnimationFrame(animateScroll);
            }
        });
    });

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }
}

// Advanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special animations for different elements
                if (entry.target.classList.contains('about-card') || 
                    entry.target.classList.contains('service-card') ||
                    entry.target.classList.contains('tutoring-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                }
            }
        });
    }, observerOptions);

    // Enhanced animation elements
    const elementsToAnimate = [
        '.about-card',
        '.service-card',
        '.tutoring-card',
        '.academy-text',
        '.academy-image',
        '.goal-card',
        '.team-card',
        '.info-card',
        '.contact-form'
    ];

    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(element);
        });
    });

    // Staggered animations for grids
    const grids = document.querySelectorAll('.services-grid, .tutoring-grid, .about-grid');
    grids.forEach(grid => {
        const cards = grid.querySelectorAll('.service-card, .tutoring-card, .about-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    });
}

// Enhanced Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', throttle(() => {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    }, 16));

    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', throttle(() => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, 16));
}

// Enhanced Contact Form with validation
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Validate all fields
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            showMessage('Please correct the errors before submitting.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission with enhanced feedback
        setTimeout(() => {
            // Reset form with animation
            contactForm.style.transform = 'scale(0.95)';
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.transform = 'scale(1)';
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showMessage('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
                
                // Log form data (for demonstration)
                console.log('Form submitted with data:', formData);
                
                // Track form submission
                trackEvent('form_submission', {
                    service: formData.service,
                    timestamp: new Date().toISOString()
                });
            }, 200);
        }, 2000);
    });
}

// Enhanced Field Validation
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error styling
    field.classList.remove('error');
    const existingError = field.parentNode.querySelector('.error-text');
    if (existingError) {
        existingError.remove();
    }

    // Validate based on field type
    switch (field.type) {
        case 'text':
            if (value.length < 2) {
                errorMessage = 'Name must be at least 2 characters long';
                isValid = false;
            }
            break;
        case 'email':
            if (!isValidEmail(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
            break;
        default:
            if (value === '') {
                errorMessage = 'This field is required';
                isValid = false;
            }
    }

    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-text';
        errorDiv.textContent = errorMessage;
        errorDiv.style.cssText = 'color: #f44336; font-size: 0.8rem; margin-top: 0.5rem;';
        field.parentNode.appendChild(errorDiv);
    }

    return isValid;
}

// Enhanced Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhanced Message Display
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => {
        msg.style.animation = 'slideOutUp 0.3s ease forwards';
        setTimeout(() => msg.remove(), 300);
    });
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = type === 'success' ? 'success-message' : 'error-message';
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    messageElement.style.animation = 'slideInDown 0.5s ease forwards';
    
    // Add to form
    const contactForm = document.getElementById('contactForm');
    contactForm.appendChild(messageElement);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.style.animation = 'slideOutUp 0.3s ease forwards';
        setTimeout(() => messageElement.remove(), 300);
    }, 5000);

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideOutUp {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-20px); }
        }
        .error { border-color: #f44336 !important; background-color: #ffebee !important; }
    `;
    if (!document.querySelector('style[data-form-styles]')) {
        style.setAttribute('data-form-styles', 'true');
        document.head.appendChild(style);
    }
}

// Enhanced Counter Animation
function initCounterAnimation() {
    const counters = [
        { element: document.querySelector('.hero-stats .stat:nth-child(1) h3'), target: 100, suffix: 'K+', duration: 2000 },
        { element: document.querySelector('.hero-stats .stat:nth-child(2) h3'), target: 1000, suffix: '+', duration: 2500 },
        { element: document.querySelector('.hero-stats .stat:nth-child(3) h3'), target: 10, suffix: '', prefix: 'Top ', duration: 1500 }
    ];

    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = counters.find(c => c.element === entry.target);
                if (counter && !counter.animated) {
                    animateCounter(counter);
                    counter.animated = true;
                }
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        if (counter.element) {
            counterObserver.observe(counter.element);
        }
    });
}

// Enhanced Counter Animation with easing
function animateCounter(counter) {
    const startTime = performance.now();
    const startValue = 0;
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / counter.duration, 1);
        
        // Easing function for smooth animation
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + (counter.target - startValue) * easeProgress);
        
        let displayValue = currentValue;
        if (counter.prefix) displayValue = counter.prefix + displayValue;
        if (counter.suffix) displayValue = displayValue + counter.suffix;
        
        counter.element.textContent = displayValue;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Enhanced Typing Effect
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const originalHTML = heroTitle.innerHTML;
    
    // Only apply typing effect on larger screens and if reduced motion is not preferred
    if (window.innerWidth > 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const textContent = heroTitle.textContent;
        const words = textContent.split(' ');
        
        heroTitle.innerHTML = '';
        heroTitle.style.borderRight = '2px solid rgba(255,255,255,0.7)';
        
        let wordIndex = 0;
        let currentHTML = '';
        
        const typeWord = () => {
            if (wordIndex < words.length) {
                if (words[wordIndex] === 'Technology') {
                    currentHTML += (wordIndex > 0 ? ' ' : '') + '<span class="highlight">Technology</span>';
                } else {
                    currentHTML += (wordIndex > 0 ? ' ' : '') + words[wordIndex];
                }
                heroTitle.innerHTML = currentHTML;
                wordIndex++;
                setTimeout(typeWord, 400);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing effect after a delay
        setTimeout(typeWord, 1000);
    }
}

// Team Photo Handling
function initTeamPhotos() {
    const teamPhotos = document.querySelectorAll('.team-photo');
    
    teamPhotos.forEach(photo => {
        const placeholder = photo.nextElementSibling;
        
        // Handle photo load success
        photo.addEventListener('load', function() {
            if (this.complete && this.naturalHeight > 0) {
                this.style.display = 'block';
                this.style.animation = 'fadeIn 0.5s ease forwards';
                if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                    placeholder.style.display = 'none';
                }
            }
        });
        
        // Handle photo load error
        photo.addEventListener('error', function() {
            this.style.display = 'none';
            if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                placeholder.style.display = 'flex';
            }
        });
        
        // Check if photo is already loaded
        if (photo.complete) {
            if (photo.naturalHeight > 0) {
                photo.style.display = 'block';
                photo.style.animation = 'fadeIn 0.5s ease forwards';
                if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                    placeholder.style.display = 'none';
                }
            } else {
                photo.style.display = 'none';
                if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                    placeholder.style.display = 'flex';
                }
            }
        }
    });

    // Add fade animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    if (!document.querySelector('style[data-photo-styles]')) {
        style.setAttribute('data-photo-styles', 'true');
        document.head.appendChild(style);
    }
}

// Advanced Parallax Effects
function initParallaxEffects() {
    if (window.innerWidth <= 768) return; // Disable on mobile for performance
    
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-container');
    const techIllustration = document.querySelector('.tech-illustration');
    
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            const rate = scrolled * -0.3;
            const rotateRate = scrolled * 0.1;
            
            if (heroContent) {
                heroContent.style.transform = `translateY(${rate}px)`;
            }
            
            if (techIllustration) {
                techIllustration.style.transform = `translateY(${rate * 0.5}px) rotate(${rotateRate}deg)`;
            }
        }
        
        ticking = false;
    }
    
    function requestParallaxUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestParallaxUpdate);
}

// Enhanced Utility Functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced Resize Event Handler
window.addEventListener('resize', debounce(() => {
    const isMobile = window.innerWidth <= 768;
    
    // Disable parallax on mobile
    if (isMobile) {
        const heroContent = document.querySelector('.hero-container');
        const techIllustration = document.querySelector('.tech-illustration');
        
        if (heroContent) heroContent.style.transform = 'none';
        if (techIllustration) techIllustration.style.transform = 'none';
    } else {
        // Re-initialize parallax on desktop
        initParallaxEffects();
    }
    
    // Recalculate animations
    const animatedElements = document.querySelectorAll('.fade-in.visible');
    animatedElements.forEach(element => {
        element.style.transform = 'translateY(0)';
    });
}, 250));

// Page Visibility API - Optimize performance when tab is not visible
document.addEventListener('visibilitychange', function() {
    const isHidden = document.hidden;
    
    // Pause or resume animations based on visibility
    const animatedElements = document.querySelectorAll('.tech-illustration, .academy-illustration');
    animatedElements.forEach(element => {
        if (isHidden) {
            element.style.animationPlayState = 'paused';
        } else {
            element.style.animationPlayState = 'running';
        }
    });
});

// Enhanced Analytics and Tracking
function trackEvent(eventName, eventData = {}) {
    // Enhanced tracking with more details
    const trackingData = {
        ...eventData,
        page_url: window.location.href,
        user_agent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        timestamp: new Date().toISOString(),
        session_id: getSessionId()
    };
    
    console.log('Event tracked:', eventName, trackingData);
    
    // Here you would integrate with your analytics service
    // Example: Google Analytics 4, Mixpanel, etc.
}

function getSessionId() {
    let sessionId = localStorage.getItem('curtech_session_id');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('curtech_session_id', sessionId);
    }
    return sessionId;
}

// Enhanced Event Tracking
document.addEventListener('click', function(event) {
    const target = event.target;
    
    // Track button clicks with more context
    if (target.matches('.btn') || target.closest('.btn')) {
        const btn = target.matches('.btn') ? target : target.closest('.btn');
        const section = btn.closest('section');
        
        trackEvent('button_click', {
            button_text: btn.textContent.trim(),
            button_class: btn.className,
            section: section ? section.id || section.className : 'unknown',
            position: {
                x: event.clientX,
                y: event.clientY
            }
        });
    }
    
    // Track WhatsApp button clicks
    if (target.matches('.btn-tutoring') || target.closest('.btn-tutoring')) {
        const tutorialCard = target.closest('.tutoring-card');
        const courseName = tutorialCard ? tutorialCard.querySelector('h3')?.textContent : 'Unknown';
        
        trackEvent('whatsapp_enrollment_click', {
            course: courseName,
            button_type: 'tutoring_enrollment',
            conversion_funnel: 'course_page_to_whatsapp'
        });
    }
    
    // Track service request button clicks
    if (target.matches('.btn-service-request') || target.closest('.btn-service-request')) {
        const serviceCard = target.closest('.service-card');
        const serviceName = serviceCard ? serviceCard.querySelector('h3')?.textContent : 'Unknown';
        
        trackEvent('whatsapp_service_request_click', {
            service: serviceName,
            button_type: 'service_request',
            conversion_funnel: 'service_page_to_whatsapp',
            request_type: 'direct_service_inquiry'
        });
    }
    
    // Track service request button clicks
    if (target.matches('.btn-service-request') || target.closest('.btn-service-request')) {
        const serviceCard = target.closest('.service-card');
        const serviceName = serviceCard ? serviceCard.querySelector('h3')?.textContent : 'Unknown';
        
        trackEvent('whatsapp_service_request_click', {
            service: serviceName,
            button_type: 'service_request',
            conversion_funnel: 'service_page_to_whatsapp',
            request_type: 'direct_service_inquiry'
        });
    }
    
    // Track navigation clicks
    if (target.matches('.nav-link')) {
        trackEvent('navigation_click', {
            destination: target.getAttribute('href'),
            link_text: target.textContent,
            navigation_type: 'main_nav'
        });
    }
    
    // Track course page navigation
    if (target.matches('a[href="all-courses.html"]') || target.matches('a[href="courses.html"]')) {
        trackEvent('page_navigation', {
            destination: 'courses_page',
            source_section: target.closest('section')?.id || 'unknown'
        });
    }
});

// Track form interactions
document.addEventListener('focus', function(event) {
    if (event.target.matches('#contactForm input, #contactForm select, #contactForm textarea')) {
        trackEvent('form_field_focus', {
            field_name: event.target.name || event.target.id,
            field_type: event.target.type || event.target.tagName.toLowerCase()
        });
    }
}, true);

// Track scroll depth
let maxScrollDepth = 0;
window.addEventListener('scroll', throttle(() => {
    const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        
        // Track at 25%, 50%, 75%, 100%
        if ([25, 50, 75, 100].includes(scrollDepth)) {
            trackEvent('scroll_depth', {
                depth_percentage: scrollDepth,
                page_height: document.body.scrollHeight
            });
        }
    }
}, 1000));

// Performance monitoring
window.addEventListener('load', function() {
    // Track page load performance
    const perfData = performance.timing;
    const loadTime = perfData.loadEventEnd - perfData.navigationStart;
    
    trackEvent('page_performance', {
        load_time: loadTime,
        dom_ready: perfData.domContentLoadedEventEnd - perfData.navigationStart,
        first_paint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
        largest_contentful_paint: performance.getEntriesByName('largest-contentful-paint')[0]?.startTime || 0
    });
});

// Service Worker Registration (for future PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
                trackEvent('service_worker_registered');
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Error tracking
window.addEventListener('error', function(event) {
    trackEvent('javascript_error', {
        message: event.message,
        filename: event.filename,
        line: event.lineno,
        column: event.colno,
        stack: event.error?.stack
    });
});

// Accessibility improvements
document.addEventListener('keydown', function(event) {
    // Enable skip links and keyboard navigation
    if (event.key === 'Tab') {
        document.body.classList.add('user-is-tabbing');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('user-is-tabbing');
});

// Add skip link styles
const skipLinkStyles = document.createElement('style');
skipLinkStyles.textContent = `
    .skip-link {
        position: absolute;
        top: -40px;
        left: 6px;
        background: #1e90ff;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 0 0 8px 0;
        z-index: 100;
    }
    .skip-link:focus {
        top: 0;
    }
    .user-is-tabbing *:focus {
        outline: 2px solid #1e90ff !important;
        outline-offset: 2px;
    }
`;
document.head.appendChild(skipLinkStyles);

// Console welcome message with enhanced branding
console.log(`
%c🚀 Welcome to CURTECH! %c
%c🌍 Empowering Africa with Technology %c

%c👥 Founded by: %cTENDIEFIE NGOULA CURTIS TRESOR & ASONGAFAC DESTINY
%c🎯 Mission: %cAffordably equipping the less knowledgeable while serving as income source
%c🔮 Vision: %cEmpowering every African with affordable knowledge and services

%c📈 PROJECT 2035 Goals:
%c🎓 Train 100,000+ persons with tech skills
%c📚 Host 1,000+ digital courses  
%c🏆 Top 10 E-learning platform in Africa
%c💪 Leading in Cameroon

%c💻 Website Performance: %cOptimized for speed and accessibility
%c🔧 Developer: %cCURTECH Development Team
%c📱 Contact: %cWhatsApp tutoring available

%cInterested in our courses? Check out our tutoring services! 📖
`, 
'background: linear-gradient(135deg, #1e90ff, #87ceeb); color: white; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 16px;',
'',
'background: linear-gradient(135deg, #87ceeb, #ffffff); color: #1e90ff; padding: 8px 16px; border-radius: 6px; font-weight: bold;',
'',
'color: #1e90ff; font-weight: bold;', 'color: #333;',
'color: #1e90ff; font-weight: bold;', 'color: #333;',
'color: #1e90ff; font-weight: bold;', 'color: #333;',
'color: #1e90ff; font-weight: bold; font-size: 14px;',
'color: #25d366;', 'color: #ff6b6b;', 'color: #9c27b0;', 'color: #f39c12;',
'color: #1e90ff; font-weight: bold;', 'color: #27ae60;',
'color: #1e90ff; font-weight: bold;', 'color: #e74c3c;',
'color: #1e90ff; font-weight: bold;', 'color: #25d366;',
'background: linear-gradient(135deg, #1e90ff, #87ceeb); color: white; padding: 8px 16px; border-radius: 4px; font-weight: bold;'
);

// Initialize additional features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Add loading states to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.classList.contains('btn-tutoring') && 
                !this.classList.contains('btn-service-request') &&
                !this.getAttribute('href')?.startsWith('#') &&
                !this.getAttribute('href')?.startsWith('http')) {
                
                this.style.opacity = '0.7';
                this.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    this.style.opacity = '1';
                    this.style.pointerEvents = 'auto';
                }, 1000);
            }
        });
    });
});

// Export functions for external use
window.CURTECH = {
    trackEvent,
    showMessage,
    validateField,
    animateCounter,
    version: '2.0.0',
    initialized: new Date().toISOString()
};