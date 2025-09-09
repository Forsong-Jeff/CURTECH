// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initScrollAnimations();
    initNavbarScroll();
    initContactForm();
    initCounterAnimation();
    initTypingEffect();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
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
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements and observe them
    const elementsToAnimate = [
        '.about-card',
        '.service-card',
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
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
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
    });
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!validateForm(formData)) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
            
            // Log form data (for demonstration)
            console.log('Form submitted with data:', formData);
        }, 2000);
    });
}

// Form Validation
function validateForm(data) {
    return data.name.trim() !== '' && 
           data.email.trim() !== '' && 
           data.service !== '' && 
           data.message.trim() !== '' &&
           isValidEmail(data.email);
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Message
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = type === 'success' ? 'success-message' : 'error-message';
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    
    // Add to form
    const contactForm = document.getElementById('contactForm');
    contactForm.appendChild(messageElement);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

// Counter Animation for Hero Stats
function initCounterAnimation() {
    const counters = [
        { element: document.querySelector('.hero-stats .stat:nth-child(1) h3'), target: 100, suffix: 'K+' },
        { element: document.querySelector('.hero-stats .stat:nth-child(2) h3'), target: 1000, suffix: '+' },
        { element: document.querySelector('.hero-stats .stat:nth-child(3) h3'), target: 10, suffix: '', prefix: 'Top ' }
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

// Animate Counter
function animateCounter(counter) {
    let current = 0;
    const increment = counter.target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= counter.target) {
            current = counter.target;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current);
        if (counter.prefix) displayValue = counter.prefix + displayValue;
        if (counter.suffix) displayValue = displayValue + counter.suffix;
        
        counter.element.textContent = displayValue;
    }, 40);
}

// Typing Effect for Hero Title
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const originalHTML = heroTitle.innerHTML;
    
    // Only apply typing effect on larger screens
    if (window.innerWidth > 768) {
        // Extract text content while preserving HTML structure
        const textContent = heroTitle.textContent;
        const words = textContent.split(' ');
        
        // Clear content
        heroTitle.innerHTML = '';
        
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
                setTimeout(typeWord, 300);
            }
        };
        
        // Start typing effect after a delay
        setTimeout(typeWord, 500);
    }
}

// Parallax Effect for Hero Section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-container');
    
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (heroContent) {
                heroContent.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// Initialize parallax on larger screens
if (window.innerWidth > 768) {
    initParallaxEffect();
}

// Utility Functions
function debounce(func, wait) {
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

// Resize Event Handler
window.addEventListener('resize', debounce(() => {
    // Reinitialize certain features on resize
    if (window.innerWidth <= 768) {
        // Remove parallax on mobile
        const heroContent = document.querySelector('.hero-container');
        if (heroContent) {
            heroContent.style.transform = 'none';
        }
    }
}, 250));

// Page Visibility API - Pause animations when tab is not visible
document.addEventListener('visibilitychange', function() {
    const isHidden = document.hidden;
    
    // Pause or resume animations based on visibility
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(element => {
        if (isHidden) {
            element.style.animationPlayState = 'paused';
        } else {
            element.style.animationPlayState = 'running';
        }
    });
});

// Service Worker Registration (for future PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration would go here
        // Currently commented out as we don't have a service worker file
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Console welcome message
console.log(`
%c Welcome to CURTECH! %c
%c Empowering Africa with Technology %c

Founded by: TENDIEFIE NGOULA CURTIS TRESOR & ASONGAFAC DESTINY
Mission: Affordably equipping the less knowledgeable while serving as a source of income to those willing to share their knowledge.
Vision: Empowering every African with affordable knowledge and services.

PROJECT 2035:
🎯 Train 100,000+ persons with tech skills
📚 Host 1,000+ digital courses
🏆 Top 10 E-learning platform in Africa

Visit us: https://curtech.africa (coming soon)
`, 
'background: #1e90ff; color: white; padding: 10px; border-radius: 5px; font-weight: bold;',
'',
'background: #87ceeb; color: white; padding: 5px; border-radius: 3px;',
''
);

// Analytics and tracking (placeholder for future implementation)
function trackEvent(eventName, eventData) {
    // Google Analytics or other tracking service integration
    console.log('Event tracked:', eventName, eventData);
}

// Track page interactions
document.addEventListener('click', function(event) {
    if (event.target.matches('.btn')) {
        trackEvent('button_click', {
            button_text: event.target.textContent,
            button_type: event.target.className
        });
    }
});

// Track form submissions
document.addEventListener('submit', function(event) {
    if (event.target.matches('#contactForm')) {
        trackEvent('form_submission', {
            form_name: 'contact_form'
        });
    }
});