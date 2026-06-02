document.addEventListener('DOMContentLoaded', () => {

    // Initialize AOS Animation
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 50
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('main-navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Smooth Scroll for Hash Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Close navbar collapse on mobile after clicking
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }

                window.scrollTo({
                    top: target.offsetTop - 80, // Offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize EmailJS
    (function () {
        // REPLACE 'YOUR_PUBLIC_KEY' with your actual EmailJS Public Key
        emailjs.init("YOUR_PUBLIC_KEY");
    })();

    // Contact Form Submit Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get button and change state
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin ms-2"></i> Sending...';
            btn.disabled = true;

            // EmailJS Send Form
            // REPLACE 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
            emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
                .then(() => {
                    alert('Thank you for reaching out! Your message has been sent successfully.');
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }, (error) => {
                    console.error('EmailJS Error:', error);
                    alert('Oops! Something went wrong. Please try again later.');
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                });
        });
    }

    // Typing Effect for Hero Subtitle
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = "Game Developer & Designer";
        typingText.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                typingText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }

        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }

    // Initialize Particles.js if element exists
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 40,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#00e5ff"
                },
                "shape": {
                    "type": "circle",
                },
                "opacity": {
                    "value": 0.3,
                    "random": false,
                },
                "size": {
                    "value": 3,
                    "random": true,
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00e5ff",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "push": {
                        "particles_nb": 3
                    }
                }
            },
            "retina_detect": true
        });
    }

    // Apply Wavy Animation to all cards across all sections dynamically
    // Wrapping elements prevents conflicts with hover and tilt.js transforms
    const cardSelectors = ['.project-card', '.design-card', '.info-item', '.experience-badge', '.contact-form'];

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes waveBounceCard {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
        }
        .global-wave-wrapper {
            animation: waveBounceCard 4s ease-in-out infinite;
            display: block;
            height: 100%;
            width: 100%;
            will-change: transform;
        }
    `;
    document.head.appendChild(style);

    let globalDelay = 0;
    cardSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(card => {
            // Prevent double-wrapping
            if (card.parentElement.classList.contains('global-wave-wrapper')) return;

            const wrapper = document.createElement('div');
            wrapper.className = 'global-wave-wrapper';
            wrapper.style.animationDelay = `${globalDelay}s`;

            // Insert wrapper before card, then move card inside
            card.parentNode.insertBefore(wrapper, card);
            wrapper.appendChild(card);

            globalDelay += 0.25;
            if (globalDelay > 2) globalDelay = 0; // Reset delay to keep wave tight
        });
    });

    // Image Modal Logic
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('show.bs.modal', event => {
            const button = event.relatedTarget;
            const imgSrc = button.getAttribute('data-img-src');
            const modalImg = imageModal.querySelector('#modalImage');
            modalImg.src = imgSrc;
        });
    }
});
