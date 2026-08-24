// ========================================
// 1. NAVIGATION MOBILE (HAMBURGER MENU)
// ========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ========================================
// 2. ACTIVE LINK ON SCROLL
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
       
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Header shadow on scroll
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// ========================================
// 3. GESTION DU FORMULAIRE DE CONTACT
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const subject = document.getElementById('subject')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';

        // Validation
        if (!name || !email || !message) {
            showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            showNotification('Veuillez entrer une adresse email valide.', 'error');
            return;
        }

        // Simulation d'envoi
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        btn.disabled = true;

        // Simuler l'envoi vers un serveur
        setTimeout(() => {
            showNotification(
                '✅ Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.',
                'success'
            );
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);
    });
}

// ========================================
// 4. SYSTÈME DE NOTIFICATION
// ========================================
function showNotification(message, type = 'info') {
    // Supprimer les anciennes notifications
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(notif => notif.remove());

    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
   
    const colors = {
        success: '#10B981',
        error: '#EF4444',
        info: '#6C3CE1'
    };

    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 16px 24px;
        background: ${colors[type] || colors.info};
        color: white;
        border-radius: 12px;
        font-family: 'Inter', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        z-index: 9999;
        max-width: 450px;
        animation: slideInRight 0.5s ease;
        display: flex;
        align-items: center;
        gap: 12px;
    `;

    // Ajouter une icône
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };

    notification.innerHTML = `
        <i class="fas ${icons[type] || icons.info}" style="font-size: 1.2rem;"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0.7;
            margin-left: auto;
        ">&times;</button>
    `;

    document.body.appendChild(notification);

    // Auto-suppression après 5 secondes
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }
    }, 5000);
}

// Ajouter les animations CSS dynamiquement
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

// ========================================
// 5. ANIMATION AU SCROLL (Intersection Observer)
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments à animer
const elementsToAnimate = document.querySelectorAll(
    '.service-card, .portfolio-item, .about-content, .contact-wrapper, .hero-content'
);

elementsToAnimate.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// ========================================
// 6. SMOOTH SCROLL POUR TOUS LES LIENS D'ANCRAGE
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
       
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const targetPosition = target.offsetTop - headerHeight;
           
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// 7. GESTION DU SCROLL POUR LE HEADER
// ========================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
   
    if (header) {
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scroll vers le bas - cacher le header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll vers le haut - afficher le header
            header.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    }
});

// ========================================
// 8. EFFET DE TYPING POUR LE TITRE (Optionnel)
// ========================================
function typeWriter(element, text, speed = 50) {
    if (!element) return;
   
    let i = 0;
    element.textContent = '';
   
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Activer le typing sur le titre (décommenter pour activer)
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 30);
// }

// ========================================
// 9. GESTION DES PORTFOLIO ITEMS (Au clic)
// ========================================
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', function() {
        const projectName = this.querySelector('span')?.textContent || 'Projet';
        showNotification(`📁 ${projectName} - Détails du projet à venir`, 'info');
    });
});

// ========================================
// 10. CHARGEMENT DE LA PAGE
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Williams Studio Graphic - Prestataire informatique à Yaoundé');
    console.log('📅 Site chargé avec succès');
   
    // Ajouter une classe pour l'animation de chargement
    document.body.classList.add('loaded');
});

// ========================================
// 11. GESTION DE LA CONSOLE (Message caché)
// ========================================
console.log('%c 🎨 Williams Studio Graphic ', 'font-size: 20px; font-weight: bold; color: #6C3CE1;');
console.log('%c Prestataire de services informatiques à Yaoundé ', 'font-size: 14px; color: #8A8AA8;');

// ========================================
// 12. PROTECTION CONTRE LE CLIC DROIT (Optionnel)
// ========================================
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
//     showNotification('🛡️ Le clic droit est désactivé sur ce site', 'info');
// });

// ========================================
// 13. DÉTECTION DE LA CONNEXION INTERNET
// ========================================
window.addEventListener('online', () => {
    showNotification('🌐 Connexion internet rétablie', 'success');
});

window.addEventListener('offline', () => {
    showNotification('⚠️ Connexion internet perdue', 'error');
});

// ========================================
// 14. BOUTON "RETOUR EN HAUT" (Optionnel)
// ========================================
// Créer le bouton
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6C3CE1, #9B59B6);
    color: white;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    box-shadow: 0 10px 30px rgba(108, 60, 225, 0.3);
    transition: all 0.3s ease;
    opacity: 0;
    visibility: hidden;
    z-index: 1000;
`;

document.body.appendChild(scrollTopBtn);

// Afficher/masquer le bouton
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

// Scroll vers le haut
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect
scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
});

console.log('✨ Toutes les fonctionnalités sont chargées !');