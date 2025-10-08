// Add interactive elements to the orbital system
        document.addEventListener('DOMContentLoaded', function() {
            const centralOrb = document.querySelector('.central-orb');
            
            // Make central orb interactive
            centralOrb.addEventListener('mouseenter', function() {
                this.style.animation = 'central-pulse 0.8s ease-in-out infinite';
            });
            
            centralOrb.addEventListener('mouseleave', function() {
                this.style.animation = 'central-pulse 4s ease-in-out infinite';
            });
            
            // Add click effect to central orb
            centralOrb.addEventListener('click', function() {
                this.style.transform = 'translate(-50%, -50%) scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 150);
            });
            
            // Create additional floating elements on mouse move
            document.addEventListener('mousemove', function(e) {
                if (Math.random() > 0.98) { // Only create occasionally
                    createFloatingElement(e.clientX, e.clientY);
                }
            });
            
            function createFloatingElement(x, y) {
                const element = document.createElement('div');
                element.classList.add('data-point');
                element.style.position = 'fixed';
                element.style.left = x + 'px';
                element.style.top = y + 'px';
                element.style.background = Math.random() > 0.5 ? 'var(--neon-blue)' : 'var(--neon-purple)';
                element.style.animation = `float-away ${2 + Math.random() * 3}s forwards`;
                
                document.body.appendChild(element);
                
                // Remove element after animation
                setTimeout(() => {
                    if (element.parentNode) {
                        element.parentNode.removeChild(element);
                    }
                }, 5000);
            }
            
            // Add CSS for floating animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes float-away {
                    0% {
                        transform: translate(0, 0) scale(1);
                        opacity: 0.8;
                    }
                    100% {
                        transform: translate(${Math.random() > 0.5 ? '-' : ''}${50 + Math.random() * 100}px, -100px) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        });