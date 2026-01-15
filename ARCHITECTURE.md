# ARCHITECTURE - План редизайна лендинга NEW BAND

## Обзор проекта

**Бренд**: NEW BAND — производитель премиальных гармоник ручной сборки

**Цель редизайна**: Создать профессиональный, стильный и адаптивный лендинг, который подчеркивает качество и премиальность продукта, избегая "сделанного ИИ" вида.

---

## Технологический стек

### Frontend
- **HTML5** — семантическая разметка
- **CSS3** — чистый CSS без фреймворков (для максимального контроля и производительности)
- **JavaScript (ES6+)** — интерактивность и анимации
- **GSAP 3.12.2** — профессиональные анимации (уже используется)
- **ScrollTrigger** — анимации при скролле (уже используется)

### Иконки
- **Lucide Icons** — профессиональный набор иконок (рекомендуется)
  - URL: https://lucide.dev/
  - CDN: https://unpkg.com/lucide@latest
  - Альтернативы: Heroicons, Phosphor Icons

### Шрифты
- **Inter** — основной шрифт (Google Fonts)
- **Playfair Display** — заголовки для премиального вида

---

## Новая визуальная концепция

### Цветовая схема

```css
:root {
    /* Primary Colors */
    --color-primary: #0F172A;        /* Deep Navy */
    --color-primary-light: #1E293B;  /* Light Navy */
    --color-primary-dark: #020617;   /* Darkest Navy */
    
    /* Accent Colors */
    --color-accent: #D4AF37;         /* Gold Premium */
    --color-accent-light: #E5C158;   /* Light Gold */
    --color-accent-dark: #B8941F;    /* Dark Gold */
    
    /* Secondary Colors */
    --color-secondary: #64748B;      /* Slate */
    --color-secondary-light: #94A3B8;
    
    /* Background Colors */
    --color-bg-primary: #F8FAFC;     /* Off-white */
    --color-bg-secondary: #FFFFFF;   /* Pure white */
    --color-bg-dark: #0F172A;        /* Dark background */
    
    /* Text Colors */
    --color-text-primary: #0F172A;
    --color-text-secondary: #475569;
    --color-text-muted: #94A3B8;
    --color-text-white: #FFFFFF;
    
    /* Functional Colors */
    --color-success: #10B981;
    --color-error: #EF4444;
    --color-warning: #F59E0B;
    
    /* Gradients */
    --gradient-primary: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
    --gradient-accent: linear-gradient(135deg, #D4AF37 0%, #E5C158 100%);
    --gradient-hero: linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.85) 100%);
    
    /* Shadows */
    --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(15, 23, 42, 0.1);
    --shadow-xl: 0 20px 25px -5px rgba(15, 23, 42, 0.1);
    --shadow-glow: 0 0 40px rgba(212, 175, 55, 0.3);
}
```

### Типографика

```css
:root {
    /* Font Families */
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-display: 'Playfair Display', Georgia, serif;
    
    /* Font Sizes */
    --font-size-xs: 0.75rem;      /* 12px */
    --font-size-sm: 0.875rem;     /* 14px */
    --font-size-base: 1rem;       /* 16px */
    --font-size-lg: 1.125rem;     /* 18px */
    --font-size-xl: 1.25rem;      /* 20px */
    --font-size-2xl: 1.5rem;      /* 24px */
    --font-size-3xl: 1.875rem;    /* 30px */
    --font-size-4xl: 2.25rem;     /* 36px */
    --font-size-5xl: 3rem;        /* 48px */
    --font-size-6xl: 3.75rem;     /* 60px */
    
    /* Font Weights */
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    --font-weight-extrabold: 800;
    
    /* Line Heights */
    --line-height-tight: 1.1;
    --line-height-normal: 1.5;
    --line-height-relaxed: 1.75;
    
    /* Letter Spacing */
    --letter-spacing-tight: -0.025em;
    --letter-spacing-normal: 0;
    --letter-spacing-wide: 0.025em;
    --letter-spacing-wider: 0.05em;
}
```

### Spacing System

```css
:root {
    --spacing-0: 0;
    --spacing-1: 0.25rem;   /* 4px */
    --spacing-2: 0.5rem;    /* 8px */
    --spacing-3: 0.75rem;   /* 12px */
    --spacing-4: 1rem;      /* 16px */
    --spacing-5: 1.25rem;   /* 20px */
    --spacing-6: 1.5rem;    /* 24px */
    --spacing-8: 2rem;      /* 32px */
    --spacing-10: 2.5rem;   /* 40px */
    --spacing-12: 3rem;     /* 48px */
    --spacing-16: 4rem;     /* 64px */
    --spacing-20: 5rem;     /* 80px */
    --spacing-24: 6rem;     /* 96px */
}
```

### Border Radius

```css
:root {
    --radius-none: 0;
    --radius-sm: 0.25rem;   /* 4px */
    --radius-md: 0.5rem;    /* 8px */
    --radius-lg: 0.75rem;   /* 12px */
    --radius-xl: 1rem;      /* 16px */
    --radius-2xl: 1.5rem;   /* 24px */
    --radius-full: 9999px;
}
```

### Transitions

```css
:root {
    --transition-fast: 0.15s ease;
    --transition-base: 0.3s ease;
    --transition-slow: 0.5s ease;
    --transition-slower: 0.7s ease;
}
```

