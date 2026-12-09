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
    const track = document.getElementById('carousel');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let autoScrollInterval;

    if (track) {
        // Функция обновления активной точки
        const updateDots = () => {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        };

        // Функция перелистывания
        const scrollToSlide = (index) => {
            const images = track.querySelectorAll('img');
            if (images.length === 0) return;

            if (index >= images.length) currentIndex = 0;
            else if (index < 0) currentIndex = images.length - 1;
            else currentIndex = index;

            // Скроллим ровно на ширину одной картинки
            track.scrollTo({
                left: images[currentIndex].offsetLeft - track.offsetLeft,
                behavior: 'smooth'
            });
            updateDots();
        };

        // Глобальные функции для кнопок (вызываются из HTML)
        window.moveSlide = (direction) => {
            scrollToSlide(currentIndex + direction);
            resetAutoScroll();
        };

        window.setSlide = (index) => {
            scrollToSlide(index);
            resetAutoScroll();
        };

        // Авто-прокрутка
        const startAutoScroll = () => {
            autoScrollInterval = setInterval(() => {
                scrollToSlide(currentIndex + 1);
            }, 4000);
        };

        const resetAutoScroll = () => {
            clearInterval(autoScrollInterval);
            startAutoScroll();
        };

        startAutoScroll();
    }

    // --- 3. Тест звуков ---
    window.playSound = function(fileName) {
        let audio = new Audio(fileName);
        audio.play().catch(error => {
            console.error("Ошибка загрузки звука:", error);
            alert("Не удалось воспроизвести звук " + fileName + ". Убедись, что файл загружен на GitHub и имеет правильное расширение (.mp3).");
        });
    };
});
