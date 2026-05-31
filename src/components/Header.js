import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ language, setLanguage }) {
    const texts = {
        ru: { news: 'Новости', about: 'Об авторе', contact: 'Обратная связь', products: 'Продукты и услуги' },
        en: { news: 'News', about: 'About', contact: 'Contact', products: 'Products & Services' }
    };

    return (
        <header className="header">
            <div className="logo">АПВ</div>
            <nav>
                <Link to="/news">{texts[language].news}</Link>
                <Link to="/about">{texts[language].about}</Link>
                <Link to="/contact">{texts[language].contact}</Link>
                <Link to="/products">{texts[language].products}</Link>
            </nav>
            <div className="lang-switch">
                <button onClick={() => setLanguage('ru')} className={language === 'ru' ? 'active' : ''}>RU</button>
                <button onClick={() => setLanguage('en')} className={language === 'en' ? 'active' : ''}>EN</button>
            </div>
        </header>
    );
}

export default Header;