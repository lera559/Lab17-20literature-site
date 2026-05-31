import React from 'react';
import { Link } from 'react-router-dom';
import './Section.css';

function Section({ language }) {
    const texts = {
        ru: { news: 'Новости', about: 'Об авторе', contact: 'Обратная связь', products: 'Продукты и услуги' },
        en: { news: 'News', about: 'About', contact: 'Contact', products: 'Products & Services' }
    };

    return (
        <aside className="section">
            <nav>
                <Link to="/news">{texts[language].news}</Link>
                <Link to="/about">{texts[language].about}</Link>
                <Link to="/contact">{texts[language].contact}</Link>
                <Link to="/products">{texts[language].products}</Link>
            </nav>
            <div className="banner">Баннер</div>
        </aside>
    );
}

export default Section;