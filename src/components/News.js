import React from 'react';
import './Article.css';

function News({ language }) {
    const content = {
        ru: { h1: 'Отличная новость.', p: 'Уже тепло!' },
        en: { h1: 'Great news.', p: 'It is already warm!' }
    };

    return (
        <div className="article">
            <h1>{content[language].h1}</h1>
            <p>{content[language].p}</p>
        </div>
    );
}

export default News;