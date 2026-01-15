/**
 * Language Switcher Module
 * Handles language switching between RU and EN
 */

const translations = {
    ru: {
        // Navigation
        'nav.features': 'Преимущества',
        'nav.about': 'О компании',
        'nav.specs': 'Характеристики',
        'nav.contact': 'Контакты',
        'header.order': 'Заказать',

        // Hero
        'hero.title': 'Премиальные гармоники<br><span class="hero__title--accent">Ручной сборки</span>',
        'hero.subtitle': 'Откройте новое измерение звука с NEW BAND',
        'hero.description': 'Искусство, рожденное в гармонии инноваций и традиций. Мы создаем гармоники, которые раскрывают ваш потенциал.',
        'hero.cta': 'Заказать',
        'hero.explore': 'Узнать больше',

        // Features
        'features.title': 'Почему NEW BAND',
        'features.subtitle': 'Три причины выбрать наши гармоники',
        'features.handmade.title': 'Ручная сборка',
        'features.handmade.text': 'Каждая гармоника собирается вручную мастерами с 20+ летним опытом',
        'features.pickups.title': 'Встроенные звукосниматели',
        'features.pickups.text': 'Профессиональные pickups для записи без микрофона',
        'features.valves.title': 'Запатентованная система',
        'features.valves.text': 'Регулируемый воздушный поток для идеального звука',

        // About
        'about.title': 'О NEW BAND',
        'about.text1': 'Искусство, рожденное в гармонии инноваций и традиций.',
        'about.text2': 'Мы создаем гармоники, которые раскрывают ваш потенциал и делают каждый аккорд живым. Наша команда объединяет опыт и страсть, чтобы подарить вам лучший звук и незабываемые эмоции.',
        'about.text3': 'Выберите NEW BAND и откройте новое измерение музыки — ведь ваш талант заслуживает инструмента, который сможет его по-настоящему раскрыть.',
        'about.founder1.name': 'Станислав Панкратов',
        'about.founder1.role': 'Соучредитель',
        'about.founder2.name': 'Панкратов Станислав',
        'about.founder2.role': 'Соучредитель',

        // Specifications
        'specs.title': 'Характеристики',
        'specs.subtitle': 'Технические параметры инструмента',
        'specs.keys': 'Количество отверстий',
        'specs.range': 'Диапазон',
        'specs.length': 'Длина',
        'specs.width': 'Ширина',
        'specs.height': 'Высота',
        'specs.weight': 'Вес',
        'specs.quality': 'Качество',
        'specs.materials.title': 'Материалы',
        'specs.materials.body': 'Корпус',
        'specs.materials.comb': 'Гребешок',
        'specs.materials.plates': 'Пластины',
        'specs.materials.covers': 'Крышки',
        'specs.materials.pickups': 'Звукосниматели',

        // Contact
        'contact.title': 'Заказать NEW BAND',
        'contact.subtitle': 'Оставьте заявку, и мы свяжемся с вами',
        'contact.form.name': 'Имя *',
        'contact.form.namePlaceholder': 'Ваше имя',
        'contact.form.contact': 'Email или телефон *',
        'contact.form.contactPlaceholder': 'email@example.com или +7 999 123 45 67',
        'contact.form.message': 'Сообщение',
        'contact.form.messagePlaceholder': 'Ваше сообщение (опционально)',
        'contact.form.submit': 'Отправить заявку',

        // Footer
        'footer.tagline': 'Премиальные инструменты для профессионалов',
        'footer.nav': 'Навигация',
        'footer.contact': 'Контакты',
        'footer.copyright': '© 2026 NEW BAND. Все права защищены.'
    },
    
    en: {
        // Navigation
        'nav.features': 'Features',
        'nav.about': 'About Us',
        'nav.specs': 'Specifications',
        'nav.contact': 'Contact',
        'header.order': 'Order',

        // Hero
        'hero.title': 'Premium Harmonicas<br><span class="hero__title--accent">Handcrafted</span>',
        'hero.subtitle': 'Discover a new dimension of sound with NEW BAND',
        'hero.description': 'Art born in the harmony of innovation and tradition. We create harmonicas that unlock your potential.',
        'hero.cta': 'Order Now',
        'hero.explore': 'Learn More',

        // Features
        'features.title': 'Why NEW BAND',
        'features.subtitle': 'Three reasons to choose our harmonicas',
        'features.handmade.title': 'Handcrafted',
        'features.handmade.text': 'Each harmonica is assembled by hand by masters with 20+ years of experience',
        'features.pickups.title': 'Built-in Pickups',
        'features.pickups.text': 'Professional pickups for recording without a microphone',
        'features.valves.title': 'Patented System',
        'features.valves.text': 'Adjustable airflow for perfect sound',

        // About
        'about.title': 'About NEW BAND',
        'about.text1': 'Art born in the harmony of innovation and tradition.',
        'about.text2': 'We create harmonicas that unlock your potential and make every chord come alive. Our team combines experience and passion to give you the best sound and unforgettable emotions.',
        'about.text3': 'Choose NEW BAND and discover a new dimension of music — because your talent deserves an instrument that can truly reveal it.',
        'about.founder1.name': 'Pankratov Stanislav',
        'about.founder1.role': 'Co-founder',
        'about.founder2.name': 'Stanislav Pankratov',
        'about.founder2.role': 'Co-founder',

        // Specifications
        'specs.title': 'Specifications',
        'specs.subtitle': 'Technical specifications of the instrument',
        'specs.keys': 'Number of Holes',
        'specs.range': 'Range',
        'specs.length': 'Length',
        'specs.width': 'Width',
        'specs.height': 'Height',
        'specs.weight': 'Weight',
        'specs.quality': 'Quality',
        'specs.materials.title': 'Materials',
        'specs.materials.body': 'Body',
        'specs.materials.comb': 'Comb',
        'specs.materials.plates': 'Plates',
        'specs.materials.covers': 'Covers',
        'specs.materials.pickups': 'Pickups',

        // Contact
        'contact.title': 'Order NEW BAND',
        'contact.subtitle': 'Leave a request and we will contact you',
        'contact.form.name': 'Name *',
        'contact.form.namePlaceholder': 'Your name',
        'contact.form.contact': 'Email or Phone *',
        'contact.form.contactPlaceholder': 'email@example.com or +1 234 567 890',
        'contact.form.message': 'Message',
        'contact.form.messagePlaceholder': 'Your message (optional)',
        'contact.form.submit': 'Submit Request',

        // Footer
        'footer.tagline': 'Premium instruments for professionals',
        'footer.nav': 'Navigation',
        'footer.contact': 'Contact',
        'footer.copyright': '© 2026 NEW BAND. All rights reserved.'
    }
};

