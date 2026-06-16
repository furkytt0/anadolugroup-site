// === 1. MOBIL MENU (TEMEL JAVASCRIPT ETKILESIMI) ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Menüye bir link tıklandığında menüyü kapat (mobilde daha iyi UX)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// === 2. İLETİŞİM FORMU KONTROLÜ (TEMEL JAVASCRIPT ETKILESIMI) ===
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Sayfanın yenilenmesini engelle

        const name = document.getElementById('name').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basit form kontrolü: Ad ve Mesaj alanları boş mu?
        if (name === '' || message === '') {
            formMessage.textContent = 'Lütfen "Ad Soyad" ve "Mesajınız" alanlarını doldurunuz.';
            formMessage.className = 'form-message error'; // Hata mesajı stili
        } else {
            formMessage.textContent = 'Mesajınız başarıyla gönderildi! (Bu bir simülasyondur.)';
            formMessage.className = 'form-message success'; // Başarı mesajı stili
            contactForm.reset(); // Formu temizle
        }
    });
}

// === 3. SAYFA YÜKLENDİĞİNDE BİR BİLGİ MESAJI (İSTEĞE BAĞLI) ===
console.log('Anadolu Group Holding web sitesine hoş geldiniz!');
// Bu, sadece geliştirici konsolunda görünür.