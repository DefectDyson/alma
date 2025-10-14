// AI Integration for Living Confession
const AI_CONFIG = {
    productId: '104851',
    apiToken: 'ju-maKa4EZqlxycdwxF8r77__4DE3loeBtcsSNazF5q3Mr6IHOmvX2F7anihIXMvVOA0bDrKj914No80',
    model: 'mixtral', // Using available model for creative output
    apiUrl: 'https://api.infomaniak.com/1/ai/'
};

class AlmaAI {
    constructor() {
        this.userChoices = {};
        this.allGapsFilled = false;
    }

    // Track user selections
    trackSelection(gapId, selectedText) {
        this.userChoices[gapId] = selectedText;
        this.checkIfComplete();
        
        // Trigger magical text transformation
        this.applyMagicalTransformation(gapId, selectedText);
    }
    
    // Apply visual magic when text changes
    applyMagicalTransformation(gapId, selectedText) {
        const soulText = document.getElementById('soulText');
        if (!soulText) return;
        
        // Add transforming class for subtle glow animation
        soulText.classList.add('text-transforming');
        
        // Apply text variations based on selection
        this.enhanceRelatedWords(gapId, selectedText);
        
        // Remove animation class after completion
        setTimeout(() => {
            soulText.classList.remove('text-transforming');
        }, 2000);
    }
    
    // Enhanced words based on selection - make specific words glow
    enhanceRelatedWords(gapId, selectedText) {
        // Define mood mappings
        const moodMap = {
            'forbidden desire': { intensity: 'high', tone: 'dark' },
            'secret obsession': { intensity: 'high', tone: 'mysterious' },
            'midnight confession': { intensity: 'medium', tone: 'intimate' },
            'darkest fantasy': { intensity: 'extreme', tone: 'dark' },
            'unfinished symphony': { intensity: 'medium', tone: 'artistic' },
            'forbidden sonnet': { intensity: 'high', tone: 'poetic' },
            'pure intoxication': { intensity: 'extreme', tone: 'sensual' },
            'divine addiction': { intensity: 'high', tone: 'spiritual' }
        };
        
        const mood = moodMap[selectedText] || { intensity: 'medium', tone: 'neutral' };
        const soulText = document.getElementById('soulText');
        
        // Define words to enhance based on selection
        const wordEnhancements = {
            // Gentleman types
            'distinguished gentlemen': ['cultured', 'respect', 'groomed', 'sophisticated'],
            'sophisticated souls': ['witty', 'conversations', 'profound', 'understand'],
            'cultured connoisseurs': ['opera', 'theater', 'piano', 'versatile'],
            'refined admirers': ['passion', 'respect', 'moments', 'feeling'],
            // Memories
            'vintage champagne': ['champagne', 'bubbles', 'golden', 'savor'],
            'forbidden perfume': ['scent', 'linger', 'dreams', 'haunt'],
            'silk against skin': ['touch', 'sensual', 'intimate', 'skin'],
            'whispered secrets': ['whisper', 'secrets', 'conversations', 'understood'],
            // Cultural dates
            'the opera\'s velvet darkness': ['opera', 'cultured', 'darkness', 'moments'],
            'an exclusive art vernissage': ['art', 'exclusive', 'creative', 'unique'],
            'theater\'s golden glow': ['theater', 'golden', 'glow', 'performance'],
            'a private jazz lounge': ['jazz', 'private', 'intimate', 'rhythm'],
            // Passion styles
            'genuine feeling': ['feeling', 'genuine', 'heart', 'truly'],
            'intoxicating intensity': ['intense', 'passion', 'tingling', 'thrilling'],
            'tender fire': ['tender', 'fire', 'gentle', 'burning'],
            'delicate urgency': ['delicate', 'urgent', 'desire', 'anticipation']
        };
        
        const wordsToEnhance = wordEnhancements[selectedText] || ['skin', 'touch', 'desire'];
        
        // Apply subtle enhancement to related words
        this.highlightWords(soulText, wordsToEnhance);
    }
    
