document.addEventListener('DOMContentLoaded', function() {
    
    const menuItems = document.querySelectorAll('.menu-item, .mobile-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                const mobileMenu = document.querySelector('.mobile-menu');
                mobileMenu.style.display = 'none';
            }
        });
    });
    
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuCards = document.querySelectorAll('.menu-item-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            menuCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.style.animation = 'none';
                    setTimeout(() => {
                        card.style.animation = 'popUp 0.5s ease-out';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.style.display = 'flex';
        mobileMenu.style.animation = 'fadeIn 0.3s ease-out';
    });
    
    mobileMenuClose.addEventListener('click', function() {
        mobileMenu.style.display = 'none';
    });
    
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    const orderBtn = document.getElementById('order-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const submitOrderBtn = document.getElementById('submit-order');
    const orderSuccess = document.getElementById('order-success');
    
    orderBtn.addEventListener('click', function() {
        modalOverlay.style.display = 'flex';
        modalOverlay.style.animation = 'fadeIn 0.3s ease-out';
    });
    
    modalClose.addEventListener('click', function() {
        modalOverlay.style.display = 'none';
        orderSuccess.style.display = 'none';
    });
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
            orderSuccess.style.display = 'none';
        }
    });
    
    submitOrderBtn.addEventListener('click', function() {
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const drink = document.getElementById('drink').value;
        
        if (name && phone) {
            setTimeout(() => {
                orderSuccess.style.display = 'block';
                orderSuccess.style.animation = 'fadeIn 0.5s ease-out';
                
                document.getElementById('name').value = '';
                document.getElementById('phone').value = '';
                
                setTimeout(() => {
                    modalOverlay.style.display = 'none';
                    orderSuccess.style.display = 'none';
                }, 3000);
            }, 500);
        } else {
            alert('Пожалуйста, заполните все поля');
        }
    });
    
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.menu-item-card, .feature, .contact-detail');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    const animatedElements = document.querySelectorAll('.menu-item-card, .feature, .contact-detail');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    setTimeout(animateOnScroll, 300);
    
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'white';
            header.style.backdropFilter = 'none';
        }
    });
    
    const menuItemCards = document.querySelectorAll('.menu-item-card');
    
    menuItemCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }, index * 50);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    const visitorCount = document.querySelector('.visitor-count');
    if (visitorCount) {
        let count = 0;
        const target = 1250;
        const interval = setInterval(() => {
            count += 25;
            visitorCount.textContent = count;
            
            if (count >= target) {
                clearInterval(interval);
                visitorCount.textContent = target + '+';
            }
        }, 30);
    }
    
    const mapPlaceholder = document.querySelector('.map-placeholder');
    
    mapPlaceholder.addEventListener('click', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 300);
        
        alert('Здесь будет открыта карта с расположением нашей кофейны');
    });
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});