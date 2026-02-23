// Dashboard Interactivity (Deep-Detail Enhancement)
document.addEventListener('DOMContentLoaded', () => {

    // 1. Mouse-Glow Follower (Immersive Depth)
    const cursorGlow = document.querySelector('.cursor-glow');
    window.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // 2. Navigation Tracking & Scroll Logic
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // 3. Magnetic Hover Effect for Action Cards
    const magneticElements = document.querySelectorAll('.social-box, .btn-glow, .logo');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const positon = el.getBoundingClientRect();
            const x = e.pageX - positon.left - window.scrollX;
            const y = e.pageY - positon.top - window.scrollY;

            const centerX = positon.width / 2;
            const centerY = positon.height / 2;

            const moveX = (x - centerX) * 0.3;
            const moveY = (y - centerY) * 0.3;

            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px)`;
        });
    });

    // 4. Staggered Entrance Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Apply a staggered delay based on appearance
                setTimeout(() => {
                    entry.target.classList.add('widget-visible');
                }, index * 50);
            }
        });
    }, observerOptions);

    const bentoCards = document.querySelectorAll('.bento-card');
    bentoCards.forEach(card => {
        revealObserver.observe(card);
    });

    // 5. Project Row Interaction
    const projectRows = document.querySelectorAll('.project-row');
    projectRows.forEach(row => {
        row.addEventListener('click', () => {
            if (!row.hasAttribute('onclick')) {
                const title = row.querySelector('h4').innerText;
                alert(`Viewing details for ${title}... (Simulated)`);
            }
        });
    });

    // 6. Contact Form Logic (Simulation)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Transmitting... <i class="fas fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Message Dispatched <i class="fas fa-check"></i>';
                btn.style.background = '#22c55e';
                btn.style.opacity = '1';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = 'var(--accent)';
                    btn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // 7. Scroll Topic Tracker (Intersection Observer)
    const topicBar = document.querySelector('.sticky-topic-bar');
    const topicLabel = topicBar.querySelector('.topic-label');
    const sections = document.querySelectorAll('section[data-topic]');

    const topicObserverOptions = {
        threshold: 0.3,
        rootMargin: "-20% 0px -60% 0px"
    };

    const topicObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const topic = entry.target.getAttribute('data-topic');
                topicLabel.innerText = topic;

                // Only show if not at the very top (Hero handles its own visibility)
                if (window.scrollY > 300) {
                    topicBar.classList.add('visible');
                } else {
                    topicBar.classList.remove('visible');
                }
            }
        });
    }, topicObserverOptions);

    sections.forEach(section => topicObserver.observe(section));

    // Hide bar at the very top
    window.addEventListener('scroll', () => {
        if (window.scrollY < 300) {
            topicBar.classList.remove('visible');
        }
    });

});
