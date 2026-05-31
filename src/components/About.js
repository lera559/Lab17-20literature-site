import React from 'react';
import './Article.css';

function About({ language }) {
    const content = {
        ru: { h1: 'Южный федеральный университет' },
        en: { h1: 'Southern Federal University' }
    };

    return (
        <div className="article">
            <h1>{content[language].h1}</h1>
        </div>
    );
}

export default About;