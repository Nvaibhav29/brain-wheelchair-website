// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const elementPosition = element.offsetTop - navHeight;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// FAQ Toggle
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Buy Modal Functions
function openBuyModal(plan, price) {
    const modal = document.getElementById('buyModal');
    document.getElementById('selectedPlan').value = plan;
    document.getElementById('selectedPrice').value = price;
    document.getElementById('displayPlan').textContent = plan;
    document.getElementById('displayPrice').textContent = '$' + price.toLocaleString();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBuyModal() {
    const modal = document.getElementById('buyModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('buyModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'buyModal') {
        closeBuyModal();
    }
});

// Handle buy form submission
function handleBuySubmit(event) {
    event.preventDefault();
    
    const plan = document.getElementById('selectedPlan').value;
    const price = document.getElementById('selectedPrice').value;
    const firstName = document.getElementById('buyFirstName').value;
    const lastName = document.getElementById('buyLastName').value;
    const email = document.getElementById('buyEmail').value;
    const phone = document.getElementById('buyPhone').value;
    const address = document.getElementById('buyAddress').value;
    const city = document.getElementById('buyCity').value;
    const state = document.getElementById('buyState').value;
    const zip = document.getElementById('buyZip').value;
    const country = document.getElementById('buyCountry').value;
    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;
    
    // Create order summary
    const orderDetails = {
        plan: plan,
        price: price,
        customer: {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone
        },
        shipping: {
            address: address,
            city: city,
            state: state,
            zip: zip,
            country: country
        },
        paymentType: paymentType,
        orderDate: new Date().toISOString()
    };
    
    // Log order to console (in production, this would be sent to a server)
    console.log('Order submitted:', orderDetails);
    
    // Show success message
    alert(`Thank you for your order, ${firstName}!\n\nOrder Summary:\n- Plan: ${plan}\n- Price: $${Number(price).toLocaleString()}\n- Payment: ${paymentType}\n\nOur team will contact you at ${email} within 24 hours to finalize your order and schedule delivery.\n\nOrder ID: NM-${Date.now()}`);
    
    // Close modal and reset form
    closeBuyModal();
    document.getElementById('buyForm').reset();
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create contact details
    const contactDetails = {
        name: name,
        email: email,
        phone: phone,
        subject: subject,
        message: message,
        submittedAt: new Date().toISOString()
    };
    
    // Log to console (in production, this would be sent to a server)
    console.log('Contact form submitted:', contactDetails);
    
    // Show success message
    alert(`Thank you for contacting us, ${name}!\n\nWe've received your message and will respond to ${email} within 24 hours.\n\nReference ID: NM-CONTACT-${Date.now()}`);
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .benefit-card, .testimonial-card, .pricing-card, .tech-step');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Add smooth hover effect to cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card, .benefit-card, .testimonial-card, .pricing-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBuyModal();
    }
});

// Add active state to nav links on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Prevent form submissions from causing page refresh
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Pricing card interaction
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('pricing-button')) {
                // Highlight the card
                pricingCards.forEach(c => c.style.transform = 'scale(1)');
                this.style.transform = 'scale(1.02)';
            }
        });
    });
});

console.log('NeuroMobility Website Loaded Successfully! 🧠⚡');