---

## Структура секций лендинга

### 1. Hero Section

**Назначение**: Привлечь внимание и передать премиальность бренда

**Контент**:
- Логотип NEW BAND (обновленный)
- Заголовок: "Премиальные гармоники ручной сборки"
- Подзаголовок: "Откройте новое измерение звука с NEW BAND"
- Краткое описание (сокращенный текст о компании)
- Два CTA: "Заказать" и "Узнать больше"
- Фоновая анимация (subtle)

**Размеры**:
- Высота: 100vh (минимум 700px)
- Padding: var(--spacing-24) отступы

---

### 2. Уникальность (3 блока)

**Назначение**: Продемонстрировать ключевые преимущества

**Блок 1: Ручная сборка**
- Иконка: `hand-coins` или `wrench` (Lucide)
- Заголовок: "Ручная сборка"
- Описание: "Каждая гармоника собирается вручную мастерами с 20+ летним опытом"

**Блок 2: Встроенные звукосниматели**
- Иконка: `radio` или `mic` (Lucide)
- Заголовок: "Встроенные звукосниматели"
- Описание: "Профессиональные pickups для записи без микрофона"

**Блок 3: Запатентованная система клапанов**
- Иконка: `settings` или `sliders` (Lucide)
- Заголовок: "Запатентованная система"
- Описание: "Регулируемый воздушный поток для идеального звука"

**Размеры**:
- Grid: 3 колонки на десктопе, 1 на мобильных
- Gap: var(--spacing-8)
- Padding карточки: var(--spacing-8)

---

### 3. О компании

**Назначение**: Рассказать историю и ценности бренда

**Контент** (сокращенный текст):
```
Искусство, рожденное в гармонии инноваций и традиций.

Мы создаем гармоники, которые раскрывают ваш потенциал и делают каждый аккорд живым. Наша команда объединяет опыт и страсть, чтобы подарить вам лучший звук и незабываемые эмоции.

Выберите NEW BAND и откройте новое измерение музыки — ведь ваш талант заслуживает инструмента, который сможет его по-настоящему раскрыть.
```

**Размеры**:
- Max-width: 800px
- Padding: var(--spacing-16) var(--spacing-8)

---

### 4. Характеристики

**Назначение**: Техническая информация о продукте

**Контент**:
- Таблица характеристик (сохранить существующие данные)
- Материалы (сохранить существующие данные)

**Размеры**:
- Grid: 2 колонки на десктопе, 1 на мобильных

---

### 5. Форма заказа

**Назначение**: Конверсия посетителей в лиды

**Контент**:
- Заголовок: "Заказать NEW BAND"
- Поля: Имя, Email/телефон, Сообщение
- Кнопка: "Отправить заявку"
- Контакты: Telegram

**Размеры**:
- Max-width формы: 500px

---

### 6. Footer

**Назначение**: Навигация и контактная информация

**Контент**:
- Логотип NEW BAND
- Навигационные ссылки
- Контакты
- Copyright

---

## Фоновая анимация (Subtle Background Animation)

### Концепция

На заднем фоне должны двигаться и высвечиваться ключевые элементы гармоники (subtle, профессиональная, не отвлекающая).

### Техническая реализация

**Подход**: Использование CSS анимаций + JavaScript для создания плавного, ненавязчивого эффекта

**Элементы анимации**:
1. **Золотые частицы** — тонкие золотые точки, медленно дрейфующие
2. **Контуры гармоник** — полупрозрачные SVG контуры, медленно появляющиеся и исчезающие
3. **Градиентные волны** — плавные градиентные переходы

**CSS Animation**:

```css
/* Golden particles */
.background-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--color-accent);
    border-radius: 50%;
    opacity: 0.3;
    animation: float 20s infinite ease-in-out;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0) translateX(0);
        opacity: 0.3;
    }
    25% {
        transform: translateY(-100px) translateX(50px);
        opacity: 0.5;
    }
    50% {
        transform: translateY(-50px) translateX(-30px);
        opacity: 0.4;
    }
    75% {
        transform: translateY(-150px) translateX(20px);
        opacity: 0.6;
    }
}

/* Harmonica outlines */
.harmonica-outline {
    position: absolute;
    opacity: 0.05;
    animation: pulse 15s infinite ease-in-out;
}

@keyframes pulse {
    0%, 100% {
        opacity: 0.05;
        transform: scale(1);
    }
    50% {
        opacity: 0.1;
        transform: scale(1.05);
    }
}

/* Gradient waves */
.gradient-wave {
    position: absolute;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 70% 70%, rgba(15, 23, 42, 0.05) 0%, transparent 50%);
    animation: wave 30s infinite linear;
}

@keyframes wave {
    0% {
        transform: translate(0, 0) rotate(0deg);
    }
    50% {
        transform: translate(-50%, -50%) rotate(180deg);
    }
    100% {
        transform: translate(0, 0) rotate(360deg);
    }
}
```

**JavaScript Implementation**:

