// ==========================================
// INSURANCE COMPANY UI - SCRIPT.JS
// ==========================================

// ==========================================
// DOM Elements
// ==========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const loginLink = document.querySelector('.login-link');
const loginModal = document.getElementById('loginModal');
const closeBtn = document.querySelector('.close');
const contactForm = document.getElementById('contactForm');
const loginForm = document.getElementById('loginForm');
const getStartedBtn = document.querySelector('.btn-primary');

// ==========================================
// Mobile Menu Toggle
// ==========================================

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==========================================
// Modal Functions
// ==========================================

// Open login modal
loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    openLoginModal();
});

getStartedBtn.addEventListener('click', () => {
    openLoginModal();
});

function openLoginModal() {
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal when close button is clicked
closeBtn.addEventListener('click', () => {
    closeLoginModal();
});

function closeLoginModal() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === loginModal) {
        closeLoginModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginModal.style.display === 'block') {
        closeLoginModal();
    }
});

// ==========================================
// Form Submission Handlers
// ==========================================

// Contact Form Handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    
    // Show success message
    showNotification('Message sent successfully! We will get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // Log form data (in real scenario, this would be sent to a server)
    console.log('Contact Form Submitted:', {
        name: name,
        email: email,
        timestamp: new Date()
    });
});

// Login Form Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    
    // Validate email format
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long.', 'error');
        return;
    }
    
    // Show success message
    showNotification('Login successful! Redirecting...', 'success');
    
    // Reset form
    loginForm.reset();
    
    // Close modal after a delay
    setTimeout(() => {
        closeLoginModal();
    }, 1500);
    
    // Log login attempt (in real scenario, this would authenticate with server)
    console.log('Login Attempted:', {
        email: email,
        timestamp: new Date()
    });
});

// ==========================================
// Utility Functions
// ==========================================

// Email validation function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#0066cc'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
        max-width: 400px;
    `;
    
    // Add animation keyframes if not already present
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// Product Card Click Handlers
// ==========================================

const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    const viewDetailsBtn = card.querySelector('.btn-outline');
    
    viewDetailsBtn.addEventListener('click', () => {
        const productName = card.querySelector('h3').textContent;
        showNotification(`Learn more about ${productName} - Coming Soon!`, 'info');
    });
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
});

// ==========================================
// Smooth Scroll Enhancement
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's the login link (handled separately)
        if (href === '#login') {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// Add Active Class to Navigation on Scroll
// ==========================================

window.addEventListener('scroll', () => {
    let current = '';
    
    // Get all sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    // Update nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// ==========================================
// Add Mobile Menu Styles
// ==========================================

const mobileMenuStyle = document.createElement('style');
mobileMenuStyle.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background-color: white;
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0,0,0,0.05);
            gap: 0;
            padding: 20px 0;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            width: 100%;
            padding: 15px 0;
            border-bottom: 1px solid #f0f0f0;
        }
        
        .nav-menu li:last-child {
            border-bottom: none;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;
document.head.appendChild(mobileMenuStyle);

// ==========================================
// Lazy Loading Animation
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation keyframes
const lazyLoadStyle = document.createElement('style');
lazyLoadStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(lazyLoadStyle);

// Observe product cards
productCards.forEach(card => {
    observer.observe(card);
});

// Observe feature items
document.querySelectorAll('.feature-item').forEach(item => {
    observer.observe(item);
});

// Observe testimonial cards
document.querySelectorAll('.testimonial-card').forEach(card => {
    observer.observe(card);
});

// ==========================================
// Form Validation Enhancement
// ==========================================

const inputs = document.querySelectorAll('input, textarea');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.type === 'email') {
            input.style.borderColor = validateEmail(input.value) ? '#28a745' : '#dc3545';
        } else if (input.type === 'password') {
            input.style.borderColor = input.value.length >= 6 ? '#28a745' : '#dc3545';
        }
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = 'var(--border-color)';
    });
});

// ==========================================
// Initialize on Page Load
// ==========================================

window.addEventListener('load', () => {
    console.log('Insurance Company UI Loaded Successfully');
    
    // Log analytics (placeholder)
    logAnalytics('Page Load', {
        page: window.location.pathname,
        timestamp: new Date()
    });
});

// Analytics function placeholder
function logAnalytics(event, data) {
    console.log(`[Analytics] ${event}:`, data);
}

// ==========================================
// Keyboard Navigation
// ==========================================

document.addEventListener('keydown', (e) => {
    // Tab to navigate through elements
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll('a, button, input, textarea');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// ==========================================
// Print Friendly Styles
// ==========================================

const printStyle = document.createElement('style');
printStyle.media = 'print';
printStyle.textContent = `
    .navbar, .footer {
        display: none;
    }
    
    body {
        background: white;
        color: black;
    }
    
    .btn {
        border: 1px solid black;
        color: black;
        background: white;
    }
`;
document.head.appendChild(printStyle);

// ==========================================
// Performance Monitoring
// ==========================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    });
}

console.log('%cInsurance Company UI Loaded', 'color: #0066cc; font-size: 16px; font-weight: bold;');
console.log('%cVersion: 1.0.0', 'color: #666; font-size: 12px;');
