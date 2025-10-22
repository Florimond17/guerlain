// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initCTAButton();
    initSmoothScroll();
});

// Création des particules flottantes
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Position aléatoire
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Délai d'animation aléatoire
    particle.style.animationDelay = (Math.random() * 8) + 's';
    
    // Durée d'animation variable
    particle.style.animationDuration = (6 + Math.random() * 4) + 's';
    
    container.appendChild(particle);
}

// Gestion du bouton CTA
function initCTAButton() {
    const ctaButton = document.getElementById('ctaButton');
    const campaignSection = document.getElementById('campaignSection');
    const heroSection = document.getElementById('heroSection');
    
    ctaButton.addEventListener('click', () => {
        // Masquer la section hero avec une transition
        heroSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        heroSection.style.opacity = '0';
        heroSection.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            heroSection.style.display = 'none';
            
            // Afficher la section campagne
            campaignSection.classList.remove('hidden');
            campaignSection.style.display = 'block';
            
            // Forcer le reflow pour déclencher l'animation
            campaignSection.offsetHeight;
            
            campaignSection.style.opacity = '1';
            campaignSection.style.transform = 'translateY(0)';
            
            // Scroll smooth vers la section
            setTimeout(() => {
                campaignSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        }, 800);
    });
}

// Animations au scroll
function initScrollAnimations() {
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
    
    // Observer les éléments avec data-aos
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
}

// Smooth scroll pour tous les liens
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Effet parallaxe léger au mouvement de la souris
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    const mainTitle = document.getElementById('mainTitle');
    if (mainTitle && window.innerWidth > 768) {
        mainTitle.style.transform = `translate(${moveX}px, ${moveY}px)`;
        mainTitle.style.transition = 'transform 0.3s ease-out';
    }
});

// Animation du logo au scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const logo = document.querySelector('.logo');
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scroll vers le bas
        logo.style.transform = 'translateY(-10px)';
        logo.style.opacity = '0.7';
    } else {
        // Scroll vers le haut
        logo.style.transform = 'translateY(0)';
        logo.style.opacity = '1';
    }
    
    lastScroll = currentScroll;
});

// Easter egg : effet de scintillement sur les icônes des cartes
document.querySelectorAll('.card-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'sparkle 0.6s ease-in-out';
        }, 10);
    });
});

// Définition de l'animation sparkle via JS pour l'easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0%, 100% { 
            transform: scale(1) rotate(0deg);
            filter: brightness(1);
        }
        25% { 
            transform: scale(1.2) rotate(-10deg);
            filter: brightness(1.5);
        }
        50% { 
            transform: scale(0.9) rotate(10deg);
            filter: brightness(2);
        }
        75% { 
            transform: scale(1.1) rotate(-5deg);
            filter: brightness(1.5);
        }
    }
`;
document.head.appendChild(style);

// Préchargement progressif du contenu
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Ajouter un effet de fade-in global
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});