```javascript
// Создание частиц
function createParticles(count) {
    const container = document.querySelector('.hero__background');
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'background-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// Создание контуров гармоник
function createHarmonicaOutlines() {
    const container = document.querySelector('.hero__background');
    const positions = [
        { left: '10%', top: '20%', rotation: -15 },
        { left: '80%', top: '30%', rotation: 20 },
        { left: '20%', top: '70%', rotation: 10 },
        { left: '70%', top: '80%', rotation: -10 }
    ];
    
    positions.forEach((pos, i) => {
        const outline = document.createElement('div');
        outline.className = 'harmonica-outline';
        outline.style.left = pos.left;
        outline.style.top = pos.top;
        outline.style.transform = `rotate(${pos.rotation}deg)`;
        outline.style.animationDelay = i * 3 + 's';
        outline.innerHTML = getHarmonicaSVG();
        container.appendChild(outline);
    });
}
```

**Производительность**:
- Использовать `transform` и `opacity` для анимаций (GPU ускорение)
- Ограничить количество частиц: 15-20 штук
- Использовать `will-change: transform, opacity` для оптимизации

---

## Адаптивная стратегия

### Breakpoints

```css
:root {
    --breakpoint-xs: 375px;
    --breakpoint-sm: 640px;
    --breakpoint-md: 768px;
    --breakpoint-lg: 1024px;
    --breakpoint-xl: 1280px;
    --breakpoint-2xl: 1536px;
}
```

### Mobile-First Approach

**Базовые стили** (mobile-first):
- Container padding: var(--spacing-4)
- Font sizes: базовые значения
- Grid: 1 колонка
- Navigation: hamburger menu

**Tablet** (min-width: 768px):
- Container padding: var(--spacing-6)
- Font sizes: увеличенные на 10%
- Grid: 2 колонки
- Navigation: горизонтальное меню

**Desktop** (min-width: 1024px):
- Container padding: var(--spacing-8)
- Font sizes: увеличенные на 20%
- Grid: 3 колонки
- Navigation: полное меню

**Large Desktop** (min-width: 1280px):
- Container max-width: 1200px
- Font sizes: максимальные значения

### Пример адаптивного CSS

```css
/* Base (Mobile First) */
.container {
    padding: 0 var(--spacing-4);
    max-width: 100%;
}

.hero__title {
    font-size: var(--font-size-3xl);
    line-height: var(--line-height-tight);
}

.features__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-6);
}

/* Tablet */
@media (min-width: 768px) {
    .container {
        padding: 0 var(--spacing-6);
    }
    
    .hero__title {
        font-size: var(--font-size-4xl);
    }
    
    .features__grid {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-8);
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        padding: 0 var(--spacing-8);
        max-width: 1200px;
    }
    
    .hero__title {
        font-size: var(--font-size-5xl);
    }
    
    .features__grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

/* Large Desktop */
@media (min-width: 1280px) {
    .hero__title {
        font-size: var(--font-size-6xl);
    }
}
```

---

## Конкретные изменения для файлов

### public/index.html

**Изменения**:

1. **Обновить бренд**:
   - Заменить "Harmonic" на "NEW BAND" везде
   - Обновить meta tags

2. **Новая структура Hero Section**:
```html
<section class="hero" id="hero">
    <div class="hero__background">
        <div class="hero__gradient"></div>
        <div class="hero__particles"></div>
        <div class="hero__outlines"></div>
    </div>
    
    <div class="container">
        <div class="hero__content">
            <h1 class="hero__title">
                Премиальные гармоники<br>
                <span class="hero__title--accent">Ручной сборки</span>
            </h1>
            
            <p class="hero__subtitle">
                Откройте новое измерение звука с NEW BAND
            </p>
            
            <p class="hero__description">
                Искусство, рожденное в гармонии инноваций и традиций. 
                Мы создаем гармоники, которые раскрывают ваш потенциал.
            </p>
            
            <div class="hero__cta">
                <a href="#contact-section" class="btn btn--primary btn--large">
                    Заказать
                </a>
                <a href="#features" class="btn btn--secondary btn--large">
                    Узнать больше
                </a>
            </div>
        </div>
    </div>
</section>
```

3. **Обновить секцию Features (3 блока)**:
```html
<section class="features" id="features">
    <div class="container">
        <div class="section-header">
            <h2 class="section-header__title">Почему NEW BAND</h2>
            <p class="section-header__subtitle">Три причины выбрать наши гармоники</p>
        </div>
        
        <div class="features__grid">
            <div class="feature-card" data-fade-in>
                <div class="feature-card__icon">
                    <i data-lucide="hand-coins"></i>
                </div>
                <h3 class="feature-card__title">Ручная сборка</h3>
                <p class="feature-card__text">
                    Каждая гармоника собирается вручную мастерами с 20+ летним опытом
                </p>
            </div>
            
            <div class="feature-card" data-fade-in>
                <div class="feature-card__icon">
                    <i data-lucide="radio"></i>
                </div>
                <h3 class="feature-card__title">Встроенные звукосниматели</h3>
                <p class="feature-card__text">
                    Профессиональные pickups для записи без микрофона
                </p>
            </div>
            
            <div class="feature-card" data-fade-in>
                <div class="feature-card__icon">
                    <i data-lucide="settings"></i>
                </div>
                <h3 class="feature-card__title">Запатентованная система</h3>
                <p class="feature-card__text">
                    Регулируемый воздушный поток для идеального звука
                </p>
            </div>
        </div>
    </div>
</section>
```