    // Highlight specific words with magical transformation
    highlightWords(container, words) {
        // Add container transformation effect
        container.classList.add('text-area-transforming');
        
        // Create magical dust particles around the container
        this.createMagicalDust(container, 5);
        
        // Get all text nodes only, avoiding fill-gap elements
        const walker = document.createTreeWalker(
            container,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    // Skip text inside fill-gap elements
                    if (node.parentElement.classList.contains('fill-gap')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );
        
        const textNodes = [];
        let node;
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }
        
        // Process each text node with staggered animation
        textNodes.forEach((textNode, index) => {
            const text = textNode.textContent;
            let hasMatch = false;
            
            // Check if any word matches
            words.forEach(word => {
                const regex = new RegExp(`\\b${word}\\b`, 'gi');
                if (regex.test(text)) {
                    hasMatch = true;
                }
            });
            
            if (hasMatch) {
                // Stagger the animation for each matching node
                setTimeout(() => {
                    // Create a span to wrap the text node
                    const span = document.createElement('span');
                    span.className = 'text-transform-wrapper';
                    let enhancedText = text;
                    
                    // Wrap matching words with magical morphing
                    words.forEach(word => {
                        const regex = new RegExp(`\\b(${word})\\b`, 'gi');
                        enhancedText = enhancedText.replace(regex, '<span class="word-morphing">$1</span>');
                    });
                    
                    span.innerHTML = enhancedText;
                    textNode.parentNode.replaceChild(span, textNode);
                    
                    // Add extra sparkle to morphing words
                    span.querySelectorAll('.word-morphing').forEach(morphWord => {
                        this.addSparkleEffect(morphWord);
                    });
                    
                    // Remove the wrapper span after animation
                    setTimeout(() => {
                        while (span.firstChild) {
                            if (span.firstChild.nodeType === Node.ELEMENT_NODE && 
                                span.firstChild.classList.contains('word-morphing')) {
                                // Replace word-morphing span with its text content
                                const textContent = span.firstChild.textContent;
                                span.firstChild.replaceWith(textContent);
                            } else {
                                span.parentNode.insertBefore(span.firstChild, span);
                            }
                        }
                        span.remove();
                    }, 2500);
                }, index * 100); // Stagger by 100ms per text node
            }
        });
        
        // Remove container transformation class after all animations
        setTimeout(() => {
            container.classList.remove('text-area-transforming');
        }, 3000);
    }
    
    // Create magical dust particles - subtle and contained
    createMagicalDust(container, count) {
        // Fewer, subtler particles
        for (let i = 0; i < Math.min(count, 3); i++) {
            setTimeout(() => {
                const dust = document.createElement('div');
                dust.className = 'magic-dust';
                
                // Position within container bounds
                dust.style.left = Math.random() * 80 + 10 + '%';
                dust.style.top = Math.random() * 80 + 10 + '%';
                
                container.appendChild(dust);
                
                setTimeout(() => dust.remove(), 1000);
            }, i * 100);
        }
    }
    
