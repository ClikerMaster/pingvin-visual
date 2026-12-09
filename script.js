document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Переключение темы ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'light') themeToggle.checked = true;
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // --- 2. Управление каруселью ---
    const carousel = document.getElementById('carousel');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    const totalSlides = 6;
    let autoScrollInterval;

    // Функция обновления активной точки
    function updateDots() {
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Функция перелистывания
    function scrollToSlide(index) {
        if (index >= totalSlides) currentIndex = 0;
        else if (index < 0) currentIndex = totalSlides - 1;
        else currentIndex = index;

        carousel.scrollTo({
            left: carousel.clientWidth * currentIndex,
            behavior: 'smooth'
        });
        updateDots();
    }

    // Глобальные функции для кнопок HTML
    window.moveSlide = function(direction) {
        scrollToSlide(currentIndex + direction);
        resetAutoScroll();
    };

    window.setSlide = function(index) {
        scrollToSlide(index);
        resetAutoScroll();
    };

    // Авто-прокрутка
    function startAutoScroll() {
        autoScrollInterval = setInterval(() => {
            scrollToSlide(currentIndex + 1);
        }, 4000); // 4000 мс = 4 секунды
    }

    function resetAutoScroll() {
        clearInterval(autoScrollInterval);
        startAutoScroll();
    }

    if (carousel) {
        startAutoScroll();
    }

    // --- 3. Тест звуков ---
    window.playSound = function(fileName) {
        // Воспроизводим звук
        let audio = new Audio(fileName);
        audio.play().catch(error => {
            console.error("Ошибка воспроизведения звука. Убедись, что файл загружен на GitHub:", fileName, error);
            alert("Не удалось воспроизвести звук. Убедись, что файл " + fileName + " загружен в репозиторий.");
        });
    };
});