4. **Добавить секцию About**:
```html
<section class="about" id="about">
    <div class="container">
        <div class="about__content" data-fade-in>
            <h2 class="about__title">О NEW BAND</h2>
            <div class="about__text">
                <p>
                    Искусство, рожденное в гармонии инноваций и традиций.
                </p>
                <p>
                    Мы создаем гармоники, которые раскрывают ваш потенциал и делают каждый аккорд живым. 
                    Наша команда объединяет опыт и страсть, чтобы подарить вам лучший звук и незабываемые эмоции.
                </p>
                <p>
                    Выберите NEW BAND и откройте новое измерение музыки — ведь ваш талант заслуживает 
                    инструмента, который сможет его по-настоящему раскрыть.
                </p>
            </div>
        </div>
    </div>
</section>
```

5. **Удалить секцию Assembly** (SVG анимация гармоник)

6. **Обновить Header**:
```html
<header class="header" id="header">
    <div class="container">
        <div class="header__content">
            <div class="header__logo">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <!-- Новый логотип NEW BAND -->
                </svg>
                <span class="header__logo-text">NEW BAND</span>
            </div>
            
            <nav class="header__nav">
                <a href="#features" class="header__nav-link">Преимущества</a>
                <a href="#about" class="header__nav-link">О компании</a>
                <a href="#specs" class="header__nav-link">Характеристики</a>
                <a href="#contact-section" class="header__nav-link">Контакты</a>
            </nav>
            
            <div class="header__actions">
                <button class="lang-switcher" id="langSwitcher">
                    <span class="lang-switcher__current" id="currentLang">RU</span>
                </button>
                <a href="#contact-section" class="btn btn--primary">Заказать</a>
            </div>
        </div>
    </div>
</header>
```

7. **Добавить мобильное меню**:
```html
<button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
    <span></span>
    <span></span>
    <span></span>
</button>

<nav class="mobile-menu" id="mobileMenu">
    <a href="#features" class="mobile-menu__link">Преимущества</a>
    <a href="#about" class="mobile-menu__link">О компании</a>
    <a href="#specs" class="mobile-menu__link">Характеристики</a>
    <a href="#contact-section" class="mobile-menu__link">Контакты</a>
</nav>
```

---

### public/css/main.css

**Полная переработка с новой дизайн-системой**:

