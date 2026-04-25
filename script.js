// 1. إعدادات السلايدر
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function startHeroSlider() {
    if (slides.length === 0) return;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 2000);
}

// 2. تأثير الكتابة
const titleText = "The Best Swimmer";
const subtitleText = "احترافية، أمان، واستشفاء حقيقي";

function typeWriter(text, elementId, speed, callback) {
    let i = 0;
    const element = document.getElementById(elementId);
    if (!element) return;
    element.innerHTML = ""; 
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// 3. نظام الواتساب (تعديل للرقم الموحد 01091522195)
function initWhatsAppSystem() {
    // الرقم الأساسي اللي طلبته
    const mainNumber = '201091522195';
    const targetUrl = `https://wa.me/${mainNumber}`;
    
    // تحديث الأيقونة العائمة
    const whatsappFloat = document.getElementById('whatsapp-link');
    if (whatsappFloat) whatsappFloat.href = targetUrl;

    // تحديث جميع أزرار الحجز في الموقع بالكامل
    const allBookBtns = document.querySelectorAll('#book-now-btn, .whatsapp-dynamic-link, .btn-book');
    allBookBtns.forEach(btn => {
        // إذا كان الزر ليس رابطاً لصفحة أخرى (مثل services.html)، نغير الرابط للواتساب
        if (btn.tagName === 'A' && !btn.getAttribute('href').includes('.html')) {
            btn.href = targetUrl;
            btn.target = "_blank"; // يفتح في صفحة جديدة
        }
    });
}

// 4. وظائف الأكورديون
function toggleAccordion(id) {
    const content = document.getElementById(id);
    if (!content) return;

    const allContents = document.querySelectorAll('.accordion-content');
    allContents.forEach(item => {
        if (item.id !== id) {
            item.classList.remove('active');
        }
    });

    content.classList.toggle('active');
}

// 5. وظائف المودال (فتح الصور)
function openModal(src) {
    const modal = document.getElementById("imageModal");
    const fullImg = document.getElementById("fullImage");
    if(modal && fullImg) {
        modal.style.display = "flex";
        fullImg.src = src;
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    if(modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// تشغيل الوظائف عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    startHeroSlider();
    initWhatsAppSystem();
    if(document.getElementById("typing-title")){
        typeWriter(titleText, "typing-title", 100, () => {
            typeWriter(subtitleText, "typing-subtitle", 70);
        });
    }
});