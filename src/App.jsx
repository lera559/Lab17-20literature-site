/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

function App() {
    const [language, setLanguage] = useState(localStorage.getItem("language") || "ru");

    useEffect(() => {
        localStorage.setItem("language", language);
        document.documentElement.lang = language;
    }, [language]);

    const t = (ru, en) => {
        return language === "ru" ? ru : en;
    };

    function handleSubmit(event) {
        event.preventDefault();

        if (language === "en") {
            alert("✅ Thank you! Anna Pavlovna will contact you within 24 hours.");
        } else {
            alert("✅ Спасибо! Анна Павловна свяжется с вами в течение 24 часов.");
        }

        event.target.reset();
    }

    // Компонент Главная страница (весь ваш текст)
    function HomePage() {
        return (
            <>
                <h2>{t("Литература - это способ понимать человека", "Literature is a way to understand people")}</h2>
                <p>
                    {t(
                        "Персональный сайт преподавателя литературы Анны Павловны Воронцовой.",
                        "Personal website of literature teacher Anna Pavlovna Vorontsova."
                    )}
                </p>
                <p>
                    {t(
                        "На сайте можно найти информацию о преподавателе, учебные материалы, новости и способы связи.",
                        "The website contains information about the teacher, educational materials, news and contacts."
                    )}
                </p>
                <a href="/materials.pdf" download className="download-link">
                    {t("Скачать материалы", "Download materials")}
                </a>
                <div className="book-image">
                    <img src="/image/book.png" alt="Открытая книга" />
                </div>
            </>
        );
    }

    // Компонент Новости (весь ваш текст)
    function NewsPage() {
        return (
            <>
                <h2>{t("Новости и объявления", "News and Announcements")}</h2>
                <div className="card">
                    <h3>{t("Подготовка к итоговому сочинению", "Preparation for the Final Essay")}</h3>
                    <p>
                        {t(
                            "Опубликован список тем для подготовки к итоговому сочинению и рекомендации по подбору литературных аргументов.",
                            "A list of topics for preparing for the final essay and recommendations for selecting literary arguments has been published."
                        )}
                    </p>
                </div>
                <div className="card">
                    <h3>{t("Дополнительные консультации", "Additional Consultations")}</h3>
                    <p>
                        {t(
                            "Открыта запись на индивидуальные консультации по подготовке к ОГЭ и ЕГЭ по литературе.",
                            "Registration is open for individual consultations on preparation for OGE and EGE in literature."
                        )}
                    </p>
                </div>
                <div className="card">
                    <h3>{t("Литературная олимпиада", "Literature Olympiad")}</h3>
                    <p>
                        {t(
                            "Приглашаем учащихся принять участие в школьной литературной олимпиаде.",
                            "Students are invited to take part in the school literature olympiad."
                        )}
                    </p>
                </div>
            </>
        );
    }

    // Компонент Об авторе (весь ваш текст)
    function AboutPage() {
        return (
            <>
                <h2>{t("Анна Павловна Воронцова", "Anna Pavlovna Vorontsova")}</h2>
                <p>{t("Преподаватель литературы с большим опытом работы в сфере образования.", "A literature teacher with extensive experience in education.")}</p>
                <p>
                    {t(
                        "Основная цель преподавания заключается в развитии интереса к чтению, анализу художественных произведений и формировании грамотной письменной речи учащихся.",
                        "The main goal of teaching is to develop interest in reading, literary analysis and writing skills."
                    )}
                </p>
                <p>{t("В своей работе использует современные образовательные технологии и индивидуальный подход к каждому ученику.", "Uses modern educational technologies and an individual approach to every student.")}</p>
                <p>{t("Основные направления деятельности:", "Main areas of activity:")}</p>
                <ul>
                    <li>{t("Преподавание литературы", "Teaching literature")}</li>
                    <li>{t("Подготовка к ОГЭ", "OGE preparation")}</li>
                    <li>{t("Подготовка к ЕГЭ", "EGE preparation")}</li>
                    <li>{t("Консультации по написанию сочинений", "Essay writing consultations")}</li>
                </ul>
            </>
        );
    }

    // Компонент Обратная связь (весь ваш текст)
    function ContactsPage() {
        return (
            <>
                <h2>{t("Связаться с преподавателем", "Contact the teacher")}</h2>
                <p><strong>{t("Телефон:", "Phone:")}</strong> +7 908 517 50 43</p>
                <p><strong>Email:</strong> literature-teacher@mail.ru</p>
                <form className="form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder={t("Ваше имя", "Your name")}
                        required
                    />
                    <input
                        type="email"
                        placeholder={t("example@mail.ru", "example@mail.com")}
                        required
                    />
                    <textarea
                        placeholder={t("Ваш вопрос", "Your question")}
                        required
                    ></textarea>
                    <button type="submit">{t("Отправить", "Send")}</button>
                </form>
            </>
        );
    }

    // Компонент Продукты и услуги (весь ваш текст)
    function ServicesPage() {
        return (
            <>
                <h2>{t("Продукты и услуги", "Products and Services")}</h2>
                <table>
                    <tbody>
                    <tr>
                        <th>{t("Услуга", "Service")}</th>
                        <th>{t("Описание", "Description")}</th>
                        <th>{t("Стоимость", "Price")}</th>
                    </tr>
                    <tr>
                        <td>{t("Индивидуальная консультация", "Individual Consultation")}</td>
                        <td>{t("Разбор темы, произведения или школьного задания", "Analysis of a topic, literary work or school assignment")}</td>
                        <td>{t("1000 руб./час", "1000 RUB/hour")}</td>
                    </tr>
                    <tr>
                        <td>{t("Подготовка к ОГЭ", "OGE Preparation")}</td>
                        <td>{t("Работа с тестовой частью и сочинением", "Work with tests and essay writing")}</td>
                        <td>{t("1200 руб./час", "1200 RUB/hour")}</td>
                    </tr>
                    <tr>
                        <td>{t("Подготовка к ЕГЭ", "EGE Preparation")}</td>
                        <td>{t("Сочинение, анализ текста и литературные аргументы", "Essay writing, text analysis and literary arguments")}</td>
                        <td>{t("1500 руб./час", "1500 RUB/hour")}</td>
                    </tr>
                    </tbody>
                </table>
            </>
        );
    }

    return (
        <div className="page">

            <header className="header">
                <div className="logo">
                    <img src="/image/logo.png" alt="Логотип" />
                </div>

                <h1>{t("Анна Павловна Воронцова", "Anna Pavlovna Vorontsova")}</h1>

                <p>
                    {t(
                        "персональный сайт преподавателя литературы",
                        "personal website of a literature teacher"
                    )}
                </p>

                <div className="language-switch">
                    <button type="button" onClick={() => setLanguage("ru")}>RU</button>
                    <button type="button" onClick={() => setLanguage("en")}>EN</button>
                </div>
            </header>

            <main className="main">

                <section className="section">

                    <nav className="menu">
                        <Link to="/">{t("Главная", "Home")}</Link>
                        <Link to="/news">{t("Новости", "News")}</Link>
                        <Link to="/about">{t("Об авторе", "About")}</Link>
                        <Link to="/contacts">{t("Обратная связь", "Contacts")}</Link>
                        <Link to="/services">{t("Продукты и услуги", "Services")}</Link>
                    </nav>

                    <div className="banner">
                        <h3>{t("Учебные материалы", "Study materials")}</h3>

                        <div className="materials-item">
                            <img src="/image/pdficon.png" alt="PDF" />
                            <span>{t("Скачать PDF", "Download PDF")}</span>
                        </div>

                        <div className="materials-item">
                            <img src="/image/free-icon-book-3330314.png" alt="Методички" />
                            <span>{t("Методички", "Guidelines")}</span>
                        </div>

                        <div className="materials-item">
                            <img src="/image/testicon.png" alt="Тесты" />
                            <span>{t("Тесты ЕГЭ", "EGE Tests")}</span>
                        </div>
                    </div>

                </section>

                <article className="article">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/news" element={<NewsPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contacts" element={<ContactsPage />} />
                        <Route path="/services" element={<ServicesPage />} />
                    </Routes>
                </article>

                <aside className="aside">

                    <h3>{t("Облако тегов", "Tag cloud")}</h3>

                    <div className="tags">
                        <span>{t("литература", "literature")}</span>
                        <span>{t("ЕГЭ", "EGE")}</span>
                        <span>{t("ОГЭ", "OGE")}</span>
                        <span>{t("сочинение", "essay")}</span>
                        <span>{t("классика", "classics")}</span>
                        <span>{t("чтение", "reading")}</span>
                    </div>

                    <div className="quote">
                        <p>{t("«Книга - это маленькая дверь в большой мир»", "A book is a small door to a big world")}</p>
                    </div>

                    <div className="quote">
                        <h4>{t("Литературная цитата", "Literary quote")}</h4>

                        <p>{t("«Книга - это маленькая дверь в большой мир»", "A book is a small door to a big world")}</p>

                        <small>{t("Л. де Берньер", "L. de Bernières")}</small>
                    </div>

                </aside>

            </main>

            <footer className="footer">
                <p>
                    {t(
                        "© 2026 Персональный сайт преподавателя литературы Анны Павловны Воронцовой",
                        "© 2026 Personal website of literature teacher Anna Pavlovna Vorontsova"
                    )}
                </p>
            </footer>

        </div>
    );
}

export default App;