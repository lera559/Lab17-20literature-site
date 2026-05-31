import React from 'react';
import './Footer.css';

function Footer({ language }) {
    const texts = {
        ru: { copyright: '© 2025 Персональный сайт преподавателя литературы' },
        en: { copyright: '© 2025 Personal website of literature teacher' }
    };

    return (
        <footer className="footer">
            <p>{texts[language].copyright}</p>
        </footer>
    );
}

export default Footer;