```css
/* ===================================
   CSS Variables (New Design System)
   =================================== */
:root {
    /* Primary Colors */
    --color-primary: #0F172A;
    --color-primary-light: #1E293B;
    --color-primary-dark: #020617;
    
    /* Accent Colors */
    --color-accent: #D4AF37;
    --color-accent-light: #E5C158;
    --color-accent-dark: #B8941F;
    
    /* Secondary Colors */
    --color-secondary: #64748B;
    --color-secondary-light: #94A3B8;
    
    /* Background Colors */
    --color-bg-primary: #F8FAFC;
    --color-bg-secondary: #FFFFFF;
    --color-bg-dark: #0F172A;
    
    /* Text Colors */
    --color-text-primary: #0F172A;
    --color-text-secondary: #475569;
    --color-text-muted: #94A3B8;
    --color-text-white: #FFFFFF;
    
    /* Functional Colors */
    --color-success: #10B981;
    --color-error: #EF4444;
    --color-warning: #F59E0B;
    
    /* Gradients */
    --gradient-primary: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
    --gradient-accent: linear-gradient(135deg, #D4AF37 0%, #E5C158 100%);
    --gradient-hero: linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.85) 100%);
    
    /* Shadows */
    --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(15, 23, 42, 0.1);
    --shadow-xl: 0 20px 25px -5px rgba(15, 23, 42, 0.1);
    --shadow-glow: 0 0 40px rgba(212, 175, 55, 0.3);
    
    /* Spacing */
    --spacing-0: 0;
    --spacing-1: 0.25rem;
    --spacing-2: 0.5rem;
    --spacing-3: 0.75rem;
    --spacing-4: 1rem;
    --spacing-5: 1.25rem;
    --spacing-6: 1.5rem;
    --spacing-8: 2rem;
    --spacing-10: 2.5rem;
    --spacing-12: 3rem;
    --spacing-16: 4rem;
    --spacing-20: 5rem;
    --spacing-24: 6rem;
    
    /* Typography */
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-display: 'Playfair Display', Georgia, serif;
    
    --font-size-xs: 0.75rem;
    --font-size-sm: 0.875rem;
    --font-size-base: 1rem;
    --font-size-lg: 1.125rem;
    --font-size-xl: 1.25rem;
    --font-size-2xl: 1.5rem;
    --font-size-3xl: 1.875rem;
    --font-size-4xl: 2.25rem;
    --font-size-5xl: 3rem;
    --font-size-6xl: 3.75rem;
    
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    --font-weight-extrabold: 800;
    
    --line-height-tight: 1.1;
    --line-height-normal: 1.5;
    --line-height-relaxed: 1.75;
    
    --letter-spacing-tight: -0.025em;
    --letter-spacing-normal: 0;
    --letter-spacing-wide: 0.025em;
    --letter-spacing-wider: 0.05em;
    
    /* Border Radius */
    --radius-none: 0;
    --radius-sm: 0.25rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;
    --radius-2xl: 1.5rem;
    --radius-full: 9999px;
    
    /* Transitions */
    --transition-fast: 0.15s ease;
    --transition-base: 0.3s ease;
    --transition-slow: 0.5s ease;
    --transition-slower: 0.7s ease;
    
    /* Container */
    --container-max-width: 1200px;
    
    /* Header */
    --header-height: 80px;
    
    /* Z-index */
    --z-dropdown: 100;
    --z-sticky: 200;
    --z-fixed: 300;
    --z-modal: 400;
    --z-popover: 500;
}

/* ===================================
   Reset & Base Styles
   =================================== */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: var(--font-primary);
    font-size: var(--font-size-base);
    line-height: var(--line-height-normal);
    color: var(--color-text-primary);
    background-color: var(--color-bg-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

a {
    color: inherit;
    text-decoration: none;
    transition: color var(--transition-fast);
}

button {
    font-family: inherit;
    font-size: inherit;
    cursor: pointer;
    border: none;
    background: none;
}

ul, ol {
    list-style: none;
}

/* ===================================
   Container
   =================================== */
.container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-4);
}

@media (min-width: 768px) {
    .container {
        padding: 0 var(--spacing-6);
    }
}

@media (min-width: 1024px) {
    .container {
        padding: 0 var(--spacing-8);
    }
}

/* ===================================
   Buttons
   =================================== */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-2);
    padding: var(--spacing-3) var(--spacing-6);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    border-radius: var(--radius-full);
    transition: all var(--transition-base);
    position: relative;
    overflow: hidden;
}

.btn--primary {
    background: var(--gradient-accent);
    color: var(--color-primary-dark);
    box-shadow: var(--shadow-glow);
}

.btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 60px rgba(212, 175, 55, 0.5);
}

.btn--secondary {
    background: transparent;
    color: var(--color-text-white);
    border: 2px solid var(--color-accent);
}

.btn--secondary:hover {
    background: var(--color-accent);
    color: var(--color-primary-dark);
}

.btn--large {
    padding: var(--spacing-4) var(--spacing-10);
    font-size: var(--font-size-lg);
}

/* ===================================
   Header
   =================================== */
.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: var(--header-height);
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(212, 175, 55, 0.1);
    z-index: var(--z-fixed);
    transition: transform var(--transition-base);
}

.header--hidden {
    transform: translateY(-100%);
}

.header__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
}

.header__logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.header__logo-text {
    font-family: var(--font-display);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-accent);
    letter-spacing: var(--letter-spacing-wide);
}

.header__nav {
    display: none;
}

@media (min-width: 768px) {
    .header__nav {
        display: flex;
        align-items: center;
        gap: var(--spacing-8);
    }
}

.header__nav-link {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-white);
    position: relative;
    padding: var(--spacing-2) 0;
}

.header__nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--color-accent);
    transition: width var(--transition-base);
}

.header__nav-link:hover::after {
    width: 100%;
}

.header__actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
}

/* Mobile Menu Button */
.mobile-menu-btn {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 30px;
    height: 30px;
    background: transparent;
    border: none;
    cursor: pointer;
    z-index: 1001;
}

.mobile-menu-btn span {
    display: block;
    width: 100%;
    height: 2px;
    background: var(--color-accent);
    transition: all var(--transition-base);
}

.mobile-menu-btn.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.mobile-menu-btn.active span:nth-child(2) {
    opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
}

@media (min-width: 768px) {
    .mobile-menu-btn {
        display: none;
    }
}

/* Mobile Menu */
.mobile-menu {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--color-primary-dark);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-8);
    transform: translateX(100%);
    transition: transform var(--transition-base);
    z-index: 1000;
}

.mobile-menu.active {
    transform: translateX(0);
}

.mobile-menu__link {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-white);
    text-align: center;
}

/* ===================================
   Hero Section
   =================================== */
.hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: var(--header-height);
    overflow: hidden;
    background: var(--color-bg-dark);
}

.hero__background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0;
    overflow: hidden;
}

.hero__gradient {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--gradient-hero);
}

.hero__particles {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.hero__outlines {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

/* Background Particles */
.background-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--color-accent);
    border-radius: 50%;
    opacity: 0.3;
    animation: float 20s infinite ease-in-out;
    will-change: transform, opacity;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0) translateX(0);
        opacity: 0.3;
    }
    25% {
        transform: translateY(-100px) translateX(50px);
        opacity: 0.5;
    }
    50% {
        transform: translateY(-50px) translateX(-30px);
        opacity: 0.4;
    }
    75% {
        transform: translateY(-150px) translateX(20px);
        opacity: 0.6;
    }
}

/* Harmonica Outlines */
.harmonica-outline {
    position: absolute;
    opacity: 0.05;
    animation: pulse 15s infinite ease-in-out;
    will-change: transform, opacity;
}

.harmonica-outline svg {
    width: 200px;
    height: auto;
}

@keyframes pulse {
    0%, 100% {
        opacity: 0.05;
        transform: scale(1);
    }
    50% {
        opacity: 0.1;
        transform: scale(1.05);
    }
}

.hero__content {
    position: relative;
    z-index: 1;
    max-width: 800px;
}

.hero__title {
    font-family: var(--font-display);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-extrabold);
    line-height: var(--line-height-tight);
    margin-bottom: var(--spacing-6);
    color: var(--color-text-white);
}

@media (min-width: 768px) {
    .hero__title {
        font-size: var(--font-size-4xl);
    }
}

@media (min-width: 1024px) {
    .hero__title {
        font-size: var(--font-size-5xl);
    }
}

@media (min-width: 1280px) {
    .hero__title {
        font-size: var(--font-size-6xl);
    }
}

.hero__title--accent {
    color: var(--color-accent);
}

.hero__subtitle {
    font-size: var(--font-size-lg);
    color: var(--color-text-white);
    margin-bottom: var(--spacing-6);
    opacity: 0.9;
}

.hero__description {
    font-size: var(--font-size-base);
    color: var(--color-text-muted);
    margin-bottom: var(--spacing-10);
    line-height: var(--line-height-relaxed);
    max-width: 600px;
}

.hero__cta {
    display: flex;
    gap: var(--spacing-4);
    flex-wrap: wrap;
}

@media (max-width: 767px) {
    .hero__cta {
        flex-direction: column;
    }
    
    .btn--large {
        width: 100%;
    }
}

/* ===================================
   Section Header
   =================================== */
.section-header {
    text-align: center;
    margin-bottom: var(--spacing-16);
}

.section-header__title {
    font-family: var(--font-display);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-3);
    color: var(--color-primary);
}

@media (min-width: 768px) {
    .section-header__title {
        font-size: var(--font-size-4xl);
    }
}

.section-header__subtitle {
    font-size: var(--font-size-lg);
    color: var(--color-text-secondary);
}

/* ===================================
   Features Section
   =================================== */
.features {
    padding: var(--spacing-24) 0;
    background: var(--color-bg-secondary);
}

.features__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
}

@media (min-width: 768px) {
    .features__grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .features__grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

.feature-card {
    background: var(--color-bg-primary);
    border-radius: var(--radius-2xl);
    padding: var(--spacing-8);
    transition: all var(--transition-base);
    border: 1px solid rgba(15, 23, 42, 0.05);
    position: relative;
    overflow: hidden;
}

.feature-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-accent);
    transform: scaleX(0);
    transition: transform var(--transition-base);
}

.feature-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
}

.feature-card:hover::before {
    transform: scaleX(1);
}

.feature-card__icon {
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--gradient-primary);
    color: var(--color-accent);
    border-radius: var(--radius-xl);
    margin-bottom: var(--spacing-6);
}

.feature-card__icon svg {
    width: 32px;
    height: 32px;
}

.feature-card__title {
    font-family: var(--font-display);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-3);
    color: var(--color-primary);
}

.feature-card__text {
    font-size: var(--font-size-base);
    color: var(--color-text-secondary);
    line-height: var(--line-height-relaxed);
}

/* ===================================
   About Section
   =================================== */
.about {
    padding: var(--spacing-24) 0;
    background: var(--color-bg-primary);
}

.about__content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
}

.about__title {
    font-family: var(--font-display);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-10);
    color: var(--color-primary);
}

@media (min-width: 768px) {
    .about__title {
        font-size: var(--font-size-4xl);
    }
}

.about__text {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-6);
}

.about__text p {
    font-size: var(--font-size-lg);
    color: var(--color-text-secondary);
    line-height: var(--line-height-relaxed);
}

/* ===================================
   Specs Section
   =================================== */
.specs {
    padding: var(--spacing-24) 0;
    background: var(--color-bg-secondary);
}

.specs__content {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-12);
}

@media (min-width: 768px) {
    .specs__content {
        grid-template-columns: 1fr 1fr;
    }
}

.specs-table {
    width: 100%;
    border-collapse: collapse;
}

.specs-table__label,
.specs-table__value {
    padding: var(--spacing-4);
    border-bottom: 1px solid rgba(15, 23, 42, 0.1);
}

.specs-table__label {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    background: var(--color-bg-primary);
}

.specs-table__value {
    font-weight: var(--font-weight-semibold);
    color: var(--color-primary);
    text-align: right;
}

.specs-table tr:last-child .specs-table__label,
.specs-table tr:last-child .specs-table__value {
    border-bottom: none;
}

.specs__materials-title {
    font-family: var(--font-display);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-8);
    color: var(--color-primary);
}

.specs__materials-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
}

.specs__material-item {
    display: flex;
    justify-content: space-between;
    padding: var(--spacing-4);
    background: var(--color-bg-primary);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(15, 23, 42, 0.05);
}

.specs__material-name {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
}

.specs__material-value {
    font-weight: var(--font-weight-semibold);
    color: var(--color-primary);
}

/* ===================================
   Contact Section
   =================================== */
.contact {
    padding: var(--spacing-24) 0;
    background: var(--color-bg-primary);
}

.contact__content {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-12);
    align-items: start;
}

@media (min-width: 768px) {
    .contact__content {
        grid-template-columns: 1fr 1fr;
    }
}

.contact-form__field {
    margin-bottom: var(--spacing-6);
}

.contact-form__label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--color-primary);
    margin-bottom: var(--spacing-2);
}

.contact-form__input {
    width: 100%;
    padding: var(--spacing-4);
    font-size: var(--font-size-base);
    font-family: inherit;
    color: var(--color-text-primary);
    background: var(--color-bg-secondary);
    border: 2px solid rgba(15, 23, 42, 0.1);
    border-radius: var(--radius-lg);
    transition: all var(--transition-fast);
}

.contact-form__input:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
}

.contact-form__input--textarea {
    resize: vertical;
    min-height: 120px;
}

.contact-form__submit {
    width: 100%;
}

.contact__info {
    background: var(--color-bg-secondary);
    border-radius: var(--radius-2xl);
    padding: var(--spacing-8);
    border: 1px solid rgba(15, 23, 42, 0.05);
}

.contact__social {
    margin-top: var(--spacing-8);
}

.contact__social-link {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-3);
    padding: var(--spacing-3) var(--spacing-6);
    background: var(--gradient-primary);
    color: var(--color-text-white);
    border-radius: var(--radius-full);
    font-weight: var(--font-weight-semibold);
    transition: all var(--transition-fast);
}

.contact__social-link:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow);
}

/* ===================================
   Footer
   =================================== */
.footer {
    background: var(--color-primary-dark);
    color: var(--color-text-white);
    padding: var(--spacing-16) 0 var(--spacing-8);
}

.footer__content {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-12);
    margin-bottom: var(--spacing-12);
}

@media (min-width: 768px) {
    .footer__content {
        grid-template-columns: 1fr 2fr;
    }
}

.footer__brand {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
}

.footer__logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.footer__logo-text {
    font-family: var(--font-display);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-accent);
}

.footer__tagline {
    font-size: var(--font-size-sm);
    color: rgba(255, 255, 255, 0.7);
}

.footer__links {
    display: flex;
    gap: var(--spacing-12);
}

@media (max-width: 767px) {
    .footer__links {
        flex-direction: column;
        gap: var(--spacing-8);
    }
}

.footer__links-title {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--spacing-4);
    color: var(--color-accent);
}

.footer__links-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);
}

.footer__links-list a {
    font-size: var(--font-size-sm);
    color: rgba(255, 255, 255, 0.8);
    transition: color var(--transition-fast);
}

.footer__links-list a:hover {
    color: var(--color-accent);
}

.footer__bottom {
    padding-top: var(--spacing-8);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer__copyright {
    font-size: var(--font-size-sm);
    color: rgba(255, 255, 255, 0.6);
    text-align: center;
}

/* ===================================
   Utility Classes
   =================================== */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

/* Fade-in animation */
[data-fade-in] {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-fade-in].fade-in {
    opacity: 1;
    transform: translateY(0);
}
```

