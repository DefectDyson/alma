// Age Verification System
document.addEventListener('DOMContentLoaded', function() {
    const ageGate = document.getElementById('ageGate');
    const ageYesBtn = document.getElementById('ageYes');
    const ageNoBtn = document.getElementById('ageNo');
    const body = document.body;
    
    // Always show age gate on page load
    showAgeGate();
    
    function showAgeGate() {
        body.classList.add('age-restricted');
        
        // Handle "Yes" button
        ageYesBtn.addEventListener('click', function() {
            // Add smooth transition
            ageGate.classList.add('hidden');
            body.classList.remove('age-restricted');
            body.classList.add('age-verified');
            
            // Initialize app after delay
            setTimeout(() => {
                initializeApp();
            }, 500);
        });
        
        // Handle "No" button
        ageNoBtn.addEventListener('click', function() {
            // Redirect to a safe page
            window.location.href = 'https://www.google.com';
        });
        
        // Add hover effects to age gate buttons
        const ageButtons = document.querySelectorAll('.age-btn');
        ageButtons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            btn.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });
    }
    
    function initializeApp() {
        // Initialize all interactive elements after age verification
        updateHoverElements();
        initializeNavigation();
        initializeFormHandlers();
    }
});

// Custom cursor
const cursor = document.getElementById('cursor');
let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2;

let isHoveringInteractive = false;

// Initialize cursor position immediately
cursor.style.left = cursorX - 20 + 'px';
cursor.style.top = cursorY - 20 + 'px';

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.8;
    cursorY += (mouseY - cursorY) * 0.8;
    
    cursor.style.left = cursorX - 20 + 'px';
    cursor.style.top = cursorY - 20 + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effects
function updateHoverElements() {
    const hoverElements = document.querySelectorAll('a, button, .social-dot, .gallery-item, .lang-option, .editorial-nav-item, .fill-gap, .selection-item, .ai-letter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            isHoveringInteractive = true;
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            isHoveringInteractive = false;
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

// Initialize navigation
function initializeNavigation() {
    // Navigation link clicks
    document.querySelectorAll('.nav-links-vertical a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });

    // Reserve/Go Private button
    const reserveBtn = document.querySelector('.reserve-btn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('vip-lounge');
        });
    }

    // Language toggle
    document.querySelectorAll('.lang-option').forEach(lang => {
        lang.addEventListener('click', () => {
            document.querySelectorAll('.lang-option').forEach(l => l.classList.remove('active'));
            lang.classList.add('active');
        });
    });
}

// Initialize form handlers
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
        button.addEventListener('click', () => {
            const targetStory = button.getAttribute('data-story');
            
            // Remove active class from all nav items and panels
            document.querySelectorAll('.editorial-nav-item').forEach(item => {
                item.classList.remove('active');
            });
            document.querySelectorAll('.story-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            const targetPanel = document.getElementById(targetStory);
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // Initialize word selection for Soul section
                if (targetStory === 'about-story') {
                    setTimeout(() => {
                        if (typeof initializeWordSelection === 'function') {
                            initializeWordSelection();
                        }
                        updateHoverElements(); // Update hover effects for new elements
                    }, 100);
                }
            }
        });
    });
    
    // Initialize word selection immediately for the active Soul panel
    setTimeout(() => {
        if (typeof initializeWordSelection === 'function') {
            initializeWordSelection();
        }
        updateHoverElements();
    }, 100);
}

