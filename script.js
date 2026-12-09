document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Загрузка темы
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'light') themeToggle.checked = true;
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    // Переключение темы
    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Карусель (только если мы на главной странице)
    const carousel = document.getElementById('carousel');
    if (carousel) {
        const images = carousel.querySelectorAll('img');
        let currentIndex = 0;

        setInterval(() => {
            currentIndex++;
            if (currentIndex >= images.length) currentIndex = 0;
            carousel.scrollTo({
                left: carousel.clientWidth * currentIndex,
                behavior: 'smooth'
            });
        }, 3000);
    }
});
