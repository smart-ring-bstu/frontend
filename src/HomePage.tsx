
import { useState } from "react";
import { Link } from "react-router-dom";

import logo from "./assets/logo.jpg";

import "./HomePage.css";

const questions = [
  {
    question: "Как подобрать размер?",
    answer:
      "Обмотайте нитью основание пальца, отметьте место соединения и измерьте длину. Разделите её на 3,14, чтобы получить диаметр. Можно заказать набор пробных колец.",
  },
  {
    question: "Можно ли с ним плавать и мыть руки?",
    answer:
      "Кольцо рассчитано на повседневное использование. Перед контактом с водой ознакомьтесь с рекомендациями по эксплуатации и характеристиками влагозащиты конкретной модели.",
  },
  {
    question: "С какими телефонами оно работает?",
    answer:
      "Для подключения используется Bluetooth. Совместимость зависит от версии операционной системы и приложения AURING.",
  },
  {
    question: "Сколько идёт доставка и можно ли вернуть кольцо?",
    answer:
      "Срок доставки зависит от региона. Условия возврата и обмена указаны в соответствующем разделе сайта.",
  },
];

const sizes = [
  { size: "16", diameter: "16,0", circumference: "50,3" },
  { size: "17", diameter: "17,0", circumference: "53,4" },
  { size: "18", diameter: "18,0", circumference: "56,5" },
  { size: "19", diameter: "19,0", circumference: "59,7" },
  { size: "20", diameter: "20,0", circumference: "62,8" },
];

