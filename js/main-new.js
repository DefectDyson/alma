// Initialize app directly without age gate
document.addEventListener('DOMContentLoaded', function() {
    // Initialize app immediately
    initializeApp();
    
    function initializeApp() {
        // Initialize all app features
        updateHoverElements();
        initializeNavigation();
        initializeFormHandlers();
    }
});

// Custom cursor
const cursor = document.getElementById('cursor');
let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.2;
    cursorY += dy * 0.2;
    
    cursor.style.left = cursorX - 20 + 'px';
    cursor.style.top = cursorY - 20 + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Enhanced hover effects for all interactive elements
function updateHoverElements() {
    const hoverElements = document.querySelectorAll('a, button, .interactive, .fill-gap');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// Initialize hover elements on page load (after age verification)
updateHoverElements();

// Menu toggle
const menuToggle = document.getElementById('menuToggle');
const galleryOverlay = document.getElementById('galleryOverlay');

if (menuToggle && galleryOverlay) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        galleryOverlay.classList.toggle('active');
    });
}

// Section Navigation
let currentSection = 'home';

function showSection(sectionId) {
    console.log('Navigating to section:', sectionId);
    
    // Hide all sections first
    document.querySelectorAll('.section-page').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    // Hide home if navigating away
    if (sectionId !== 'home') {
        document.getElementById('home').style.display = 'none';
    } else {
        document.getElementById('home').style.display = 'block';
    }
    
    // Show selected section
    if (sectionId !== 'home') {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            console.log('Found section:', sectionId);
            targetSection.style.display = 'block';
            setTimeout(() => {
                targetSection.classList.add('active');
                // Re-initialize story navigation if entering About section
                if (sectionId === 'about') {
                    initializeStoryNavigation();
                }
            }, 10);
        } else {
            console.error('Section not found:', sectionId);
        }
    }
    
    currentSection = sectionId;
}

// Initialize navigation - DISABLED FOR PRESENTATION
function initializeNavigation() {
    // Navigation link clicks - BLOCKED
    document.querySelectorAll('.nav-links-vertical a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // DISABLED - Only show home
            // const targetId = link.getAttribute('href').substring(1);
            // showSection(targetId);
        });
    });
    
    // Reserve button - BLOCKED
    const reserveBtn = document.querySelector('.reserve-btn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // DISABLED - Only show home
            // showSection('vip-lounge');
        });
    }
    
    // Story navigation - DISABLED
    // initializeStoryNavigation();
}

// Form handlers
function initializeFormHandlers() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Your request has been sent. We will contact you soon.');
        });
    }
}

// Parallax effect on scroll
let scrollY = 0;
window.addEventListener('wheel', (e) => {
    const floatingText = document.querySelector('.floating-text');
    if (floatingText) {
        scrollY += e.deltaY * 0.5;
        floatingText.style.transform = `translateY(${scrollY * 0.1}px)`;
    }
});

// Editorial Navigation in About Section - Initialize after DOM load
function initializeStoryNavigation() {
    document.querySelectorAll('.editorial-nav-item').forEach(button => {
        button.addEventListener('click', function() {
            const targetStory = this.getAttribute('data-story');
            
            // Update active states
            document.querySelectorAll('.editorial-nav-item').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Switch stories
            document.querySelectorAll('.story-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            
            const targetPanel = document.getElementById(targetStory);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}