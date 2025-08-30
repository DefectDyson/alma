// Clean Soul Animation System - No Fragmentation
document.addEventListener('DOMContentLoaded', function() {
    const soulText = document.getElementById('soulText');
    
    // Simple clean animation without fragmenting text
    if (soulText) {
        // Add a subtle fade-in animation class
        soulText.classList.add('clean-fade-in');
        
        // Add clean paragraph styling
        const paragraphs = soulText.querySelectorAll('p, div');
        paragraphs.forEach((paragraph, index) => {
            if (!paragraph.classList.contains('signature-line')) {
                paragraph.style.opacity = '0';
                paragraph.style.transform = 'translateY(20px)';
                paragraph.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                paragraph.style.animationDelay = `${index * 0.2}s`;
                
                // Trigger animation
                setTimeout(() => {
                    paragraph.style.opacity = '1';
                    paragraph.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
        
        // Special handling for signature line
        const signatureLine = soulText.querySelector('.signature-line');
        if (signatureLine) {
            signatureLine.style.opacity = '0';
            signatureLine.style.transform = 'translateY(20px)';
            signatureLine.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            
            setTimeout(() => {
                signatureLine.style.opacity = '1';
                signatureLine.style.transform = 'translateY(0)';
            }, paragraphs.length * 200 + 500);
        }
    }
    
    // Add clean styling
    if (!document.querySelector('#clean-soul-styles')) {
        const style = document.createElement('style');
        style.id = 'clean-soul-styles';
        style.textContent = `
            .clean-fade-in {
                position: relative;
            }
            
            .soul-text-swarm {
                line-height: 1.7;
                font-size: 1.1rem;
            }
            
            .soul-text-swarm p {
                margin-bottom: 1.5em;
            }
            
            .signature-line {
                font-style: italic;
                text-align: right;
                margin-top: 2em;
                opacity: 0.8;
            }
            
            .fill-gap {
                transition: all 0.3s ease;
            }
            
            .fill-gap:hover {
                color: rgba(212, 175, 55, 0.9);
                text-shadow: 0 0 5px rgba(212, 175, 55, 0.3);
            }
        `;
        document.head.appendChild(style);
    }
});