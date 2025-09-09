document.addEventListener('DOMContentLoaded', () => {
    // Check if EmailJS is loaded
    const initEmailJS = () => {
        return new Promise((resolve, reject) => {
            let attempts = 0;
            const maxAttempts = 3;
            const initAttempt = () => {
                try {
                    if (typeof emailjs !== 'undefined') {
                        emailjs.init('FT7rglcfZQkqlgUXG');
                        console.log('EmailJS initialized successfully');
                        resolve();
                    } else if (attempts < maxAttempts) {
                        attempts++;
                        console.warn(`EmailJS not loaded, retrying (${attempts}/${maxAttempts})...`);
                        setTimeout(initAttempt, 2000); // Retry after 2 seconds
                    } else {
                        reject(new Error('EmailJS library failed to load after maximum attempts'));
                    }
                } catch (error) {
                    console.error('EmailJS initialization failed:', error);
                    reject(error);
                }
            };
            initAttempt();
        });
    };

    initEmailJS()
        .then(() => {
            console.log('EmailJS initialization completed');
        })
        .catch((error) => {
            console.error('Failed to initialize EmailJS after retries:', error);
            alert('Failed to initialize contact form service. Please check your internet connection or try again later.');
        });

    const toggleSidebar = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');
    const body = document.body;
    const themeToggle = document.querySelector('footer button');
    const contactForm = document.querySelector('#contact div div');

    // Sidebar toggle for mobile
    if (toggleSidebar && sidebar) {
        toggleSidebar.addEventListener('click', () => {
            sidebar.classList.toggle('-translate-x-full');
            toggleSidebar.textContent = sidebar.classList.contains('-translate-x-full') ? '☰' : '✕';
        });

        // Close sidebar when clicking a link on mobile
        const navLinks = sidebar.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 768) {
                    sidebar.classList.add('-translate-x-full');
                    toggleSidebar.textContent = '☰';
                }
            });
        });
    } else {
        console.warn('Sidebar or toggle button not found');
    }

    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light');
            const isLight = body.classList.contains('light');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            themeToggle.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
        });

        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            body.classList.add('light');
            themeToggle.textContent = '🌙 Dark Mode';
        } else {
            themeToggle.textContent = '☀️ Light Mode';
        }
    }

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Contact form submission
    if (contactForm) {
        const formInputs = {
            name: contactForm.querySelector('#name'),
            email: contactForm.querySelector('#email'),
            message: contactForm.querySelector('#message'),
            button: contactForm.querySelector('button')
        };

        formInputs.button.addEventListener('click', (e) => {
            e.preventDefault();

            // Validate form inputs
            if (!formInputs.name.value.trim()) {
                alert('Please enter your name.');
                formInputs.name.focus();
                return;
            }
            if (!formInputs.email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInputs.email.value)) {
                alert('Please enter a valid email address.');
                formInputs.email.focus();
                return;
            }
            if (!formInputs.message.value.trim()) {
                alert('Please enter a message.');
                formInputs.message.focus();
                return;
            }

            // Prepare form data for EmailJS
            const formData = {
                from_name: formInputs.name.value,
                from_email: formInputs.email.value,
                message: formInputs.message.value
            };

            // Disable button during submission
            formInputs.button.disabled = true;
            formInputs.button.textContent = 'Sending...';

            if (typeof emailjs !== 'undefined') {
                emailjs.send('service_vdp57ue', 'template_jsdvg0o', formData)
                    .then((response) => {
                        console.log('EmailJS success:', response);
                        alert('✅ Message sent successfully!');
                        formInputs.name.value = '';
                        formInputs.email.value = '';
                        formInputs.message.value = '';
                    })
                    .catch((error) => {
                        console.error('EmailJS error:', error);
                        alert('❌ Failed to send message. Please check your EmailJS configuration or try again.');
                    })
                    .finally(() => {
                        formInputs.button.disabled = false;
                        formInputs.button.textContent = 'Send Message';
                    });
            } else {
                console.error('EmailJS not initialized');
                alert('Contact form service is not available. Please try again later.');
                formInputs.button.disabled = false;
                formInputs.button.textContent = 'Send Message';
            }
        });
    } else {
        console.error('Contact form not found');
    }

    // Section visibility animation on scroll
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
});