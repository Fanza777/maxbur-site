// Анимация счетчиков
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            if (target >= 200) {
                element.textContent = target + '+';
            } else {
                element.textContent = target;
            }
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Запуск анимации счетчиков при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
});

// Обработка форм
document.addEventListener('DOMContentLoaded', function() {
    const calculationForm = document.getElementById('calculationForm');
    const feedbackForm = document.getElementById('feedbackForm');
    const successModal = document.getElementById('successModal');
    const modalClose = document.querySelector('.modal-close');

    // Форма расчета стоимости
    if (calculationForm) {
        calculationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Валидация
            const phone = document.getElementById('phone').value;
            const name = document.getElementById('name').value;
            const privacy = document.getElementById('privacy').checked;

            if (!name || !phone || !privacy) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }

            // Здесь можно добавить отправку данных на сервер
            console.log('Форма расчета отправлена:', {
                service: document.getElementById('service').value,
                material: document.getElementById('material').value,
                address: document.getElementById('address').value,
                task: document.getElementById('task').value,
                name: name,
                phone: phone
            });

            // Показываем модальное окно
            successModal.classList.add('active');
            
            // Очищаем форму
            calculationForm.reset();
        });
    }

    // Форма обратной связи
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('feedbackName').value;
            const phone = document.getElementById('feedbackPhone').value;

            if (!name || !phone) {
                alert('Пожалуйста, заполните все поля');
                return;
            }

            // Здесь можно добавить отправку данных на сервер
            console.log('Форма обратной связи отправлена:', {
                name: name,
                phone: phone
            });

            // Показываем модальное окно
            successModal.classList.add('active');
            
            // Очищаем форму
            feedbackForm.reset();
        });
    }

    // Закрытие модального окна
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            successModal.classList.remove('active');
        });
    }

    // Закрытие модального окна при клике вне его
    if (successModal) {
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // Кнопки "Оставить заявку"
    const requestButtons = document.querySelectorAll('[data-form="main"]');
    requestButtons.forEach(button => {
        button.addEventListener('click', function() {
            const formSection = document.getElementById('pricing');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
});

// Маска для телефона
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.startsWith('8')) {
                value = '7' + value.substring(1);
            }
            if (value.startsWith('7')) {
                value = '+7' + value.substring(1);
            }
            if (value.length > 1) {
                let formatted = value.substring(0, 2);
                if (value.length > 2) {
                    formatted += ' ' + value.substring(2, 5);
                }
                if (value.length > 5) {
                    formatted += ' ' + value.substring(5, 8);
                }
                if (value.length > 8) {
                    formatted += ' ' + value.substring(8, 10);
                }
                if (value.length > 10) {
                    formatted += ' ' + value.substring(10, 12);
                }
                e.target.value = formatted;
            }
        });
    });
});

// Карусель услуг
document.addEventListener('DOMContentLoaded', function() {
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselArrows = document.querySelectorAll('.carousel-arrow');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 1; // Начинаем с центральной карточки
    
    if (carouselTrack && carouselArrows.length > 0) {
        const totalSlides = document.querySelectorAll('.service-card').length;
        
        function updateCarousel() {
            const offset = -currentSlide * 100;
            carouselTrack.style.transform = `translateX(${offset}%)`;
            
            // Обновляем активные точки
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
        
        carouselArrows.forEach(arrow => {
            arrow.addEventListener('click', function() {
                if (this.classList.contains('carousel-arrow-left')) {
                    currentSlide = Math.max(0, currentSlide - 1);
                } else {
                    currentSlide = Math.min(totalSlides - 1, currentSlide + 1);
                }
                updateCarousel();
            });
        });
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentSlide = index;
                updateCarousel();
            });
        });
        
        // Автопрокрутка (опционально)
        // setInterval(() => {
        //     currentSlide = (currentSlide + 1) % totalSlides;
        //     updateCarousel();
        // }, 5000);
    }
});

