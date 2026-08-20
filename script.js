document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = document.body.classList.toggle('mobile-menu-open');
            document.documentElement.classList.toggle('mobile-menu-open', isOpen);
            if (isOpen) {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            } else {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        });
    }

    // Dashboard mobile sidebar toggle
    const mobileSidebarToggle = document.querySelector('.mobile-sidebar-toggle');
    const dashboardSidebar = document.querySelector('.dashboard-sidebar');
    if (mobileSidebarToggle && dashboardSidebar) {
        mobileSidebarToggle.addEventListener('click', () => {
            dashboardSidebar.classList.toggle('active');
        });
        
        // Close sidebar when a link is clicked on mobile
        const sidebarLinks = document.querySelectorAll('.dashboard-sidebar .sidebar-link');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    dashboardSidebar.classList.remove('active');
                }
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (document.body.classList.contains('mobile-menu-open')) {
                    document.body.classList.remove('mobile-menu-open');
                    document.documentElement.classList.remove('mobile-menu-open');
                    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                    if (mobileMenuBtn) {
                        mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                    }
                }
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hero Slider Logic
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 6000); // Change image every 6 seconds
    }

    // Number Counter Animation for Statistics
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    
                    // Prevent re-animating
                    if (el.classList.contains('animated')) return;
                    el.classList.add('animated');
                    
                    const text = el.innerText;
                    
                    // Extract numeric part and surrounding text
                    const numMatch = text.match(/[\d,\.]+/);
                    if (!numMatch) return;
                    
                    const numString = numMatch[0];
                    const rawTarget = parseFloat(numString.replace(/,/g, ''));
                    const prefix = text.substring(0, text.indexOf(numString));
                    const suffix = text.substring(text.indexOf(numString) + numString.length);
                    
                    const duration = 2000; // 2 seconds
                    const frameDuration = 1000 / 60;
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;
                    
                    const counter = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        // easeOutQuart
                        const easeOut = 1 - Math.pow(1 - progress, 4);
                        const current = rawTarget * easeOut;
                        
                        let currentFormatted = current;
                        if (Number.isInteger(rawTarget) || numString.indexOf('.') === -1) {
                            currentFormatted = Math.round(current);
                        } else {
                            currentFormatted = current.toFixed(1);
                        }
                        
                        // Restore commas if original had them
                        if (numString.includes(',')) {
                            currentFormatted = currentFormatted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        }
                        
                        el.innerText = prefix + currentFormatted + suffix;
                        
                        if (frame === totalFrames) {
                            clearInterval(counter);
                            el.innerText = text; // Ensure it ends exactly on the original string
                        }
                    }, frameDuration);
                    
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }

    // --- Added for 404 and Validation ---
    const isLoginPage = window.location.pathname.includes('login.html');
    const isSignupPage = window.location.pathname.includes('signup.html');
    const isDashboard = window.location.pathname.includes('dashboard.html');

    // Form Validation Logic
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            // Clear previous errors
            form.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('has-error');
            });

            // Validate all inputs
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    showError(input, 'This field is required');
                } else if (input.type === 'email' && input.value) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(input.value)) {
                        isValid = false;
                        showError(input, 'Please enter a valid email address');
                    }
                }
            });

            // Specific password match validation for signup
            const password = form.querySelector('#password');
            const confirmPassword = form.querySelector('#confirm_password');
            if (password && confirmPassword) {
                if (password.value !== confirmPassword.value) {
                    isValid = false;
                    showError(confirmPassword, 'Passwords do not match');
                }
            }

            if (isValid) {
                if (isSignupPage) {
                    window.location.href = 'login.html';
                } else if (isLoginPage) {
                    const roleSelect = form.querySelector('#role');
                    const emailInput = form.querySelector('#email');
                    if (emailInput) localStorage.setItem('userEmail', emailInput.value);
                    if (roleSelect) localStorage.setItem('userRole', roleSelect.value);
                    if (roleSelect && roleSelect.value === 'admin') {
                        window.location.href = 'admin-dashboard.html';
                    } else {
                        window.location.href = 'customer-dashboard.html';
                    }
                } else {
                    // On success for other forms, redirect to 404 page
                    window.location.href = '404.html';
                }
            }
        });
    });

    function showError(input, message) {
        let formGroup = input.closest('.form-group');
        // Handle cases where input is not in .form-group
        if (!formGroup) {
            formGroup = document.createElement('div');
            input.parentNode.insertBefore(formGroup, input);
            formGroup.appendChild(input);
            formGroup.classList.add('form-group');
        }
        
        formGroup.classList.add('has-error');
        let errorEl = formGroup.querySelector('.error-text');
        if (!errorEl) {
            errorEl = document.createElement('span');
            errorEl.className = 'error-text';
            formGroup.appendChild(errorEl);
        }
        errorEl.textContent = message;
    }

    // Dashboard Tab Switching
    const sidebarLinks = document.querySelectorAll('.dashboard-sidebar .sidebar-link');
    if (sidebarLinks.length > 0) {
        sidebarLinks.forEach(link => {
            // Only apply to links that have a data-target (tabs)
            if (link.hasAttribute('data-target')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Remove active from all links
                    sidebarLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Hide all sections
                    const targetId = link.getAttribute('data-target');
                    const allSections = document.querySelectorAll('.tab-section');
                    allSections.forEach(sec => sec.classList.remove('active'));
                    
                    // Show target
                    const targetSection = document.getElementById(targetId);
                    if (targetSection) {
                        targetSection.classList.add('active');
                    }
                });
            }
        });
    }

    // Global Link and Button Redirection to 404

    const allClickables = document.querySelectorAll('a, button');
    allClickables.forEach(el => {
        if (el.tagName === 'BUTTON' && el.type === 'submit') return;

        el.addEventListener('click', (e) => {
            const inNav = el.closest('.navbar');
            const inFooter = el.closest('.footer');
            const inSidebar = el.closest('.dashboard-sidebar');
            const isAuthPage = isLoginPage || isSignupPage;
            
            if (isDashboard && inSidebar) return;
            if (isAuthPage) return;
            if (inNav || inFooter) return;
            if (el.classList.contains('error-btn')) return;

            const href = el.getAttribute('href');
            // If it's a real link (not empty, not just #, and not javascript), let it behave normally
            if (href && href !== '#' && !href.startsWith('javascript:')) return;

            // Otherwise, for dead links or buttons, redirect to 404
            e.preventDefault();
            window.location.href = '404.html';
        });
    });
});



    // Populate User Details in Dashboard Header
    if (isDashboard) {
        const email = localStorage.getItem('userEmail') || 'user@example.com';
        const role = localStorage.getItem('userRole') || 'User';
        const emailDisplay = document.getElementById('display-user-email');
        const roleDisplay = document.getElementById('display-user-role');
        if (emailDisplay) emailDisplay.textContent = email;
        if (roleDisplay) roleDisplay.textContent = role;
    }

