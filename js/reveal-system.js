// Reveal Animation System for Option C
// Progressive content revelation with elegant animations

class RevealSystem {
    constructor() {
        this.init();
    }

    init() {
        this.createRevealControls();
        this.bindEvents();
        this.prepareTextSegments();
    }

    createRevealControls() {
        const containers = document.querySelectorAll('.soul-swarm-container');
        
        containers.forEach(container => {
            const textSwarm = container.querySelector('.soul-text-swarm');
            if (!textSwarm) return;

            // Mark as collapsed initially
            textSwarm.classList.add('collapsed');

            // Create reveal control button
            const revealControl = document.createElement('div');
            revealControl.className = 'reveal-control';
            revealControl.innerHTML = 'Reveal Secrets';
            revealControl.setAttribute('data-target', textSwarm.id || `swarm-${Date.now()}`);
            
            if (!textSwarm.id) {
                textSwarm.id = `swarm-${Date.now()}`;
            }

            container.appendChild(revealControl);
        });
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('reveal-control')) {
                this.toggleReveal(e.target);
            }
        });

        // Auto-reveal on story panel activation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('story-nav-item')) {
                setTimeout(() => {
                    this.autoRevealContent();
                }, 300);
            }
        });
    }

    toggleReveal(control) {
        const targetId = control.getAttribute('data-target');
        const textSwarm = document.getElementById(targetId);
        
        if (!textSwarm) return;

        const isExpanded = textSwarm.classList.contains('expanded');
        
        if (isExpanded) {
            // Collapse
            textSwarm.classList.remove('expanded');
            textSwarm.classList.add('collapsed');
            control.classList.remove('expanded');
            control.innerHTML = 'Reveal Secrets';
            
            this.animateCollapse(textSwarm);
        } else {
            // Expand
            textSwarm.classList.remove('collapsed');
            textSwarm.classList.add('expanded');
            control.classList.add('expanded');
            control.innerHTML = 'Hide Secrets';
            
            this.animateExpansion(textSwarm);
        }
    }

    animateExpansion(element) {
        // Add reveal animation to text segments
        const segments = element.querySelectorAll('.text-segment');
        segments.forEach((segment, index) => {
            segment.style.animationDelay = `${index * 0.2}s`;
            segment.style.animation = 'revealText 0.8s ease forwards';
        });

        // Trigger sparkle effect
        this.createSparkleEffect(element);
    }

    animateCollapse(element) {
        // Smooth collapse animation
        element.style.transition = 'max-height 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    prepareTextSegments() {
        const textSwarms = document.querySelectorAll('.soul-text-swarm');
        
        textSwarms.forEach(swarm => {
            if (swarm.classList.contains('canvas-list')) return;
            
            const text = swarm.innerHTML;
            
            // Split text into meaningful segments (sentences)
            const sentences = text.split(/(?<=[.!?])\s+/);
            
            if (sentences.length > 1) {
                const segmentedHTML = sentences.map((sentence, index) => {
                    return `<span class="text-segment" style="animation-delay: ${index * 0.2}s">${sentence.trim()}</span>`;
                }).join(' ');
                
                swarm.innerHTML = segmentedHTML;
            }
        });
    }

    autoRevealContent() {
        // Auto-reveal content when switching between story panels
        const activePanel = document.querySelector('.story-panel.active');
        if (!activePanel) return;

        const textSwarm = activePanel.querySelector('.soul-text-swarm');
        const revealControl = activePanel.querySelector('.reveal-control');
        
        if (textSwarm && revealControl && textSwarm.classList.contains('collapsed')) {
            setTimeout(() => {
                this.toggleReveal(revealControl);
            }, 600);
        }
    }

    createSparkleEffect(element) {
        // Create subtle sparkle particles during reveal
        const rect = element.getBoundingClientRect();
        const container = element.parentElement;
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'magic-particle';
                sparkle.style.left = `${Math.random() * rect.width}px`;
                sparkle.style.top = `${Math.random() * rect.height}px`;
                sparkle.style.setProperty('--drift', `${(Math.random() - 0.5) * 100}px`);
                
                container.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 3000);
            }, i * 200);
        }
    }

    // Method to initialize reveal system when switching to Option C
    static initialize() {
        // Remove existing reveal system
        document.querySelectorAll('.reveal-control').forEach(el => el.remove());
        
        // Create new instance
        return new RevealSystem();
    }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('reveal-mode')) {
        RevealSystem.initialize();
    }
});

// Export for manual initialization
window.RevealSystem = RevealSystem;