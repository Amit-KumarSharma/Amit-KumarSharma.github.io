document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Lazy Load the About Section Spline
    // Initializing multiple WebGL canvases on load chokes the main thread.
    // We wait until the user scrolls near the About section before setting the src.
    const lazyIframeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const iframe = entry.target;
                if (iframe.dataset.src) {
                    iframe.src = iframe.dataset.src;
                    iframe.removeAttribute('data-src'); // Prevent reloading
                    observer.unobserve(iframe); // Only need to do this once
                }
            }
        });
    }, { rootMargin: "0px 0px 200px 0px" }); // Pre-load 200px before it comes into view

    document.querySelectorAll('iframe[data-src]').forEach(iframe => {
        lazyIframeObserver.observe(iframe);
    });

    // 1. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let navTicking = false;
    window.addEventListener('scroll', () => {
        if (!navTicking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                navTicking = false;
            });
            navTicking = true;
        }
    }, { passive: true });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // 3. Section Scroll Observer for Navbar Active State Update
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    const sectionObserverOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Adjusted to trigger active state more accurately centrally
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Update nav links
                const targetId = entry.target.id;
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${targetId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 4. Scroll Performance Optimization - Disable Spline Pointer Events During Scroll
    // This dramatically improves scrolling FPS by pausing WebGL mouse tracking repaints.
    let scrollTimeout;
    let isScrollingTicking = false;
    window.addEventListener('scroll', () => {
        if (!isScrollingTicking) {
            window.requestAnimationFrame(() => {
                if (!document.body.classList.contains('is-scrolling')) {
                    document.body.classList.add('is-scrolling');
                }
                isScrollingTicking = false;
            });
            isScrollingTicking = true;
        }

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            document.body.classList.remove('is-scrolling');
        }, 150);
    }, { passive: true }); // passive flag improves scroll binding performance

    // 4.5 Section Visibility Observer for Performance
    // Pauses WebGL rendering for iframes that are off-screen
    const visibilityObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }, { rootMargin: "200px" });

    document.querySelectorAll('.hero-section, .about-section').forEach(sec => {
        visibilityObserver.observe(sec);
    });
    // 5. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }
});
