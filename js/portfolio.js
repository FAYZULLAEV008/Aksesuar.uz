// Portfolio Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Portfolio ma'lumotlari
    const portfolioData = [
        {
            id: 1,
            title: "E-commerce Platform",
            description: "Keng funksiyali onlayn do'kon platformasi",
            category: "ecommerce",
            tags: ["E-commerce", "React", "Node.js"],
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Fashion Store",
                year: "2023",
                technologies: ["React", "Node.js", "MongoDB", "Stripe"],
                features: ["Mahsulot boshqaruvi", "To'lov tizimi", "Buyurtma tizimi", "Admin panel"]
            }
        },
        {
            id: 2,
            title: "Corporate Website",
            description: "Korporativ veb-sayt va blog platformasi",
            category: "web",
            tags: ["Corporate", "WordPress", "SEO"],
            image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Tech Solutions Inc.",
                year: "2023",
                technologies: ["WordPress", "PHP", "MySQL", "JavaScript"],
                features: ["Blog platformasi", "Xodimlar bo'limi", "Aloqa formasi", "SEO optimallashtirish"]
            }
        },
        {
            id: 3,
            title: "Mobile App UI",
            description: "Zamonaviy mobil ilova interfeysi",
            category: "design",
            tags: ["UI/UX", "Figma", "Mobile"],
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w-400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Startup Company",
                year: "2023",
                technologies: ["Figma", "Adobe XD", "Sketch"],
                features: ["Prototip", "User Flow", "Wireframing", "Design System"]
            }
        },
        {
            id: 4,
            title: "Food Delivery App",
            description: "Oziq-ovqat yetkazib berish mobil ilovasi",
            category: "mobile",
            tags: ["React Native", "Mobile", "App"],
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Food Express",
                year: "2023",
                technologies: ["React Native", "Firebase", "Redux"],
                features: ["Real-time tracking", "To'lov tizimi", "Restoran paneli", "Rating system"]
            }
        },
        {
            id: 5,
            title: "Landing Page Design",
            description: "Marketing kampaniyasi uchun landing page",
            category: "design",
            tags: ["Landing", "Marketing", "Conversion"],
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Marketing Agency",
                year: "2023",
                technologies: ["HTML/CSS", "JavaScript", "GSAP"],
                features: ["Animatsiyalar", "A/B testing", "Analytics", "SEO optimallashtirish"]
            }
        },
        {
            id: 6,
            title: "Hotel Booking System",
            description: "Mehmonxona bron qilish tizimi",
            category: "web",
            tags: ["Booking", "PHP", "Laravel"],
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop",
            link: "#",
            details: {
                client: "Hotel Chain",
                year: "2023",
                technologies: ["Laravel", "Vue.js", "MySQL", "Stripe"],
                features: ["Xona bron qilish", "To'lov tizimi", "Admin panel", "Mijozlar boshqaruvi"]
            }
        }
    ];

    // DOM elementlari
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.getElementById('portfolioItems');
    const projectModal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalBody = document.querySelector('.modal-body');

    // Testimonial slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    // Dastlabki portfolio elementlarni yuklash
    loadPortfolioItems('all');

    // Filter tugmalariga hodisa qo'shish
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Faol filterni o'zgartirish
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Portfolio elementlarini filter qilish
            const filter = this.getAttribute('data-filter');
            loadPortfolioItems(filter);
        });
    });

    // Portfolio elementlarini yuklash
    function loadPortfolioItems(filter) {
        const filteredItems = filter === 'all' 
            ? portfolioData 
            : portfolioData.filter(item => item.category === filter);
        
        portfolioItems.innerHTML = '';
        
        filteredItems.forEach(item => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = 'portfolio-item';
            portfolioItem.setAttribute('data-id', item.id);
            
            portfolioItem.innerHTML = `
                <div class="portfolio-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="portfolio-content">
                    <div class="portfolio-tags">
                        ${item.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                    </div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <a href="#" class="portfolio-link view-project" data-id="${item.id}">
                        Batafsil <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            `;
            
            portfolioItems.appendChild(portfolioItem);
        });
        
        // "Batafsil" tugmalariga hodisa qo'shish
        document.querySelectorAll('.view-project').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const projectId = this.getAttribute('data-id');
                openProjectModal(projectId);
            });
        });
    }

    // Project modalini ochish
    function openProjectModal(projectId) {
        const project = portfolioData.find(item => item.id == projectId);
        
        if (!project) return;
        
        modalBody.innerHTML = `
            <div class="project-modal-content">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>
                <div class="project-details">
                    <h2>${project.title}</h2>
                    <p class="project-description">${project.description}</p>
                    
                    <div class="project-info">
                        <div class="info-item">
                            <h4>Mijoz:</h4>
                            <p>${project.details.client}</p>
                        </div>
                        <div class="info-item">
                            <h4>Yil:</h4>
                            <p>${project.details.year}</p>
                        </div>
                        <div class="info-item">
                            <h4>Kategoriya:</h4>
                            <p>${project.category}</p>
                        </div>
                    </div>
                    
                    <div class="project-technologies">
                        <h4>Ishlatilgan texnologiyalar:</h4>
                        <div class="tech-tags">
                            ${project.details.technologies.map(tech => 
                                `<span class="tech-tag">${tech}</span>`
                            ).join('')}
                        </div>
                    </div>
                    
                    <div class="project-features">
                        <h4>Asosiy funksiyalar:</h4>
                        <ul>
                            ${project.details.features.map(feature => 
                                `<li><i class="fas fa-check"></i> ${feature}</li>`
                            ).join('')}
                        </ul>
                    </div>
                    
                    <div class="project-actions">
                        <a href="${project.link}" class="btn-primary" target="_blank">
                            <i class="fas fa-external-link-alt"></i> Saytni ko'rish
                        </a>
                        <button class="btn-secondary close-modal">
                            <i class="fas fa-times"></i> Yopish
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        projectModal.style.display = 'block';
        
        // Modal yopish
        modalClose.addEventListener('click', closeModal);
        document.querySelector('.close-modal')?.addEventListener('click', closeModal);
        window.addEventListener('click', function(e) {
            if (e.target === projectModal) {
                closeModal();
            }
        });
        
        // Scrollni tepaga olib chiqish
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeModal() {
        projectModal.style.display = 'none';
    }

    // Testimonial slider funksiyalari
    function showSlide(index) {
        // Chegaralarni tekshirish
        if (index >= testimonialSlides.length) index = 0;
        if (index < 0) index = testimonialSlides.length - 1;
        
        // Barcha slaydlarni yashirish
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Faol slaydni ko'rsatish
        testimonialSlides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }

    // Avvalgi slayd
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });
    }

    // Keyingi slayd
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });
    }

    // Dot'larni bosish
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Avtomatik slider
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);

    // Portfolio elementlariga hover effekti
    portfolioItems.addEventListener('mouseover', function(e) {
        const item = e.target.closest('.portfolio-item');
        if (item) {
            item.classList.add('hover');
        }
    });

    portfolioItems.addEventListener('mouseout', function(e) {
        const item = e.target.closest('.portfolio-item');
        if (item) {
            item.classList.remove('hover');
        }
    });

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
    document.querySelectorAll('.portfolio-item, .stat-item, .testimonial-content').forEach(el => {
        observer.observe(el);
    });

    // Statistikani ko'rsatish
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }

    // Statistikani boshlash
    const statNumbers = document.querySelectorAll('.stat-item h3');
    let animated = false;

    function startStatsAnimation() {
        if (animated) return;
        
        const stats = [150, 85, 25, 10];
        statNumbers.forEach((number, index) => {
            animateCounter(number, stats[index], 2000);
        });
        
        animated = true;
    }

    // Statistikani ko'rishda animatsiya
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startStatsAnimation();
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.portfolio-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});