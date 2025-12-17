// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM elementlari
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const successModal = document.getElementById('successModal');
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Form yuborish
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form ma'lumotlarini yig'ish
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value.trim(),
                newsletter: document.getElementById('newsletter').checked,
                timestamp: new Date().toISOString()
            };
            
            // Validatsiya
            if (!validateForm(formData)) {
                return;
            }
            
            // Formani yuborish (simulyatsiya)
            submitForm(formData);
        });
    }
    
    // Form validatsiyasi
    function validateForm(data) {
        let isValid = true;
        
        // Ism validatsiyasi
        if (data.name.length < 2) {
            showError('nameError', 'Ism kamida 2 belgidan iborat bo\'lishi kerak');
            isValid = false;
        } else {
            clearError('nameError');
        }
        
        // Email validatsiyasi
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showError('emailError', 'Iltimos, to\'g\'ri email kiriting');
            isValid = false;
        } else {
            clearError('emailError');
        }
        
        // Xabar validatsiyasi
        if (data.message.length < 10) {
            showError('messageError', 'Xabar kamida 10 belgidan iborat bo\'lishi kerak');
            isValid = false;
        } else {
            clearError('messageError');
        }
        
        return isValid;
    }
    
    function showError(elementId, message) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = message;
            element.style.display = 'block';
        }
    }
    
    function clearError(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
        }
    }
    
    // Formani yuborish
    function submitForm(formData) {
        // Simulyatsiya: API so'rovi
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Yuklanish ko'rsatgichi
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
        submitBtn.disabled = true;
        
        // Simulyatsiya uchun timeout
        setTimeout(() => {
            // Ma'lumotlarni saqlash
            saveContact(formData);
            
            // Muvaffaqiyatli xabar
            showSuccessModal();
            
            // Formani tozalash
            contactForm.reset();
            
            // Tugmani tiklash
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Form holatini ko'rsatish
            showFormStatus('success', 'Xabaringiz muvaffaqiyatli yuborildi!');
            
        }, 1500);
    }
    
    // Ma'lumotlarni saqlash (LocalStorage)
    function saveContact(data) {
        const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        contacts.push({
            id: Date.now(),
            ...data
        });
        localStorage.setItem('contacts', JSON.stringify(contacts));
        
        console.log('Saqlangan kontaktlar:', contacts.length);
    }
    
    // Muvaffaqiyat modalini ko'rsatish
    function showSuccessModal() {
        if (successModal) {
            successModal.style.display = 'flex';
            
            // 5 soniyadan keyin avtomatik yopish
            setTimeout(() => {
                successModal.style.display = 'none';
            }, 5000);
        }
    }
    
    // Modalni yopish
    if (closeSuccessModal) {
        closeSuccessModal.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
        
        // Modal tashqarisini bosganda yopish
        window.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
        });
    }
    
    // Form holatini ko'rsatish
    function showFormStatus(type, message) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        // 5 soniyadan keyin yashirish
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }
    
    // FAQ bo'limi
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Boshqa barcha FAQ elementlarini yopish
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Joriy elementni ochish/yopish
            item.classList.toggle('active');
        });
    });
    
    // Telefon raqamini formatlash
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                value = '+998 ' + value;
            }
            
            e.target.value = value;
        });
    }
    
    // Mavzu tanlaganda yordamchi matn
    const subjectSelect = document.getElementById('subject');
    if (subjectSelect) {
        subjectSelect.addEventListener('change', function() {
            const messageTextarea = document.getElementById('message');
            const messages = {
                'web': 'Veb-sayt yaratish haqida batafsil ma\'lumot bering...',
                'design': 'Dizayn xizmati haqida batafsil ma\'lumot bering...',
                'seo': 'SEO optimallashtirish haqida batafsil ma\'lumot bering...',
                'support': 'Texnik yordam haqida batafsil ma\'lumot bering...',
                'other': 'Qo\'shimcha ma\'lumotlar...'
            };
            
            if (messages[this.value] && !messageTextarea.value) {
                messageTextarea.placeholder = messages[this.value];
            }
        });
    }
    
    // Google Maps integratsiyasi (agar kerak bo'lsa)
    function initMap() {
        // Bu yerda Google Maps API ishlatishingiz mumkin
        console.log('Google Maps yuklanishi kerak edi');
    }
    
    // Ijtimoiy tarmoq tugmalari
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList[1];
            
            const links = {
                'telegram': 'https://t.me/',
                'instagram': 'https://instagram.com/',
                'facebook': 'https://facebook.com/',
                'youtube': 'https://youtube.com/'
            };
            
            if (links[platform]) {
                window.open(links[platform], '_blank');
            }
        });
    });
    
    // Sahifa yuklanganda animatsiyalar
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Animatsiya qilinadigan elementlar
    document.querySelectorAll('.info-item, .faq-item, .contact-form-container, .contact-info-container').forEach(el => {
        observer.observe(el);
    });
    
    // Sahifa yuklanganda
    window.addEventListener('load', function() {
        // Yuklanish animatsiyasi
        document.body.classList.add('loaded');
        
        // Scroll to top button
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollBtn.className = 'scroll-to-top';
        document.body.appendChild(scrollBtn);
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
    });
});

// Formani serverga yuborish (haqiqiy)
async function submitToServer(formData) {
    try {
        // Haqiqiy API endpoint'ingizni qo'ying
        const response = await fetch('https://api.example.com/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error('Server xatosi');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Xatolik:', error);
        throw error;
    }
}