// DOM yuklanganidan so'ng
document.addEventListener('DOMContentLoaded', function() {
    // Mobil menyu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Modal oynasi
    const loginBtn = document.querySelector('.btn-login');
    const loginModal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close');
    
    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'block';
        });
        
        closeBtn.addEventListener('click', () => {
            loginModal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });
    }

    // Xizmatlarni yuklash
    loadServices();

    // Formani yuklash
    loadForm();
});

// Xizmatlar ma'lumotlari
const servicesData = [
    {
        id: 1,
        title: "Veb-dizayn",
        description: "Zamonaviy va foydalanuvchilar uchun qulay veb-dizayn",
        price: "$500",
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 2,
        title: "Veb-dasturlash",
        description: "Kuchli va tezkor veb-ilovalar yaratish",
        price: "$1000",
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 3,
        title: "SEO Optimallashtirish",
        description: "Saytingizni Google'da yuqori pozitsiyalarga olib chiqamiz",
        price: "$300",
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 4,
        title: "Mobil Ilova",
        description: "iOS va Android uchun mobil ilovalar",
        price: "$1500",
        image: "https://via.placeholder.com/300x200"
    }
];

// Xizmatlarni DOM'ga yuklash
function loadServices() {
    const servicesContainer = document.getElementById('servicesContainer');
    
    if (!servicesContainer) return;
    
    servicesContainer.innerHTML = '';
    
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}">
            <div class="service-card-content">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <div class="price">${service.price}</div>
                <button class="btn-primary" onclick="orderService(${service.id})">Buyurtma berish</button>
            </div>
        `;
        servicesContainer.appendChild(serviceCard);
    });
}

// Xizmatni buyurtma qilish
function orderService(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (service) {
        alert(`Siz "${service.title}" xizmatini tanladingiz. Narxi: ${service.price}`);
        // Bu yerda haqiqiy buyurtma logikasi bo'ladi
    }
}

// Formani yuklash va validatsiya
function loadForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Ism validatsiyasi
        if (name.length < 2) {
            document.getElementById('nameError').textContent = 'Ism kamida 2 belgidan iborat bo\'lishi kerak';
            isValid = false;
        } else {
            document.getElementById('nameError').textContent = '';
        }
        
        // Email validatsiyasi
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            document.getElementById('emailError').textContent = 'Iltimos, to\'g\'ri email kiriting';
            isValid = false;
        } else {
            document.getElementById('emailError').textContent = '';
        }
        
        // Xabar validatsiyasi
        if (message.length < 10) {
            document.getElementById('messageError').textContent = 'Xabar kamida 10 belgidan iborat bo\'lishi kerak';
            isValid = false;
        } else {
            document.getElementById('messageError').textContent = '';
        }
        
        if (isValid) {
            // Bu yerda formani serverga yuborish logikasi bo'ladi
            alert('Xabaringiz yuborildi! Tez orada siz bilan bog\'lanamiz.');
            contactForm.reset();
            
            // Ma'lumotlarni saqlash (LocalStorage orqali)
            saveContactData(name, email, message);
        }
    });
}

// Ma'lumotlarni LocalStorage'ga saqlash
function saveContactData(name, email, message) {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const newContact = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };
    
    contacts.push(newContact);
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Dark/Light mode toggle (qo'shimcha funksiya)
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-theme');
    
    // O'zgarishni saqlash
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// Saqlangan temani yuklash
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// Dark theme uchun qo'shimcha CSS (qo'shing)
const darkThemeCSS = `
.dark-theme {
    background-color: #1a1a1a;
    color: #f0f0f0;
}

.dark-theme .navbar,
.dark-theme .feature-card,
.dark-theme .service-card {
    background-color: #2d2d2d;
    color: #f0f0f0;
}

.dark-theme .footer {
    background-color: #121212;
}
`;

// Cookie bilan ishlash (qo'shimcha)
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length);
    }
    return null;
}

// Ziyoratchilarni hisoblash
function updateVisitorCount() {
    let count = localStorage.getItem('visitorCount') || 0;
    count = parseInt(count) + 1;
    localStorage.setItem('visitorCount', count);
    
    // Ekranga chiqarish (agar kerak bo'lsa)
    const visitorElement = document.getElementById('visitorCount');
    if (visitorElement) {
        visitorElement.textContent = count;
    }
}

// Sahifa yuklanganda chaqiriladigan funksiyalar
window.onload = function() {
    loadTheme();
    updateVisitorCount();
    
    // Scroll animatsiyasi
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
    document.querySelectorAll('.feature-card, .service-card').forEach(el => {
        observer.observe(el);
    });
};