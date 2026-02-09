// ==================== SCROLL PROGRESS ====================
const scrollProgress = document.querySelector('.scroll-progress');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    
    if (scrollProgress) {
        scrollProgress.style.width = scrolled + '%';
    }
    
    // Back to top visibility
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        if (scrollTop > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

// ==================== BACK TO TOP ====================
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== MOBILE MENU ====================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('nav');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenuToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Close menu when link is clicked
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Close menu when clicking outside
document.addEventListener('click', function(e) {
    if (nav && !nav.contains(e.target) && !mobileMenuToggle?.contains(e.target)) {
        mobileMenuToggle?.classList.remove('active');
        nav?.classList.remove('active');
    }
});

// ==================== FORM HANDLING ====================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message'),
            timestamp: new Date().toLocaleString()
        };
        
        // Store in localStorage
        let submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push(data);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
        
        // Show success message
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Správa odoslaná!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        
        setTimeout(() => {
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// ==================== NEWSLETTER SIGNUP ====================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        const submitBtn = this.querySelector('button');
        const originalText = submitBtn.textContent;
        
        // Store email
        let subscribers = JSON.parse(localStorage.getItem('newsletter') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletter', JSON.stringify(subscribers));
        }
        
        // Show success
        submitBtn.textContent = '✓ Prihlásené!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        
        setTimeout(() => {
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 2000);
    });
}

// ==================== INTERSECTION OBSERVER ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
});

// ==================== PAGE LOAD ANIMATIONS ====================
window.addEventListener('load', function() {
    document.querySelectorAll('.reveal').forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('active');
        }, index * 100);
    });
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== CARD HOVER ====================
document.querySelectorAll('.card, .about-card, .obor-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== FORM FOCUS GLOW ====================
document.querySelectorAll('input, textarea, button').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 20px rgba(62, 122, 176, 0.5)';
    });
    
    element.addEventListener('blur', function() {
        this.style.boxShadow = 'none';
    });
});

// ==================== IMAGE LAZY LOADING ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== ACCESSIBILITY ====================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        mobileMenuToggle?.classList.remove('active');
        nav?.classList.remove('active');
    }
});

// ==================== ANALYTICS TRACKING ====================
function trackEvent(eventName, eventData = {}) {
    const event = {
        name: eventName,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        ...eventData
    };
    
    let events = JSON.parse(localStorage.getItem('analytics') || '[]');
    events.push(event);
    localStorage.setItem('analytics', JSON.stringify(events.slice(-100)));
}

// Track page visits
trackEvent('page_view', { page: document.title });

// Track form interactions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function() {
        trackEvent('form_submit', { formName: this.className });
    });
});

console.log('✓ Všetky JS skrypty načítané úspešne!');