

// دالة التمرير السلس إلى قسم المعلومات
function scrollToInfo() {
    document.querySelector('.psychological-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// دالة تتبع النقرات على روابط الشراء الجديدة
function trackPurchaseLinks() {
    const purchaseLinks = document.querySelectorAll('a[href*="alfan.link"]');
    
    purchaseLinks.forEach((link, index) => {
        link.addEventListener('click', () => {
            console.log(`تم النقر على رابط الشراء رقم ${index + 1}`);
            
            // إضافة تأثير بصري
            link.style.transform = 'scale(0.95)';
            setTimeout(() => {
                link.style.transform = '';
            }, 150);
            
            // يمكن إضافة تتبع Google Analytics هنا
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Purchase',
                    event_label: 'Landing Page Link',
                    value: 12
                });
            }
        });
    });
}

// مؤقت العد التنازلي
function initCountdown() {
    const countdownElement = document.querySelector('.countdown');
    if (!countdownElement) return;
    
    // تحديد وقت انتهاء العرض (ساعة من الآن)
    const endTime = new Date().getTime() + (60 * 60 * 1000); // ساعة واحدة
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        if (distance < 0) {
            // إذا انتهى الوقت، أظهر رسالة
            countdownElement.innerHTML = '<div class="countdown-expired">انتهى العرض!</div>';
            return;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const timeUnits = countdownElement.querySelectorAll('.time-unit');
        if (timeUnits.length >= 3) {
            timeUnits[0].querySelector('.number').textContent = hours.toString().padStart(2, '0');
            timeUnits[1].querySelector('.number').textContent = minutes.toString().padStart(2, '0');
            timeUnits[2].querySelector('.number').textContent = seconds.toString().padStart(2, '0');
        }
    }
    
    // تحديث المؤقت كل ثانية
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// تأثيرات الحركة عند التمرير
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر للحركة
    const animatedElements = document.querySelectorAll('.book-section, .psychological-section, .guarantee-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// تأثير التوهج للأزرار
function initButtonEffects() {
    const buttons = document.querySelectorAll('.buy-btn, .final-buy-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.boxShadow = '0 0 30px rgba(220, 20, 60, 0.8)';
        });
        
        button.addEventListener('mouseleave', () => {
            if (button.classList.contains('primary-btn')) {
                button.style.boxShadow = '0 5px 20px rgba(220, 20, 60, 0.4)';
            } else if (button.classList.contains('final-buy-btn')) {
                button.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            } else {
                button.style.boxShadow = 'none';
            }
        });
        
        button.addEventListener('mousedown', () => {
            button.style.transform = 'translateY(-1px) scale(0.98)';
        });
        
        button.addEventListener('mouseup', () => {
            button.style.transform = '';
        });
    });
}

// تأثير الحركة للكتب
function initBookAnimations() {
    const bookCovers = document.querySelectorAll('.book-cover, .book-cover-large');
    
    bookCovers.forEach((cover, index) => {
        cover.addEventListener('mouseenter', () => {
            // إضافة تأثير الشفافية التدريجية
            cover.style.filter = 'brightness(1.1) contrast(1.1)';
        });
        
        cover.addEventListener('mouseleave', () => {
            cover.style.filter = '';
        });
        
        // تأثير الحركة عند التحميل
        setTimeout(() => {
            cover.style.animation = `bookReveal 0.8s ease-out ${index * 0.2}s both`;
        }, 100);
    });
}

// إضافة CSS للحركة
const style = document.createElement('style');
style.textContent = `
    @keyframes bookReveal {
        from {
            opacity: 0;
            transform: translateY(30px) rotateY(15deg);
        }
        to {
            opacity: 1;
            transform: translateY(0) rotateY(0deg);
        }
    }
    
    .countdown-expired {
        background: rgba(255, 0, 0, 0.2);
        color: #ff6b6b;
        padding: 20px;
        border-radius: 10px;
        font-size: 24px;
        font-weight: bold;
        text-align: center;
        animation: pulse 1s infinite;
    }
`;
document.head.appendChild(style);



// تحسين الأداء
function optimizePerformance() {
    // تأخير تحميل الصور غير المرئية
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// تهيئة جميع الوظائف عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة المؤقت
    initCountdown();
    
    // تهيئة تأثيرات الحركة
    initScrollAnimations();
    
    // تهيئة تأثيرات الأزرار
    initButtonEffects();
    
    // تهيئة حركة الكتب
    initBookAnimations();
    
    // تهيئة تتبع روابط الشراء
    trackPurchaseLinks();
    
    // تحسين الأداء
    optimizePerformance();
    
    // إضافة تأثير الصوت للأزرار (اختياري)
    function addButtonSound() {
        const buttons = document.querySelectorAll('.buy-btn, .final-buy-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // إنشاء صوت نقر بسيط باستخدام Web Audio API
                try {
                    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                    
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                    
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.1);
                } catch (e) {
                    // تجاهل الأخطاء في حالة عدم دعم المتصفح
                }
            });
        });
    }
    
    addButtonSound();
});

// إضافة تأثير الخط المتحرك
function addTypingEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    title.style.borderLeft = '3px solid #dc143c';
    
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        } else {
            title.style.borderLeft = 'none';
        }
    }
    
    // بدء التأثير بعد ثانية واحدة
    setTimeout(typeWriter, 1000);
}

// تشغيل التأثير عند تحميل الصفحة
window.addEventListener('load', () => {
    setTimeout(addTypingEffect, 500);
});

// إضافة تأثير الشريط المتحرك
function addProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #dc143c, #ff1744);
        z-index: 9999;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// تهيئة شريط التقدم
window.addEventListener('load', addProgressBar);

// تتبع نقرات الزر العائم
function trackFloatingButton() {
    const floatingBtn = document.querySelector('.floating-btn-link');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', function(e) {
            console.log('تم النقر على الزر العائم');
            
            // إضافة تأثير بصري عند الضغط
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // تتبع Google Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Floating Button',
                    event_label: 'Purchase CTA',
                    value: 12
                });
            }
        });
    }
}

// تهيئة الزر العائم عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', trackFloatingButton);