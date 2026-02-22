// Portfolio interactions

document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Parallax effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    const location = document.querySelector('.location');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (heroTitle) {
            heroTitle.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            heroTitle.style.opacity = 1 - (scrolled / 600);
        }
        
        if (location) {
            location.style.transform = `translateY(-50%) translateX(${scrolled * 0.3}px)`;
        }
    });

    // Add subtle cursor trail effect
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Animate elements on load
    const animateOnLoad = () => {
        const heroContent = document.querySelector('.hero-content');
        const scrollIndicator = document.querySelector('.scroll-indicator');
        const locationElement = document.querySelector('.location');
        
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 100);
        }
        
        if (scrollIndicator) {
            scrollIndicator.style.opacity = '0';
            setTimeout(() => {
                scrollIndicator.style.transition = 'opacity 1s ease';
                scrollIndicator.style.opacity = '1';
            }, 800);
        }
        
        if (locationElement) {
            locationElement.style.opacity = '0';
            setTimeout(() => {
                locationElement.style.transition = 'opacity 1s ease';
                locationElement.style.opacity = '1';
            }, 600);
        }
    };
    
    animateOnLoad();

    console.log("Creative Developer portfolio loaded.");
});
