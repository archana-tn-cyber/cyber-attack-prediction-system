/**
 * Cyber Attack Prediction System - Advanced Animations
 * Handles all background animations, particle effects, and visual enhancements
 * Version: 3.0
 */

class CyberAnimations {
    constructor() {
        this.particles = [];
        this.isAnimating = true;
        this.init();
    }

    init() {
        this.createCyberGrid();
        this.createParticleField();
        this.createScanningEffect();
        this.createGlitchEffect();
        this.startAnimationLoop();
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.resizeCanvas();
        });
    }

    /**
     * Creates cyber grid background
     */
    createCyberGrid() {
        const gridCanvas = document.createElement('canvas');
        gridCanvas.id = 'cyber-grid-canvas';
        gridCanvas.style.position = 'fixed';
        gridCanvas.style.top = '0';
        gridCanvas.style.left = '0';
        gridCanvas.style.width = '100%';
        gridCanvas.style.height = '100%';
        gridCanvas.style.pointerEvents = 'none';
        gridCanvas.style.zIndex = '0';
        gridCanvas.style.opacity = '0.3';
        document.body.insertBefore(gridCanvas, document.body.firstChild);
        
        this.gridCtx = gridCanvas.getContext('2d');
        this.resizeGridCanvas();
        
        this.drawGrid();
    }

    resizeGridCanvas() {
        const canvas = document.getElementById('cyber-grid-canvas');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    }

    drawGrid() {
        const canvas = document.getElementById('cyber-grid-canvas');
        if (!canvas || !this.gridCtx) return;
        
        const ctx = this.gridCtx;
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 0.5;
        
        // Draw vertical lines
        for (let x = 0; x < width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y < height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Draw diagonal lines for depth
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 0.3;
        for (let i = -200; i < width + 200; i += 80) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 200, height);
            ctx.stroke();
        }
        
        requestAnimationFrame(() => this.drawGrid());
    }

    /**
     * Creates floating particle field
     */
    createParticleField() {
        const particleCanvas = document.createElement('canvas');
        particleCanvas.id = 'particle-field';
        particleCanvas.style.position = 'fixed';
        particleCanvas.style.top = '0';
        particleCanvas.style.left = '0';
        particleCanvas.style.width = '100%';
        particleCanvas.style.height = '100%';
        particleCanvas.style.pointerEvents = 'none';
        particleCanvas.style.zIndex = '0';
        document.body.insertBefore(particleCanvas, document.body.firstChild);
        
        this.particleCtx = particleCanvas.getContext('2d');
        this.initParticles();
    }

    initParticles() {
        const canvas = document.getElementById('particle-field');
        if (!canvas) return;
        
        const width = canvas.width = window.innerWidth;
        const height = canvas.height = window.innerHeight;
        
        this.particles = [];
        const particleCount = 80;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.2,
                size: Math.random() * 3 + 1,
                alpha: Math.random() * 0.5 + 0.2,
                color: Math.random() > 0.7 ? '#06b6d4' : '#3b82f6'
            });
        }
    }

    resizeCanvas() {
        const canvas = document.getElementById('particle-field');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            this.initParticles();
        }
        this.resizeGridCanvas();
    }

    startAnimationLoop() {
        const animate = () => {
            if (!this.isAnimating) return;
            this.drawParticles();
            requestAnimationFrame(animate);
        };
        animate();
    }

    drawParticles() {
        const canvas = document.getElementById('particle-field');
        if (!canvas || !this.particleCtx) return;
        
        const ctx = this.particleCtx;
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.clearRect(0, 0, width, height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = width;
            if (particle.x > width) particle.x = 0;
            if (particle.y < 0) particle.y = height;
            if (particle.y > height) particle.y = 0;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.shadowColor = particle.color;
            ctx.shadowBlur = 8;
            ctx.globalAlpha = particle.alpha;
            ctx.fill();
            
            // Draw connections between nearby particles
            this.particles.forEach(other => {
                if (particle === other) return;
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.strokeStyle = `rgba(6, 182, 212, ${0.1 * (1 - distance/100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });
        
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    /**
     * Creates scanning line effect
     */
    createScanningEffect() {
        const scanCanvas = document.createElement('canvas');
        scanCanvas.id = 'scan-effect';
        scanCanvas.style.position = 'fixed';
        scanCanvas.style.top = '0';
        scanCanvas.style.left = '0';
        scanCanvas.style.width = '100%';
        scanCanvas.style.height = '100%';
        scanCanvas.style.pointerEvents = 'none';
        scanCanvas.style.zIndex = '1';
        document.body.appendChild(scanCanvas);
        
        this.scanCtx = scanCanvas.getContext('2d');
        this.scanY = 0;
        this.scanDirection = 1;
        
        this.animateScan();
    }

    animateScan() {
        const canvas = document.getElementById('scan-effect');
        if (!canvas || !this.scanCtx) return;
        
        const ctx = this.scanCtx;
        const width = canvas.width = window.innerWidth;
        const height = canvas.height = window.innerHeight;
        
        ctx.clearRect(0, 0, width, height);
        
        // Create gradient for scan line
        const gradient = ctx.createLinearGradient(0, this.scanY, 0, this.scanY + 30);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0)');
        gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.3)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, this.scanY, width, 30);
        
        // Update scan position
        this.scanY += this.scanDirection * 1.5;
        if (this.scanY > height || this.scanY < -30) {
            this.scanDirection *= -1;
        }
        
        requestAnimationFrame(() => this.animateScan());
    }

    /**
     * Creates random glitch effects
     */
    createGlitchEffect() {
        setInterval(() => {
            if (Math.random() > 0.9) {
                const glitchCanvas = document.createElement('canvas');
                glitchCanvas.style.position = 'fixed';
                glitchCanvas.style.top = '0';
                glitchCanvas.style.left = '0';
                glitchCanvas.style.width = '100%';
                glitchCanvas.style.height = '100%';
                glitchCanvas.style.pointerEvents = 'none';
                glitchCanvas.style.zIndex = '100';
                glitchCanvas.style.opacity = '0.3';
                document.body.appendChild(glitchCanvas);
                
                const ctx = glitchCanvas.getContext('2d');
                glitchCanvas.width = window.innerWidth;
                glitchCanvas.height = window.innerHeight;
                
                ctx.fillStyle = '#ff0055';
                ctx.fillRect(
                    Math.random() * glitchCanvas.width,
                    Math.random() * glitchCanvas.height,
                    Math.random() * 50 + 10,
                    Math.random() * 5 + 2
                );
                
                setTimeout(() => {
                    glitchCanvas.remove();
                }, 50);
            }
        }, 3000);
    }

    /**
     * Create radar animation for threat radar section
     */
    createRadarAnimation(canvasId, width, height) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        let angle = 0;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 2 - 10;
        
        function drawRadar() {
            ctx.clearRect(0, 0, width, height);
            
            // Draw circles
            for (let i = 1; i <= 4; i++) {
                ctx.beginPath();
                ctx.arc(centerX, centerY, radius * i / 4, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(6, 182, 212, ${0.2 * i})`;
                ctx.stroke();
            }
            
            // Draw cross lines
            ctx.beginPath();
            ctx.moveTo(centerX - radius, centerY);
            ctx.lineTo(centerX + radius, centerY);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - radius);
            ctx.lineTo(centerX, centerY + radius);
            ctx.stroke();
            
            // Draw sweeping line
            angle += 0.02;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + radius * Math.cos(angle),
                centerY + radius * Math.sin(angle)
            );
            ctx.strokeStyle = '#06b6d4';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw random blips
            for (let i = 0; i < 5; i++) {
                const blipAngle = Math.random() * Math.PI * 2;
                const blipDist = Math.random() * radius;
                const x = centerX + blipDist * Math.cos(blipAngle);
                const y = centerY + blipDist * Math.sin(blipAngle);
                
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(239, 68, 68, ${0.5 + Math.sin(Date.now() * 0.005) * 0.3})`;
                ctx.fill();
            }
            
            requestAnimationFrame(drawRadar);
        }
        
        drawRadar();
    }

    /**
     * Stop all animations (for cleanup)
     */
    stopAnimations() {
        this.isAnimating = false;
    }
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.cyberAnimations = new CyberAnimations();
    
    // Initialize radar if canvas exists
    setTimeout(() => {
        const radarCanvas = document.getElementById('radar-canvas');
        if (radarCanvas && window.cyberAnimations) {
            window.cyberAnimations.createRadarAnimation('radar-canvas', 200, 200);
        }
    }, 500);
});