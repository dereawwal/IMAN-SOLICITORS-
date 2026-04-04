document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Logic with Drawer
    const menuToggle = document.getElementById('menuToggle');
    const closeDrawer = document.getElementById('closeDrawer');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    const closeMenu = () => {
        menuToggle.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
    };

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        mobileDrawer.classList.toggle('active');
        document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    };

    if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
    if (closeDrawer) closeDrawer.addEventListener('click', closeMenu);
    
    // Aesthetic JS hover/click effect for mobile links + Ultra Premium Split Text
    mobileLinks.forEach((link, linkIndex) => {
        const originalText = link.innerText;
        link.innerHTML = ''; // Clear original text
        
        // Create an inner wrapper for the text
        const textWrapper = document.createElement('div');
        textWrapper.style.display = 'flex';
        
        // Wrap each letter in a span for wave animation
        originalText.split('').forEach((char, charIndex) => {
            const span = document.createElement('span');
            span.innerText = char === ' ' ? '\u00A0' : char;
            
            // Base delay for the link sequence + staggered delay per letter
            const linkDelay = linkIndex * 0.15;
            const charDelay = charIndex * 0.03;
            span.style.transitionDelay = `${linkDelay + charDelay}s`;
            span.classList.add('split-char');
            textWrapper.appendChild(span);
        });
        
        link.appendChild(textWrapper);

        // Add animated arrow
        const arrow = document.createElement('div');
        arrow.innerText = '→';
        arrow.classList.add('mobile-arrow');
        link.appendChild(arrow);

        link.addEventListener('click', function (e) {
            // Ripple feature
            let ripple = document.createElement('span');
            ripple.classList.add('mobile-ripple');
            this.appendChild(ripple);

            const rect = this.getBoundingClientRect();
            let x = e.clientX - rect.left;
            let y = e.clientY - rect.top;

            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            setTimeout(() => {
                ripple.remove();
                closeMenu();
            }, 300);
        });
    });

    // JS Ambient Glowing Orb inside Mobile Drawer
    if (mobileDrawer) {
        const bgGlow = document.createElement('div');
        bgGlow.classList.add('drawer-bg-glow');
        mobileDrawer.insertBefore(bgGlow, mobileDrawer.firstChild);

        // Follow user input (mouse on desktop simulating mobile, or real touch tracking)
        mobileDrawer.addEventListener('mousemove', (e) => {
            const xOffset = (e.clientX / window.innerWidth - 0.5) * 100;
            const yOffset = (e.clientY / window.innerHeight - 0.5) * 100;
            bgGlow.style.transform = `translate(-50%, -50%) translate(${xOffset}px, ${yOffset}px)`;
        });
        
        mobileDrawer.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            const xOffset = (touch.clientX / window.innerWidth - 0.5) * 100;
            const yOffset = (touch.clientY / window.innerHeight - 0.5) * 100;
            bgGlow.style.transform = `translate(-50%, -50%) translate(${xOffset}px, ${yOffset}px)`;
        }, { passive: true });
    }

    // 2. Premium Navbar Scroll State
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // init

    // 3. Parallax Hero Background Effect
    const heroBg = document.getElementById('heroBg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        // Move the background image slightly down as user scrolls down
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translate3d(0, ${scrolled * 0.4}px, 0)`;
        }
    }, { passive: true });

    // 4. Scroll Reveal Intersection Observer (Premium Animation)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Add staggered delays for grid items (like services cards)
                if (entry.target.classList.contains('sequence')) {
                    const cards = entry.target.parentElement.querySelectorAll('.sequence');
                    const index = Array.from(cards).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.15}s`;
                }

                observer.unobserve(entry.target); // Only animate once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Custom Cursor Glow// Desktop cursor glow effect
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow && window.matchMedia("(min-width: 900px)").matches) {
        cursorGlow.style.display = 'block';
        
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }


    // 6. Form Submission Simulation (Improved Feedback)
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Encrypting & Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            try {
                const formData = new FormData(form);
                formData.append("access_key", "8f2f65a6-1423-435f-b5f8-a8b88299a426");

                const response = await fetch("https://api.web3forms.com/submit", {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    form.reset();
                    formStatus.style.color = '#10B981'; // Success Green
                    formStatus.textContent = 'Your completely secure message has been received. We will be in touch shortly.';
                } else {
                    const data = await response.json();
                    if (Object.hasOwn(data, 'message')) {
                        formStatus.textContent = data.message;
                    } else {
                        formStatus.textContent = 'Oops! There was a problem submitting your form.';
                    }
                    formStatus.style.color = '#EF4444'; // Error Red
                }
            } catch (error) {
                formStatus.style.color = '#EF4444';
                formStatus.textContent = 'Oops! There was a network problem. Please try again.';
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 6000);
            }
        });
    }
});
