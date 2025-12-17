// Form validatsiyasi va yuborish
class FormHandler {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validatsiya
        this.form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        const errorElement = field.parentElement.querySelector('.error-message');
        
        // Required check
        if (field.hasAttribute('required') && !value) {
            this.showError(errorElement, 'Bu maydon to\'ldirilishi shart');
            return false;
        }
        
        // Email validatsiyasi
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(errorElement, 'Iltimos, to\'g\'ri email kiriting');
                return false;
            }
        }
        
        // Telefon validatsiyasi
        if (field.name === 'phone' && value) {
            const phoneRegex = /^\+?[1-9]\d{1,14}$/;
            if (!phoneRegex.test(value.replace(/\D/g, ''))) {
                this.showError(errorElement, 'Iltimos, to\'g\'ri telefon raqam kiriting');
                return false;
            }
        }
        
        this.clearError(errorElement);
        return true;
    }
    
    showError(element, message) {
        if (element) {
            element.textContent = message;
            element.style.display = 'block';
        }
    }
    
    clearError(element) {
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
        }
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = new FormData(this.form);
        const data = {};
        
        // Barcha maydonlarni tekshirish
        this.form.querySelectorAll('input, textarea, select').forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
            if (field.name) {
                data[field.name] = field.value;
            }
        });
        
        if (!isValid) {
            alert('Iltimos, barcha maydonlarni to\'g\'ri to\'ldiring');
            return;
        }
        
        try {
            // Bu yerda haqiqiy API so'rovi bo'ladi
            // const response = await fetch('https://api.example.com/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // });
            
            // Simulyatsiya
            await this.simulateAPICall(data);
            
            alert('Muvaffaqiyatli yuborildi!');
            this.form.reset();
            
            // LocalStorage ga saqlash
            this.saveToLocalStorage(data);
            
        } catch (error) {
            console.error('Xatolik:', error);
            alert('Xatolik yuz berdi. Iltimos, keyinroq urinib ko\'ring.');
        }
    }
    
    simulateAPICall(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Yuborilgan ma\'lumotlar:', data);
                resolve({ success: true });
            }, 1000);
        });
    }
    
    saveToLocalStorage(data) {
        const submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];
        submissions.push({
            ...data,
            timestamp: new Date().toISOString(),
            id: Date.now()
        });
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
    }
}

// Formani ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    new FormHandler('contactForm');
    new FormHandler('loginForm');
});