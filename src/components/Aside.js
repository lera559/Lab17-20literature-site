import React from 'react';
import './Aside.css';

function Aside() {
    return (
        <div className="aside">
            <div className="tag-cloud">
                <h4>Облако тегов</h4>
                <span>литература</span> <span>ЕГЭ</span> <span>ОГЭ</span> <span>сочинение</span>
            </div>
            <div className="banner">Баннер</div>
        </div>
    );
}

export default Aside;