---

### public/js/main.js

**Изменения**:

1. **Обновить инициализацию**:
```javascript
class App {
    constructor() {
        this.init();
    }
    
    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onReady());
        } else {
            this.onReady();
        }
    }
    
    onReady() {
        console.log('NEW BAND Landing Page initialized');
        
        this.initSmoothScroll();
        this.initMobileMenu();
        this.initScrollToTop();
        this.initBackgroundAnimation();
        this.initFadeInAnimations();
        this.initResizeHandler();
    }
    
    // ... остальные методы без изменений
}
```

2. **Добавить инициализацию фоновой анимации**:
```javascript
initBackgroundAnimation() {
    const particlesContainer = document.querySelector('.hero__particles');
    const outlinesContainer = document.querySelector('.hero__outlines');
    
    if (particlesContainer) {
        this.createParticles(particlesContainer, 15);
    }
    
    if (outlinesContainer) {
        this.createHarmonicaOutlines(outlinesContainer);
    }
}

createParticles(container, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'background-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

createHarmonicaOutlines(container) {
    const positions = [
        { left: '10%', top: '20%', rotation: -15 },
        { left: '80%', top: '30%', rotation: 20 },
        { left: '20%', top: '70%', rotation: 10 },
        { left: '70%', top: '80%', rotation: -10 }
    ];
    
    positions.forEach((pos, i) => {
        const outline = document.createElement('div');
        outline.className = 'harmonica-outline';
        outline.style.left = pos.left;
        outline.style.top = pos.top;
        outline.style.transform = `rotate(${pos.rotation}deg)`;
        outline.style.animationDelay = i * 3 + 's';
        outline.innerHTML = this.getHarmonicaSVG();
        container.appendChild(outline);
    });
}

getHarmonicaSVG() {
    return `
        <svg viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="180" height="60" rx="5" stroke="#D4AF37" stroke-width="1"/>
            <rect x="20" y="30" width="160" height="40" rx="3" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="30" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="55" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="80" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="105" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="130" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
            <rect x="155" y="35" width="20" height="30" rx="1" stroke="#D4AF37" stroke-width="0.5"/>
        </svg>
    `;
}
```

