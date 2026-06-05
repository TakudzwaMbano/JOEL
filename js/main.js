/* ==========================================
   Joel Mbano Trust - Main JavaScript
   Pure Vanilla JS - No frameworks
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollReveal();
    initSlideshow();
    initCounters();
    initDonationForm();
    initForms();
    initSmoothScroll();
});

window.addEventListener('load', function() {
    document.body.classList.add('preloaded');
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.style.display = 'none';
        }, 2000);
    }
});

/* ==========================================
   Navigation
   ========================================== */
function initNavigation() {
    const nav = document.getElementById('mainNav');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    // Scroll behavior for navigation
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class when past hero
        if (currentScroll > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

/* ==========================================
   Scroll Reveal Animation
   ========================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    reveals.forEach(function(element) {
        revealObserver.observe(element);
    });
}

/* ==========================================
   Outreach Slideshow
   ========================================== */
function initSlideshow() {
    const slideshow = document.getElementById('outreachSlideshow');
    if (!slideshow) return;
    
    const slides = slideshow.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('slideIndicators');
    const progressBar = document.getElementById('progressBar');
    
    let currentSlide = 0;
    let slideInterval;
    let progressInterval;
    const slideDuration = 4000; // 4 seconds
    const progressStep = 50; // Update every 50ms
    
    // Create indicators
    slides.forEach(function(_, index) {
        const indicator = document.createElement('div');
        indicator.className = 'slide-indicator' + (index === 0 ? ' active' : '');
        indicator.addEventListener('click', function() {
            goToSlide(index);
        });
        indicatorsContainer.appendChild(indicator);
    });
    
    const indicators = indicatorsContainer.querySelectorAll('.slide-indicator');
    
    function updateSlide() {
        slides.forEach(function(slide, index) {
            slide.classList.remove('active');
            indicators[index].classList.remove('active');
        });
        
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateSlide();
        resetProgress();
        startAutoSlide();
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlide();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlide();
    }
    
    function resetProgress() {
        clearInterval(progressInterval);
        progressBar.style.width = '0%';
    }
    
    function startProgress() {
        let progress = 0;
        const increment = (progressStep / slideDuration) * 100;
        
        progressInterval = setInterval(function() {
            progress += increment;
            progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(progressInterval);
            }
        }, progressStep);
    }
    
    function startAutoSlide() {
        clearInterval(slideInterval);
        resetProgress();
        startProgress();
        
        slideInterval = setInterval(function() {
            nextSlide();
            resetProgress();
            startProgress();
        }, slideDuration);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            resetProgress();
            startAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            resetProgress();
            startAutoSlide();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetProgress();
            startAutoSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetProgress();
            startAutoSlide();
        }
    });
    
    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    slideshow.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    slideshow.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
            resetProgress();
            startAutoSlide();
        }
    }
    
    // Pause on hover
    slideshow.addEventListener('mouseenter', function() {
        clearInterval(slideInterval);
        clearInterval(progressInterval);
    });
    
    slideshow.addEventListener('mouseleave', function() {
        startAutoSlide();
    });
    
    // Start slideshow
    startAutoSlide();
}

/* ==========================================
   Counter Animation
   ========================================== */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterOptions = {
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, counterOptions);
    
    counters.forEach(function(counter) {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    
    let frame = 0;
    const easeOutQuad = function(t) { return t * (2 - t); };
    
    const counter = setInterval(function() {
        frame++;
        const progress = easeOutQuad(frame / totalFrames);
        const currentCount = Math.round(target * progress);
        
        element.textContent = formatNumber(currentCount);
        
        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = formatNumber(target);
        }
    }, frameDuration);
}

function formatNumber(num) {
    if (num >= 1000) {
        return num.toLocaleString();
    }
    return num.toString();
}

/* ==========================================
   Donation Form
   ========================================== */
function initDonationForm() {
    const donationForm = document.getElementById('donateForm');
    if (!donationForm) return;
    
    const amountBtns = donationForm.querySelectorAll('.amount-btn');
    const customAmountField = document.getElementById('customAmountField');
    const customAmountInput = document.getElementById('customAmount');
    
    let selectedAmount = 100;
    
    amountBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            amountBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            
            const amount = btn.getAttribute('data-amount');
            
            if (amount === 'custom') {
                customAmountField.style.display = 'block';
                customAmountInput.focus();
            } else {
                customAmountField.style.display = 'none';
                selectedAmount = parseInt(amount);
            }
        });
    });
    
    if (customAmountInput) {
        customAmountInput.addEventListener('input', function() {
            selectedAmount = parseInt(this.value) || 0;
        });
    }
    
    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(donationForm);
        const donorName = formData.get('donorName');
        const donorEmail = formData.get('donorEmail');
        const isMonthly = formData.get('monthlyDonation');
        
        // Validate
        if (!donorName || !donorEmail) {
            alert('Please fill in all required fields.');
            return;
        }
        
        if (selectedAmount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }
        
        // Simulate form submission
        const submitBtn = donationForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        
        setTimeout(function() {
            alert('Thank you for your generous donation of $' + selectedAmount + (isMonthly ? ' (monthly)' : '') + '!\n\nA confirmation email will be sent to ' + donorEmail);
            donationForm.reset();
            amountBtns.forEach(function(b) { b.classList.remove('active'); });
            amountBtns[2].classList.add('active'); // Reset to $100
            customAmountField.style.display = 'none';
            selectedAmount = 100;
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

/* ==========================================
   Contact & Newsletter Forms
   ========================================== */
function initForms() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                alert('Thank you for your message! We will get back to you within 24-48 hours.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            if (!emailInput.value) {
                alert('Please enter your email address.');
                return;
            }
            
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                alert('Thank you for subscribing! You will receive our newsletter at ' + emailInput.value);
                newsletterForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
}

/* ==========================================
   Smooth Scroll
   ========================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const navHeight = document.getElementById('mainNav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}
