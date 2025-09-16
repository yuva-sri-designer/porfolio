// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contact-form');
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');

    // Mobile menu toggle functionality
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Smooth scrolling function
    function smoothScrollToSection(targetId) {
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerOffset = 80;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Handle navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                smoothScrollToSection(targetId);
            }
        });
    });

    // Handle hero buttons
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                smoothScrollToSection(targetId);
            }
        });
    });

    // Active navigation link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Form validation and submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const messageField = document.getElementById('message');
            
            // Basic validation
            let isValid = true;

            // Remove previous error styling
            [nameField, emailField, messageField].forEach(field => {
                if (field) field.style.borderColor = '';
            });

            // Remove any existing messages
            const existingMessage = document.querySelector('.form-success, .form-error');
            if (existingMessage) {
                existingMessage.remove();
            }

            // Name validation
            if (!nameField || !nameField.value.trim()) {
                isValid = false;
                if (nameField) nameField.style.borderColor = 'var(--color-error)';
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailField || !emailField.value.trim()) {
                isValid = false;
                if (emailField) emailField.style.borderColor = 'var(--color-error)';
            } else if (!emailRegex.test(emailField.value.trim())) {
                isValid = false;
                if (emailField) emailField.style.borderColor = 'var(--color-error)';
            }

            // Message validation
            if (!messageField || !messageField.value.trim()) {
                isValid = false;
                if (messageField) messageField.style.borderColor = 'var(--color-error)';
            } else if (messageField.value.trim().length < 10) {
                isValid = false;
                if (messageField) messageField.style.borderColor = 'var(--color-error)';
            }

            if (isValid) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.textContent = 'Thank you for your message! I\'ll get back to you soon.';
                
                // Insert success message before the form
                contactForm.parentNode.insertBefore(successMessage, contactForm);
                
                // Reset form
                contactForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    if (successMessage.parentNode) {
                        successMessage.remove();
                    }
                }, 5000);
            } else {
                // Show error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'form-error';
                errorMessage.style.cssText = `
                    background: rgba(var(--color-error-rgb), 0.1);
                    border: 1px solid rgba(var(--color-error-rgb), 0.3);
                    color: var(--color-error);
                    padding: var(--space-12);
                    border-radius: var(--radius-base);
                    margin-bottom: var(--space-16);
                    text-align: center;
                `;
                errorMessage.textContent = 'Please fill in all fields correctly and try again.';
                
                // Insert error message before the form
                contactForm.parentNode.insertBefore(errorMessage, contactForm);
                
                // Remove error message after 5 seconds
                setTimeout(() => {
                    if (errorMessage.parentNode) {
                        errorMessage.remove();
                    }
                }, 5000);
            }
        });

        // Real-time validation feedback
        const formFields = [
            document.getElementById('name'),
            document.getElementById('email'),
            document.getElementById('message')
        ];

        formFields.forEach(field => {
            if (field) {
                field.addEventListener('input', function() {
                    // Reset border color when user starts typing
                    this.style.borderColor = '';
                });

                field.addEventListener('blur', function() {
                    // Validate on blur
                    if (this.id === 'email' && this.value.trim()) {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(this.value.trim())) {
                            this.style.borderColor = 'var(--color-error)';
                        } else {
                            this.style.borderColor = '';
                        }
                    }
                });
            }
        });
    }

    // Project card interactions
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Skill items interactions
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
            this.style.transform = 'translateY(-2px)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Scroll event listeners with throttling
    let scrollTimeout;
    
    function handleScroll() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            updateActiveNavLink();
        }, 10);
    }

    window.addEventListener('scroll', handleScroll);

    // Initial call to set active nav link
    updateActiveNavLink();

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close mobile menu with Escape key
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Initialize page
    document.body.style.opacity = '1';
    
    console.log('Portfolio website initialized successfully');
});