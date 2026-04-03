document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Basic implementation)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // For a fully functional mobile menu you'd toggle classes, 
            // but this ensures structure is ready.
            const isVisible = navLinks.style.display === 'flex';
            navLinks.style.display = isVisible ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(5, 5, 8, 0.95)';
            navLinks.style.padding = '1rem 0';
            navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        });
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // close mobile menu if opened
                if(window.innerWidth <= 768 && navLinks) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Intersection Observer for scroll animations (fade-in)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Portfolio Gallery Logic
    const portfolioCategories = document.getElementById('portfolio-categories');
    const portfolioGalleries = document.getElementById('portfolio-galleries');
    const galleryTitle = document.getElementById('gallery-title');
    const btnBack = document.getElementById('btn-back');
    const innerGalleries = document.querySelectorAll('.portfolio-galleries .gallery-grid');
    const categoryCards = document.querySelectorAll('.portfolio-item');

    if (portfolioCategories && portfolioGalleries) {
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.getAttribute('data-category');
                const title = card.getAttribute('data-title');
                
                // Hide main categories, show galleries container
                portfolioCategories.classList.add('hidden');
                portfolioGalleries.classList.remove('hidden');
                
                // Set title
                galleryTitle.innerText = title;
                
                // Hide all inner galleries, show the target one
                innerGalleries.forEach(g => g.classList.add('hidden'));
                const targetGallery = document.getElementById('gallery-' + category);
                if (targetGallery) {
                    targetGallery.classList.remove('hidden');
                }
            });
        });

        if (btnBack) {
            btnBack.addEventListener('click', () => {
                portfolioGalleries.classList.add('hidden');
                portfolioCategories.classList.remove('hidden');
            });
        }
    }

    // Form Submission powered by FormSubmit
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            fetch("https://formsubmit.co/ajax/zytron.gfx@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                })
            })
            .then(response => response.json())
            .then(data => {
                formStatus.innerHTML = '<span style="color: #10b981;">Message sent successfully! We will get back to you soon.</span>';
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                setTimeout(() => { formStatus.innerHTML = ''; }, 5000);
            })
            .catch(error => {
                formStatus.innerHTML = '<span style="color: #ef4444;">Error sending message. Please try again.</span>';
                btn.innerText = originalText;
                btn.disabled = false;
            });
        });
    }

    // Modal Logic for Image Lightbox
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const closeModal = document.getElementById('close-modal');

    if (modal && modalImg && closeModal) {
        document.body.addEventListener('click', (e) => {
            if (e.target.classList.contains('gallery-img')) {
                modal.classList.remove('hidden');
                modalImg.src = e.target.src;
            }
        });

        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    }
});
