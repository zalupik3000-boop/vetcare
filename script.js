// ========== Мобильное меню ==========
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger) {
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ========== Слайдер на главной ==========
if (document.querySelector('.slider')) {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentIndex = 0;
    let interval;

    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        const offset = -index * 100;
        document.querySelector('.slider').style.transform = translateX({offset});
        currentIndex = index;
    }
    function nextSlide() { showSlide(currentIndex + 1); }
    function prevSlide() { showSlide(currentIndex - 1); }
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => { clearInterval(interval); prevSlide(); startAuto(); });
        nextBtn.addEventListener('click', () => { clearInterval(interval); nextSlide(); startAuto(); });
    }
    function startAuto() {
        interval = setInterval(() => nextSlide(), 5000);
    }
    startAuto();
}

// ========== FAQ аккордеон ==========
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        question.classList.toggle('active');
        const answer = question.nextElementSibling;
        answer.classList.toggle('show');
    });
});

// ========== Валидация формы обратной связи ==========
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const pet = document.getElementById('pet');
        
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        if (name.value.trim() === '') {
            showError(name, 'Введите ваше имя');
            isValid = false;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            showError(email, 'Введите email');
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            showError(email, 'Введите корректный email');
            isValid = false;
        }
        if (message.value.trim() === '') {
            showError(message, 'Введите сообщение');
            isValid = false;
        }
        if (pet && pet.value === '') {
            showError(pet, 'Укажите вид питомца');
            isValid = false;
        }
        if (isValid) {
            window.location.href = 'thank-you.html';
        }
    });
    function showError(input, message) {
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        input.parentNode.appendChild(error);
    }
}