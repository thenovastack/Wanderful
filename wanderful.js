/* WANDERFUL TRAVEL AGENCY - JAVASCRIPT */
/* ===================================== */

"use strict";

// ===== DESTINATIONS DATA =====
const destinations = [
    { 
        name: 'Bali, Indonesia', 
        price: '$1,299', 
        desc: 'Tropical paradise with beaches, temples & culture', 
        img: 'https://images.pexels.com/photos/3915857/pexels-photo-3915857.jpeg?w=500&h=300' 
    },
    { 
        name: 'Tokyo, Japan', 
        price: '$2,099', 
        desc: 'Modern metropolis meets ancient traditions', 
        img: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?w=500&h=300' 
    },
    { 
        name: 'Paris, France', 
        price: '$1,899', 
        desc: 'The city of love, art, and exquisite cuisine', 
        img: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?w=500&h=300' 
    },
];

// ===== TESTIMONIALS DATA =====
const testimonials = [
    { 
        name: 'Emma Johnson', 
        initials: 'EJ', 
        role: 'Adventure Seeker', 
        text: 'Wanderful made my dream trip to Bali unforgettable! Everything was perfectly organized.' 
    },
    { 
        name: 'Marco Garcia', 
        initials: 'MG', 
        role: 'Family Traveler', 
        text: 'Best family vacation ever! The guides were knowledgeable and the kids loved every moment.' 
    },
    { 
        name: 'Priya Patel', 
        initials: 'PP', 
        role: 'Solo Traveler', 
        text: 'Felt safe and supported throughout my journey. Wanderful truly cares about their travelers.' 
    }
];

// ===== LOAD DESTINATIONS =====
function loadDestinations() {
    const destGrid = document.getElementById('destGrid');
    
    destinations.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'dest-card';
        card.innerHTML = `
            <div class="dest-image">
                <img src="${dest.img}" alt="${dest.name}" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div class="dest-info">
                <h3>${dest.name}</h3>
                <p>${dest.desc}</p>
                <div class="price">${dest.price}</div>
                <button onclick="bookNow('${dest.name}')">Book Now</button>
            </div>
        `;
        destGrid.appendChild(card);
    });
}

// ===== LOAD TESTIMONIALS =====
function loadTestimonials() {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    
    testimonials.forEach(t => {
        const review = document.createElement('div');
        review.className = 'testimonial';
        review.innerHTML = `
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <p>"${t.text}"</p>
            <div class="author">
                <div class="author-avatar">${t.initials}</div>
                <div class="author-info">
                    <h4>${t.name}</h4>
                    <p>${t.role}</p>
                </div>
            </div>
        `;
        testimonialsGrid.appendChild(review);
    });
}

// ===== SHOW TOAST NOTIFICATION =====
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== SEARCH TRIP =====
function searchTrip() {
    const dest = document.getElementById('destination').value;
    if(dest) {
        showToast(`🔍 Searching trips to ${dest}...`);
        // Scroll to destinations section
        setTimeout(() => {
            document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    } else {
        showToast('⚠️ Please enter a destination!');
    }
}

// ===== BOOK NOW =====
function bookNow(dest) {
    showToast(`✈️ Starting booking for ${dest}...`);
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const scrollTop = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if(window.scrollY > 300) {
            scrollTop.classList.add('show');
        } else {
            scrollTop.classList.remove('show');
        }
    });
    
    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== MOBILE MENU TOGGLE =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ===== CTA BUTTON =====
function initCTAButton() {
    const ctaBtn = document.querySelector('.cta-btn');
    
    if(ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            showToast('🎉 Booking page opening...');
        });
    }
}

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if(href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== SEARCH BUTTON FUNCTIONALITY =====
function initSearchButton() {
    const searchBtn = document.querySelector('.search-btn');
    
    if(searchBtn) {
        searchBtn.addEventListener('click', searchTrip);
    }
    
    // Allow Enter key to search
    const destInput = document.getElementById('destination');
    if(destInput) {
        destInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                searchTrip();
            }
        });
    }
}

// ===== HOVER EFFECTS =====
function initHoverEffects() {
    // Destination cards
    document.querySelectorAll('.dest-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 15px 35px rgba(0,0,0,.2)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 5px 15px rgba(0,0,0,.1)';
        });
    });
    
    // Feature boxes
    document.querySelectorAll('.feature-box').forEach(box => {
        box.addEventListener('mouseenter', () => {
            box.style.transform = 'translateY(-10px)';
        });
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'translateY(0)';
        });
    });
}

// ===== INITIALIZE ALL =====
function initApp() {
    console.log('%cWanderful Travel Agency Loaded ✈️', 'font-size:20px;color:#E63946;font-weight:bold;');
    
    loadDestinations();
    loadTestimonials();
    initScrollToTop();
    initMobileMenu();
    initCTAButton();
    initSmoothScroll();
    initSearchButton();
    initHoverEffects();
    
    // Show welcome message
    setTimeout(() => {
        showToast('👋 Welcome to Wanderful!');
    }, 500);
}

// ===== RUN ON PAGE LOAD =====
if(document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ===== ADDITIONAL UTILITIES =====

// Format currency
function formatCurrency(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Debounce function for scroll events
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

// Log browser info (for debugging)
console.log('Browser: ' + navigator.userAgent);
console.log('Page loaded at: ' + new Date().toLocaleTimeString());