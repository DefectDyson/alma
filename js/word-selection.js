// Word Selection Popup System
function initializeWordSelection() {
    const overlay = document.getElementById('wordSelectionOverlay');
    const container = document.getElementById('wordSelectionContainer');
    let currentGap = null;
    
    // Word options for each gap - sophisticated choices for gentlemen
    const wordOptions = {
        gentleman_type: [
            "distinguished gentlemen",
            "sophisticated souls", 
            "cultured connoisseurs",
            "refined admirers"
        ],
        memory: [
            "vintage champagne",
            "forbidden perfume",
            "silk against skin",
            "whispered secrets"
        ],
        cultural_date: [
            "the opera's velvet darkness",
            "an exclusive art vernissage",
            "theater's golden glow",
            "a private jazz lounge"
        ],
        passion_style: [
            "genuine feeling",
            "intoxicating intensity",
            "tender fire",
            "delicate urgency"
        ],
        date_choice: [
            "Friday, December 13th",
            "Saturday evening",
            "a moonlit Thursday",
            "Sunday afternoon"
        ],
        time_mood: [
            "golden twilight",
            "midnight blue",
            "champagne sunset",
            "crimson dusk"
        ]
    };
    
    // Setup click handlers for fill gaps
    document.querySelectorAll('.fill-gap').forEach(gap => {
        gap.addEventListener('click', function(e) {
            e.stopPropagation();
            openWordSelection(gap);
        });
    });
    
    // Function to open word selection popup
    function openWordSelection(gap) {
        currentGap = gap;
        const gapId = gap.getAttribute('data-id');
        const options = wordOptions[gapId] || [];
        
        // Clear previous options
        container.innerHTML = '';
        
        // Add options to container
        options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'word-option';
            optionDiv.textContent = option;
            optionDiv.addEventListener('click', function(e) {
                e.stopPropagation();
                selectWord(option);
            });
            container.appendChild(optionDiv);
        });
        
        // Show overlay
        overlay.classList.add('active');
    }
    
    // Function to select a word
    function selectWord(word) {
        if (currentGap) {
            currentGap.textContent = word;
            currentGap.classList.add('filled');
            
            // Track selection for AI integration
            const gapId = currentGap.getAttribute('data-id');
            if (window.almaAI) {
                window.almaAI.trackSelection(gapId, word);
            }
            
            closeWordSelection();
        }
    }
    
    // Function to close popup
    function closeWordSelection() {
        overlay.classList.remove('active');
        currentGap = null;
    }
    
    // Close on overlay click (outside container)
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeWordSelection();
        }
    });
    
    // Prevent container clicks from closing
    container.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

// Initialize after age verification
document.addEventListener('DOMContentLoaded', function() {
    // Wait for age verification to complete
    const checkAgeVerification = setInterval(() => {
        if (document.body.classList.contains('age-verified')) {
            clearInterval(checkAgeVerification);
            setTimeout(() => {
                initializeWordSelection();
            }, 100);
        }
    }, 100);
});