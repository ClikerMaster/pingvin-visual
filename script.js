document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Логика смены темы ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        // Если тема светлая, ставим ползунок в положение "включено"
        if (savedTheme === 'light') themeToggle.checked = true;
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // --- 2. Логика анимированного слайдера скриншотов ---
    const carousel = document.getElementById('carousel');
    const images = carousel.querySelectorAll('img');
    let currentIndex = 0;

    setInterval(() => {
        currentIndex++;
        // Если дошли до конца, начинаем сначала
        if (currentIndex >= images.length) {
            currentIndex = 0;
        }
        
        // Прокручиваем к следующей картинке
        carousel.scrollTo({
            left: carousel.clientWidth * currentIndex,
            behavior: 'smooth'
        });
    }, 3000); // 3000 миллисекунд = 3 секунды. Можешь поменять время здесь.
});