3. **Обновить мобильное меню**:
```javascript
initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('mobile-menu-open');
        });
        
        // Close menu on link click
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('mobile-menu-open');
            });
        });
    }
}
```

---

### public/js/scroll-animation.js

**Изменения**:

1. **Удалить секцию Assembly**:
```javascript
init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error('GSAP or ScrollTrigger not loaded');
        return;
    }
    
    gsap.registerPlugin(ScrollTrigger);
    
    this.initHeroAnimation();
    this.initFeaturesAnimation();
    this.initAboutAnimation();  // Новая анимация
    this.initSpecsAnimation();
    this.initContactAnimation();
    this.initHeaderAnimation();
}
```

2. **Добавить анимацию для About Section**:
```javascript
initAboutAnimation() {
    const aboutContent = document.querySelector('.about__content');
    if (aboutContent) {
        gsap.from(aboutContent, {
            scrollTrigger: {
                trigger: aboutContent,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
}
```

3. **Обновить анимацию Features (3 блока)**:
```javascript
initFeaturesAnimation() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    if (featureCards.length > 0) {
        featureCards.forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 60,
                duration: 0.8,
                delay: index * 0.15,
                ease: 'power3.out'
            });
        });
    }
}
```

---

## Новые Assets (иконки и изображения)

### Иконки (Lucide Icons)

