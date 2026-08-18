document.addEventListener("DOMContentLoaded", () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealsInit = document.querySelectorAll('.reveal-init');
    
    // Trigger initial reveals on load
    setTimeout(() => {
        revealsInit.forEach(element => {
            element.classList.add('active');
        });
    }, 100);

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    // Listen for scroll
    window.addEventListener('scroll', revealOnScroll);
    
    // Trigger once on load in case elements are already in view
    revealOnScroll();
});
