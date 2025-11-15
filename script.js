// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Minimal Modern Slider functionality
    const sliderTrack = document.querySelector('.slider-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    const slides = document.querySelectorAll('.slide');
    
    let currentSlide = 0;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    const slideCount = slides.length;
    
    // Initialize slider
    updateSlider();
    
    // Next button functionality
    nextBtn.addEventListener('click', () => {
        if (currentSlide < slideCount - 1) {
            currentSlide++;
            updateSlider();
        }
    });
    
    // Previous button functionality
    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlider();
        }
    });
    
    // Indicator functionality
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });
    
    // Auto-advance slider every 5 seconds
    let autoSlide = setInterval(() => {
        if (currentSlide < slideCount - 1) {
            currentSlide++;
            updateSlider();
        } else {
            clearInterval(autoSlide);
        }
    }, 5000);
    
    // Pause auto-advance when hovering over slider
    sliderTrack.parentElement.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });
    
    sliderTrack.parentElement.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            if (currentSlide < slideCount - 1) {
                currentSlide++;
                updateSlider();
            } else {
                clearInterval(autoSlide);
            }
        }, 5000);
    });
    
    // Touch and mouse events for dragging
    sliderTrack.addEventListener('mousedown', dragStart);
    sliderTrack.addEventListener('touchstart', dragStart);
    
    sliderTrack.addEventListener('mouseup', dragEnd);
    sliderTrack.addEventListener('touchend', dragEnd);
    sliderTrack.addEventListener('touchcancel', dragEnd);
    
    sliderTrack.addEventListener('mousemove', drag);
    sliderTrack.addEventListener('touchmove', drag);
    
    // Prevent image drag
    document.querySelectorAll('.slide img').forEach(img => {
        img.addEventListener('dragstart', (e) => e.preventDefault());
    });
    
    function dragStart(e) {
        // Only allow dragging if not at the last slide
        if (currentSlide === slideCount - 1) {
            isDragging = false;
            return;
        }
        
        isDragging = true;
        startPos = getPositionX(e);
        prevTranslate = currentTranslate;
        sliderTrack.style.transition = 'none';
    }
    
    function drag(e) {
        if (!isDragging) return;
        const currentPosition = getPositionX(e);
        const diff = currentPosition - startPos;
        currentTranslate = prevTranslate + diff;
        sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    function dragEnd() {
        if (!isDragging) return;
        
        isDragging = false;
        sliderTrack.style.transition = 'transform 0.5s ease-in-out';
        
        const movedBy = currentTranslate - prevTranslate;
        
        // Change slide when drag is more than 30% of slide width
        if (!movedBy) return;
        
        if (Math.abs(movedBy) > sliderTrack.parentElement.offsetWidth / 3) {
            if (movedBy > 0 && currentSlide > 0) {
                currentSlide -= 1;
            } else if (movedBy < 0 && currentSlide < slideCount - 1) {
                currentSlide += 1;
            }
        }
        
        updateSlider();
    }
    
    function getPositionX(e) {
        return e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    }
    
    function updateSlider() {
        // Update slide position
        const slideWidth = sliderTrack.parentElement.offsetWidth;
        currentTranslate = -slideWidth * currentSlide;
        sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
        
        // Update active slide
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
        
        // Disable next button when at last slide
        nextBtn.disabled = currentSlide === slideCount - 1;
        prevBtn.disabled = currentSlide === 0;
    }
    
    // Add to cart animation
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productImage = productCard.querySelector('.product-image img');
            
            // Create floating cart element
            const floatCart = document.createElement('div');
            floatCart.classList.add('float-cart');
            floatCart.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            
            // Position the cart element
            const rect = productImage.getBoundingClientRect();
            floatCart.style.left = rect.left + 'px';
            floatCart.style.top = rect.top + 'px';
            
            document.body.appendChild(floatCart);
            
            // Animate to cart icon
            const cartIcon = document.querySelector('.fa-shopping-cart');
            const cartRect = cartIcon.getBoundingClientRect();
            
            floatCart.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${cartRect.left - rect.left}px, ${cartRect.top - rect.top}px)`, opacity: 0.5 }
            ], {
                duration: 800,
                easing: 'ease-in-out'
            });
            
            // Remove element after animation
            setTimeout(() => {
                floatCart.remove();
            }, 800);
            
            // Button animation
            this.innerHTML = 'Added!';
            this.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                this.innerHTML = 'Add to Cart';
                this.style.backgroundColor = '';
            }, 1500);
        });
    });
});