function HomePage() {
  const [openQuestion, setOpenQuestion] = useState(0);

  return (
    <div className="home-page">
      <section className="home-hero" id="top">
        <div className="home-container">
          <header className="home-header">
            <Link to="/" className="home-logo">
              <img src={logo} alt="AURING" />
              <span>AURING</span>
            </Link>

            <nav className="home-nav">
              <Link to="/catalog">Каталог</Link>
              <Link to="/app">Приложение</Link>
              <Link to="/blog">Блог</Link>
              <Link to="/about">О компании</Link>
            </nav>

            <div className="home-header-actions">
              <Link to="/login" className="home-login">
                Войти
              </Link>
              <Link to="/cart" className="home-cart">
                Корзина (1)
              </Link>
            </div>
          </header>

          <div className="hero-content">
            <div className="hero-text">
              <h1>
                Кольцо, в котором
                <br />
                есть всё, кроме
                <br />
                лишнего
              </h1>

              <p>
                Платите касанием, подключайте телефон, следите за пульсом
                и заряжайте без проводов. Обычное кольцо на каждый день,
                для него и для неё.
              </p>

              <div className="hero-buttons">
                <Link to="/catalog" className="home-primary-button">
                  Перейти к покупке
                </Link>
                <a href="#features" className="home-outline-button">
                  Что оно умеет
                </a>
              </div>
            </div>

            <div className="hero-product">
              <div className="hero-ring">
                <div className="hero-ring-inner" />
              </div>

              <div className="hero-colors">
                <span className="color-pink" />
                <span className="color-peach" />
                <span className="color-mint" />
                <span className="color-cream" />
              </div>

              <p>Фирменный градиент</p>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="home-section features-section" id="features">
          <div className="home-container">
            <div className="section-heading">
              <h2>
                Четыре функции в одном
                <br />
                кольце
              </h2>
              <p>
                Всё работает без кнопок и экранов: надели один раз и забыли.
              </p>
            </div>

            <div className="features-grid">
              <article className="feature-card">
                <span className="feature-icon">)))</span>
                <h3>NFC</h3>
                <p>Оплата, ключ от двери, пропуск и визитка в одном касании.</p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">ᛒ</span>
                <h3>Bluetooth</h3>
                <p>Стабильно связывается с телефоном и передаёт данные в приложение.</p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">⌁</span>
                <h3>Пульс</h3>
                <p>Круглосуточный датчик показывает нагрузку, отдых и сон.</p>
              </article>

              <article className="feature-card">
                <span className="feature-icon">ϟ</span>
                <h3>Беспроводная зарядка</h3>
                <p>Положите кольцо на подставку, и оно зарядится без кабеля.</p>
              </article>
            </div>

            <div className="design-section">
              <div className="section-heading">
                <h2>Для него и для неё</h2>
                <p>
                  Один минимализм, две индивидуальности. Гладкий ободок
                  без выступов подходит к любому ритму и любому стилю.
                </p>
              </div>

              <div className="design-grid">
                <article className="design-card design-mint">
                  <div className="design-card-info">
                    <h3>Спокойный шалфей</h3>
                    <p>Фото: мужская рука с кольцом, макро</p>
                  </div>
                </article>

                <article className="design-card design-rose">
                  <div className="design-card-info">
                    <h3>Розовое золото</h3>
                    <p>Фото: женская рука с кольцом, мягкий свет</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="pulse-section">
          <div className="home-container pulse-content">
            <div className="pulse-information">
              <h2>
                Пульс под
                <br />
                контролем
              </h2>

              <p>
                Кольцо измеряет пульс на пальце, где сигнал стабильнее,
                чем на запястье, и собирает картину дня и ночи.
              </p>

              <div className="pulse-stats">
                <div>
                  <strong>24/7</strong>
                  <span>измерение</span>
                </div>
                <div>
                  <strong>7 дней</strong>
                  <span>история в приложении</span>
                </div>
                <div>
                  <strong>5 мин</strong>
                  <span>до первых данных</span>
                </div>
              </div>

              <div className="pulse-chart">
                <svg viewBox="0 0 520 70" role="img" aria-label="График пульса">
                  <path
                    d="M0 36 H115 L132 36 L145 10 L164 60 L181 26 L198 36 H260 L276 36 L290 12 L309 58 L326 27 L343 36 H390 L405 36 L420 17 L438 55 L455 36 H520"
                    fill="none"
                    stroke="#df91a1"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="pulse-device">
              <div className="pulse-device-date">Сегодня, 14:20</div>
              <strong>68</strong>
              <span>ударов в минуту, покой</span>
              <div className="pulse-device-graph">
                <svg viewBox="0 0 220 48" role="img" aria-label="График пульса">
                  <path
                    d="M0 25 C18 25 18 8 36 8 S54 42 72 25 S90 8 108 25 S126 42 144 25 S162 8 180 25 S198 42 220 25"
                    fill="none"
                    stroke="#99c1b9"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="charging-section">
          <div className="home-container charging-content">
            <div className="charging-illustration">
              <div className="charging-base">
                <div className="charging-base-line" />
              </div>
              <div className="charging-ring">
                <div />
              </div>
            </div>

            <div className="charging-information">
              <h2>
                Зарядка без
                <br />
                проводов
              </h2>

              <p>
                Поставьте кольцо на подставку на ночь или пока принимаете
                душ. Индикатор подскажет, когда оно готово.
              </p>

              <div className="charging-stats">
                <div>
                  <strong>до 7 дней</strong>
                  <span>работы без подзарядки</span>
                </div>
                <div>
                  <strong>~1 час</strong>
                  <span>полная зарядка</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sizes-section">
          <div className="home-container">
            <div className="section-heading">
              <h2>Подберите размер</h2>
              <p>
                Измерьте палец нитью или закажите набор пробных колец.
                Размеры указаны по внутреннему диаметру.
              </p>
            </div>

            <div className="sizes-table-wrapper">
              <table className="sizes-table">
                <thead>
                  <tr>
                    <th>Размер</th>
                    <th>Диаметр, мм</th>
                    <th>Окружность, мм</th>
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((item) => (
                    <tr key={item.size}>
                      <td>{item.size}</td>
                      <td>{item.diameter}</td>
                      <td>{item.circumference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="home-container">
            <h2>Частые вопросы</h2>

            <div className="faq-list">
              {questions.map((item, index) => (
                <article className="faq-item" key={item.question}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={openQuestion === index}
                    onClick={() =>
                      setOpenQuestion(openQuestion === index ? -1 : index)
                    }
                  >
                    <span>{item.question}</span>
                    <span className="faq-toggle">
                      {openQuestion === index ? "−" : "+"}
                    </span>
                  </button>

                  {openQuestion === index && (
                    <p className="faq-answer">{item.answer}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-container home-footer-content">
          <p>© 2026 AURING</p>

          <div>
            <Link to="/privacy">Политика конфиденциальности</Link>
            <span> · </span>
            <Link to="/returns">Условия возврата</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
