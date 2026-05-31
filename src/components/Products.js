import React from 'react';
import './Article.css';

function Products() {
    return (
        <div className="article">
            <table border="1">
                <tr><th>Услуга</th><th>Описание</th><th>Стоимость</th></tr>
                <tr><td>Индивидуальная консультация</td><td>Разбор темы</td><td>1000 руб./час</td></tr>
                <tr><td>Подготовка к ОГЭ</td><td>Работа с тестами</td><td>1200 руб./час</td></tr>
                <tr><td>Подготовка к ЕГЭ</td><td>Сочинение и анализ</td><td>1500 руб./час</td></tr>
            </table>
        </div>
    );
}

export default Products;