    // Add sparkle effect to individual words - subtle
    addSparkleEffect(element) {
        // Just add a brief glow, no particles
        element.style.filter = 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.8))';
        setTimeout(() => {
            element.style.filter = '';
        }, 800);
    }

    // Check if all gaps are filled
    checkIfComplete() {
        const requiredGaps = ['gentleman_type', 'memory', 'cultural_date', 'passion_style', 'date_choice', 'time_mood'];
        const filledGaps = Object.keys(this.userChoices);
        
        this.allGapsFilled = requiredGaps.every(gap => filledGaps.includes(gap));
        
        if (this.allGapsFilled && !document.getElementById('almaResponseBtn')) {
            this.showResponseButton();
            // Automatically generate response after short delay
            setTimeout(() => {
                this.generateResponse();
            }, 800);
        }
    }

    // Show the secret response button
    showResponseButton() {
        const container = document.querySelector('.soul-swarm-container');
        if (!container) return;

        const button = document.createElement('div');
        button.id = 'almaResponseBtn';
        button.className = 'alma-response-btn';
        button.innerHTML = `
            <span class="response-btn-text">Receive Alma's personal letter...</span>
            <span class="response-btn-glow"></span>
        `;
        
        // Button appears immediately with animation
        document.body.appendChild(button);

        button.addEventListener('click', () => this.generateResponse());
    }

    // Create the prompt for Alma's response
    createPrompt() {
        const choices = this.userChoices;
        
        const systemPrompt = `You are Alma, a passionate and cultured companion in Berlin with chestnut hair and green-brown eyes. 
        You are witty, sophisticated, and genuinely warm. You write personal letters that feel intimate yet playful.
        Write as if penning a handwritten note to someone special who has caught your attention.
        
        Your tone should be:
        - Flirtatious but tasteful
        - Personal and specific to their choices
        - Anticipatory and inviting
        - Genuine, not overly mysterious
        
        Keep it to 3-4 sentences that feel like the beginning of something beautiful.`;

        const userPrompt = `A distinguished gentleman has expressed interest in meeting me. Through his choices, I know:
        - He appreciates "${choices.gentleman_type}"
        - Our moments will linger like "${choices.memory}"
        - He envisions us at "${choices.cultural_date}"
        - He desires kisses with "${choices.passion_style}"
        - He suggests we meet on "${choices.date_choice}"
        - The city will glow in "${choices.time_mood}"
        
        Write my personal response letter to him, addressing his specific desires and suggesting our meeting.`;

        return { systemPrompt, userPrompt };
    }

    // Generate AI response
    async generateResponse() {
        const button = document.getElementById('almaResponseBtn');
        
        // Show loading state
        button.classList.add('loading');
        button.querySelector('.response-btn-text').textContent = 'Alma is composing her thoughts...';

        try {
            const { systemPrompt, userPrompt } = this.createPrompt();
            
            // Use proxy server endpoint
            const apiUrl = 'http://localhost:3001/api/chat';
            const requestBody = {
                model: AI_CONFIG.model,
                messages: [
                    {
                        role: 'system',
                        content: systemPrompt
                    },
                    {
                        role: 'user',
                        content: userPrompt
                    }
                ],
                temperature: 0.8,
                max_tokens: 150
            };
            
            console.log('Proxy API URL:', apiUrl);
            console.log('Request Body:', JSON.stringify(requestBody, null, 2));
            
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.text();
                console.error('API Error Response:', errorData);
                console.error('Status:', response.status);
                throw new Error(`API request failed: ${response.status} - ${errorData}`);
            }

            const data = await response.json();
            console.log('API Response:', data); // Debug log
            
            if (data.choices && data.choices[0] && data.choices[0].message) {
                const almaResponse = data.choices[0].message.content;
                this.showResponsePopup(almaResponse);
            } else {
                console.error('Unexpected API response structure:', data);
                alert('API Error: Unexpected response structure. Check console for details.');
            }
            
        } catch (error) {
            console.error('Error generating response:', error);
            alert(`API Connection Error: ${error.message}`);
        } finally {
            button.classList.remove('loading');
            button.querySelector('.response-btn-text').textContent = 'Hear Alma\'s whispered response...';
        }
    }

    // Fallback response if API fails
    getFallbackResponse() {
        const choices = this.userChoices;
        const responses = [
            `My dear admirer, your vision of ${choices.cultural_date} sounds absolutely divine, and I'm already imagining the spark between us. Let's make ${choices.date_choice} unforgettable – I'll be the woman who makes your pulse race with ${choices.passion_style}. Until then, I'm counting the moments...`,
            `How delightful that you appreciate ${choices.gentleman_type}! I can already feel our chemistry, lingering like ${choices.memory}. ${choices.date_choice} can't come soon enough – meet me when Berlin glows in ${choices.time_mood}, and let's write our own story.`,
            `You've painted such an enticing picture of our encounter. ${choices.cultural_date} with someone who understands ${choices.passion_style}? Yes, please. I'll be waiting for you ${choices.date_choice}, ready to exceed every expectation you've imagined.`
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Show the AI response in an elegant popup
    showResponsePopup(response) {
        // Remove existing popup if any
        const existingPopup = document.getElementById('almaResponsePopup');
        if (existingPopup) existingPopup.remove();

        const popup = document.createElement('div');
        popup.id = 'almaResponsePopup';
        popup.className = 'alma-response-popup';
        popup.innerHTML = `
            <div class="response-overlay"></div>
            <div class="response-container">
                <div class="response-header">Personal Letter</div>
                <div class="response-text">${response}</div>
                <div class="response-signature">— Yours in anticipation, Alma</div>
                <button class="response-close">×</button>
            </div>
        `;

        document.body.appendChild(popup);

        // Immediate fade in with AI effect
        requestAnimationFrame(() => {
            popup.classList.add('active');
        });

        // Close handlers
        const closeBtn = popup.querySelector('.response-close');
        const overlay = popup.querySelector('.response-overlay');
        
        const closePopup = () => {
            popup.classList.remove('active');
            setTimeout(() => popup.remove(), 300);
        };

        closeBtn.addEventListener('click', closePopup);
        overlay.addEventListener('click', closePopup);
    }
}

// Initialize AI integration
const almaAI = new AlmaAI();

// Export for use in word-selection.js
window.almaAI = almaAI;