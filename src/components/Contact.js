import React from 'react';
import './Article.css';

function Contact({ language }) {
    const content = {
        ru: { p: '+7 908 517 50 43' },
        en: { p: '+7 908 517 50 43' }
    };

    return (
        <div className="article">
            <p>{content[language].p}</p>
        </div>
    );
}

export default Contact;