class LanguageSwitcher {
    constructor() {
        this.currentLang = this.getSavedLanguage() || 'ru';
        this.langSwitcher = document.getElementById('langSwitcher');
        this.currentLangSpan = document.getElementById('currentLang');
        
        this.init();
    }
    
    getSavedLanguage() {
        return localStorage.getItem('harmonic-language') || 'ru';
    }
    
    saveLanguage(lang) {
        localStorage.setItem('harmonic-language', lang);
    }
    
    init() {
        if (this.langSwitcher) {
            this.langSwitcher.addEventListener('click', () => this.toggleLanguage());
        }
        
        this.updateUI();
    }
    
    toggleLanguage() {
        this.currentLang = this.currentLang === 'ru' ? 'en' : 'ru';
        this.saveLanguage(this.currentLang);
        this.updateUI();
    }
    
    updateUI() {
        // Update language switcher button
        if (this.currentLangSpan) {
            this.currentLangSpan.textContent = this.currentLang.toUpperCase();
        }
        
        // Update all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = translations[this.currentLang][key];
            
            if (translation) {
                element.innerHTML = translation;
            }
        });
        
        // Update placeholders
        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderElements.forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = translations[this.currentLang][key];
            
            if (translation) {
                element.setAttribute('placeholder', translation);
            }
        });
        
        // Update document language attribute
        document.documentElement.lang = this.currentLang;
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
}

// Initialize language switcher when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.languageSwitcher = new LanguageSwitcher();
});
