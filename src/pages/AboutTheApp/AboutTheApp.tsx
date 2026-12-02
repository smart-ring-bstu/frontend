
import { Link } from "react-router-dom";

import logo from "../../assets/logo.jpg";

import "./AboutTheApp.css";

function AboutTheApp() {
  return (
    <div className="app-page">
      <header className="app-header">
        <div className="app-container">
          <nav className="app-navigation">
            <Link to="/" className="app-logo">
              <img src={logo} alt="AURING" className="app-logo-image" />
              <span>AURING</span>
            </Link>

            <div className="app-navigation-links">
              <Link to="/catalog">Каталог</Link>
              <Link to="/app" className="app-active-link">
                Приложение
              </Link>
              <Link to="/blog">Блог</Link>
              <Link to="/about">О компании</Link>
            </div>

            <div className="app-navigation-actions">
              <Link to="/login" className="app-login-button">
                Войти
              </Link>
              <Link to="/cart" className="app-cart-button">
                Корзина (1)
              </Link>
            </div>
          </nav>

          <div className="app-header-title">
            <h1>Приложение</h1>
            <p>Пульс, заряд и настройки кольца в телефоне.</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="app-container">
          <section className="app-content">
            <div className="app-information">
              <h2>AURING</h2>

              <p className="app-description">
                Приложение для кольца: пульс, заряд и история измерений.
              </p>

              <div className="app-store-buttons">
                <a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noreferrer"
                  className="app-store-button app-store-primary"
                >
                  App Store
                </a>

                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noreferrer"
                  className="app-store-button app-store-secondary"
                >
                  Google Play
                </a>
              </div>

              <div className="app-instructions">
                <div className="app-instruction">
                  <div className="app-instruction-icon" />
                  <div className="app-instruction-text">
                    <h3>Скачайте приложение</h3>
                    <p>
                      Найдите AURING в App Store или Google Play.
                    </p>
                  </div>
                </div>

                <div className="app-instruction">
                  <div className="app-instruction-icon" />
                  <div className="app-instruction-text">
                    <h3>Войдите в аккаунт</h3>
                    <p>
                      Используйте почту и пароль с сайта.
                    </p>
                  </div>
                </div>

                <div className="app-instruction">
                  <div className="app-instruction-icon" />
                  <div className="app-instruction-text">
                    <h3>Добавьте кольцо</h3>
                    <p>
                      Включите Bluetooth, поставьте кольцо на подставку
                      и нажмите «Добавить кольцо».
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="app-preview">
              <div className="app-preview-screen">
                <span className="app-preview-name">BrandRing</span>

                <div className="app-preview-ring">
                  <div className="app-preview-ring-inner" />
                </div>

                <span className="app-preview-value">68</span>
                <span className="app-preview-status">
                  уд/мин · кольцо подключено
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <div className="app-container app-footer-content">
          <p>© 2026 AURING</p>

          <div className="app-footer-links">
            <Link to="/privacy">Политика конфиденциальности</Link>
            <span>·</span>
            <Link to="/returns">Условия возврата</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AboutTheApp;
