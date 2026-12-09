:root {
    /* Светлая тема */
    --bg-color: #ffffff;
    --text-color: #000000;
    --accent-color: #0026ff; /* Ярко-синий как на референсе */
    --card-bg: #f0f0f0;
    --border-color: #cccccc;
}

[data-theme="dark"] {
    /* Темная тема из референса */
    --bg-color: #000000;
    --text-color: #ffffff;
    --accent-color: #0026ff;
    --card-bg: #111111;
    --border-color: #333333;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Montserrat', sans-serif;
    transition: background-color 0.3s, color 0.3s;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

/* Шапка (Логотип и текст) */
header {
    padding: 50px 20px;
    display: flex;
    justify-content: center;
}

.brand {
    display: flex;
    align-items: center;
    gap: 30px;
    max-width: 800px;
}

.logo {
    width: 150px; /* Размер логотипа */
    border-radius: 8px;
}

.brand-text h1 {
    color: var(--accent-color);
    font-size: 2.5rem;
    margin-bottom: 10px;
}

.brand-text p {
    font-size: 1.2rem;
    opacity: 0.9;
}

/* Кнопка скачивания */
.download-section {
    text-align: center;
    margin-bottom: 60px;
}

.download-btn {
    display: inline-block;
    background-color: var(--accent-color);
    color: #ffffff;
    padding: 15px 60px;
    font-size: 1.2rem;
    font-weight: bold;
    text-decoration: none;
    border-radius: 12px; /* Скругленные углы как ты просил */
    transition: transform 0.2s, opacity 0.2s;
}

.download-btn:hover {
    transform: scale(1.05);
    opacity: 0.9;
}

/* Секция скриншотов (Карусель) */
.screenshots {
    text-align: center;
    padding: 0 20px 60px 20px;
}

.screenshots h2 {
    margin-bottom: 30px;
    font-size: 2rem;
}

.carousel-container {
    max-width: 800px;
    margin: 0 auto;
    overflow: hidden;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.carousel-track {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory; /* Привязка к картинкам */
    scroll-behavior: smooth;
    scrollbar-width: none; /* Скрываем скроллбар в Firefox */
}

.carousel-track::-webkit-scrollbar {
    display: none; /* Скрываем скроллбар в Chrome */
}

.carousel-track img {
    min-width: 100%;
    scroll-snap-align: center;
    object-fit: cover;
}

/* Карточка разработчика */
.developer {
    padding: 40px 20px;
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
}

.dev-card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 30px;
    display: flex;
    align-items: center;
    gap: 30px;
    margin-top: 20px;
}

.dev-photo {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--accent-color);
}

.dev-info h3 {
    color: var(--accent-color);
    margin-bottom: 5px;
}

/* Подвал */
footer {
    margin-top: auto;
    text-align: center;
    padding: 20px;
    border-top: 1px solid var(--border-color);
    opacity: 0.6;
}

/* Переключатель темы (Ползунок) */
.theme-switch {
    position: fixed;
    top: 20px;
    right: 20px;
    display: inline-block;
    width: 60px;
    height: 34px;
    z-index: 100;
}

.theme-switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: #555;
    transition: .4s;
    border-radius: 34px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
}

/* Когда включена светлая тема */
input:checked + .slider {
    background-color: var(--accent-color);
}

input:checked + .slider:before {
    transform: translateX(26px);
}

/* Мобильная адаптация */
@media (max-width: 768px) {
    .brand { flex-direction: column; text-align: center; }
    .dev-card { flex-direction: column; text-align: center; }
}