**Необходимые иконки**:
1. `hand-coins` — для блока "Ручная сборка"
2. `radio` — для блока "Встроенные звукосниматели"
3. `settings` — для блока "Запатентованная система"
4. `menu` — для мобильного меню
5. `x` — для закрытия мобильного меню
6. `chevron-down` — для scroll indicator
7. `arrow-up` — для scroll to top
8. `send` — для кнопки отправки формы
9. `check-circle` — для успешной отправки
10. `alert-circle` — для ошибок

**Интеграция**:
```html
<script src="https://unpkg.com/lucide@latest"></script>
<script>
    lucide.createIcons();
</script>
```

### Логотип NEW BAND

**Требования**:
- Минималистичный, но премиальный дизайн
- Цвета: золотой (#D4AF37) на тёмном фоне
- Формат: SVG
- Размеры: 40x40px (header), 32x32px (footer)

**Концепция**:
- Стилизованная гармоника с золотыми акцентами
- Текст "NEW BAND" рядом с иконкой

### Изображения

**Необходимые изображения**:
1. Hero background image (опционально) — высококачественное фото гармоники
2. Product images — фотографии гармоник NEW BAND
3. Team photos (опционально) — фото мастеров

**Рекомендации**:
- Формат: WebP (для оптимизации)
- Размеры: 1920x1080px (hero), 800x600px (products)
- Стиль: профессиональные, на тёмном фоне с золотым освещением

---

## Профессиональные источники для иконок

### 1. Lucide Icons (Рекомендуется)

**URL**: https://lucide.dev/

**Преимущества**:
- Современный, минималистичный стиль
- Более 1000 иконок
- Легкая интеграция через CDN
- Поддержка SVG
- Бесплатный и open-source

**CDN**:
```html
<script src="https://unpkg.com/lucide@latest"></script>
```

**Использование**:
```html
<i data-lucide="hand-coins"></i>
<script>lucide.createIcons();</script>
```

---

### 2. Heroicons

**URL**: https://heroicons.com/

**Преимущества**:
- Создан Tailwind Labs
- Два стиля: outline и solid
- Оптимизирован для React
- Бесплатный MIT license

**CDN**:
```html
<script src="https://unpkg.com/heroicons@2.0.18/24/outline/index.js" type="module"></script>
```

---

### 3. Phosphor Icons

**URL**: https://phosphoricons.com/

**Преимущества**:
- Более 7000 иконок
- Шесть весов: thin, light, regular, medium, bold, fill
- Премиальный вид
- Бесплатный для коммерческого использования

**CDN**:
```html
<script src="https://unpkg.com/@phosphor-icons/web"></script>
```

**Использование**:
```html
<i class="ph ph-hand-coins"></i>
```

---

### 4. Feather Icons

**URL**: https://feathericons.com/

**Преимущества**:
- Очень легкий (менее 100KB)
- Минималистичный стиль
- Простая интеграция

**CDN**:
```html
<script src="https://unpkg.com/feather-icons"></script>
```

---

## Рекомендация

**Лучший выбор**: **Lucide Icons**

**Причины**:
1. Современный, профессиональный стиль
2. Отлично подходит для премиального бренда
3. Простая интеграция
4. Активное развитие и поддержка
5. Бесплатный и open-source

---

## План реализации

### Этап 1: Подготовка
1. Скачать и подключить Lucide Icons
2. Создать новый логотип NEW BAND (SVG)
3. Подготовить иконки для 3 блоков уникальности

### Этап 2: HTML
1. Обновить бренд на "NEW BAND"
2. Пересобрать Hero Section
3. Обновить Features Section (3 блока)
4. Добавить About Section
5. Удалить Assembly Section
6. Добавить мобильное меню
7. Обновить Footer

### Этап 3: CSS
1. Полная переработка с новой дизайн-системой
2. Реализовать фоновую анимацию
3. Добавить адаптивные стили
4. Оптимизировать производительность

### Этап 4: JavaScript
1. Обновить main.js с фоновой анимацией
2. Обновить scroll-animation.js (удалить Assembly)
3. Добавить анимацию для About Section
4. Обновить мобильное меню

### Этап 5: Тестирование
1. Тест на всех устройствах (mobile, tablet, desktop)
2. Проверка производительности
3. Тест анимаций
4. Проверка форм и функционала

---

## Заключение

Этот план предоставляет детальную и конкретную стратегию для редизайна лендинга NEW BAND. Все значения (цвета, размеры, spacing, breakpoints) указаны точно, что позволяет реализовать дизайн без дополнительных уточнений.

Ключевые изменения:
- Премиальная цветовая схема (тёмно-синий + золотой)
- 3 блока уникальности вместо 4
- Subtle фоновая анимация вместо SVG анимации гармоник
- Полная адаптивность
- Профессиональные иконки (Lucide)
- Новый логотип и брендинг
