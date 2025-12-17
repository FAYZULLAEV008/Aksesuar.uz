// Kirish modalini yangilash
function updateLoginModal() {
    const loginBtn = document.querySelector('.btn-login');
    const loginModal = document.getElementById('loginModal');
    
    if (loginBtn && loginModal) {
        // Eski hodisani olib tashlash
        loginBtn.replaceWith(loginBtn.cloneNode(true));
        
        // Yangi hodisa qo'shish
        const newLoginBtn = document.querySelector('.btn-login');
        newLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Kirish sahifasiga yo'naltirish
            window.location.href = 'login.html';
        });
    }
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', function() {
    updateLoginModal();
    
    // Foydalanuvchi holatini tekshirish
    checkUserStatus();
});

// Foydalanuvchi holatini tekshirish
function checkUserStatus() {
    const userData = localStorage.getItem('userData');
    const loginBtn = document.querySelector('.btn-login');
    
    if (userData && loginBtn) {
        const user = JSON.parse(userData);
        loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name || user.email}`;
        loginBtn.href = 'profile.html'; // Profil sahifasiga yo'naltirish
    }
}

// Chiqish funksiyasi
function logout() {
    localStorage.removeItem('userData');
    window.location.href = 'index.html';
}