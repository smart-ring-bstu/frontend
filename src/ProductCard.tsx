import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./assets/logo.jpg";
import "./ProductCard.css";

const sizes = ["6", "7", "8", "9", "10", "11", "12"];

const colors = [
  { name: "Фирменный градиент", className: "ring-color-gradient" },
  { name: "Розовый", className: "ring-color-pink" },
  { name: "Мятный", className: "ring-color-mint" },
  { name: "Кремовый", className: "ring-color-cream" },
];

const engravingOptions = [
  { name: "Без гравировки", className: "engraving-option-plain" },
  { name: "Гравировка", className: "engraving-option-mark" },
  { name: "Индивидуальная", className: "engraving-option-custom" },
];

const features = [
  ["Датчики", "пульс, температура, движение"],
  ["Связь", "Bluetooth, NFC"],
  ["Работа без зарядки", "до 7 дней"],
  ["Водозащита", "до 50 м"],
  ["Комплект", "кольцо, подставка, кабель"],
];

function ProductVisual({
  selectedColor,
  onColorChange,
  selectedEngraving,
  onEngravingChange,
}: {
  selectedColor: string;
  onColorChange: (color: string) => void;
  selectedEngraving: string;
  onEngravingChange: (engraving: string) => void;
}) {
  return (
    <div className="product-visual" aria-label="Внешний вид смарт-кольца">
      <div className="visual-ring" aria-hidden="true">
        <svg viewBox="0 0 237 237" className="visual-ring-svg">
          <defs>
            <linearGradient id="ring-gradient" x1="20" y1="20" x2="217" y2="217" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7B1FD8" />
              <stop offset="1" stopColor="#0A78F0" />
            </linearGradient>
          </defs>
          <circle cx="118.5" cy="118.5" r="99" fill="none" stroke="url(#ring-gradient)" strokeWidth="39" />
          <circle cx="118.5" cy="118.5" r="79.5" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="3" />
        </svg>
      </div>

      <div className="visual-color-options" role="group" aria-label="Цвет кольца">
        {colors.map((color) => (
          <button
            type="button"
            key={color.name}
            className={`visual-color-option ${color.className}`}
            aria-label={color.name}
            aria-pressed={selectedColor === color.name}
            onClick={() => onColorChange(color.name)}
          />
        ))}
      </div>
      <p className="visual-option-caption">{selectedColor}</p>

      <div className="visual-engraving-options" role="group" aria-label="Вариант оформления">
        {engravingOptions.map((option) => (
          <button
            type="button"
            key={option.name}
            className={`visual-engraving-option ${option.className}`}
            aria-label={option.name}
            aria-pressed={selectedEngraving === option.name}
            onClick={() => onEngravingChange(option.name)}
          >
            {option.className === "engraving-option-mark" && <span className="engraving-mark">✦</span>}
            {option.className === "engraving-option-custom" && <span className="engraving-custom-mark">Aa</span>}
          </button>
        ))}
      </div>
      <p className="visual-engraving-caption">{selectedEngraving}</p>
    </div>
  );
}

function ProductCard() {
  const [size, setSize] = useState("8");
  const [color, setColor] = useState("Фирменный градиент");
  const [engraving, setEngraving] = useState("Без гравировки");
  const [cartCount, setCartCount] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    setCartCount((count) => count + 1);
    setAdded(true);
  };

  return (
    <div className="product-page">
      <header className="product-header">
        <div className="product-container">
          <nav className="product-navigation" aria-label="Основная навигация">
            <Link to="/" className="product-logo" aria-label="AURING — главная">
              <img src={logo} alt="" className="product-logo-image" />
              <span>AURING</span>
            </Link>

            <div className="product-navigation-links">
              <Link to="/catalog" className="product-nav-active">Каталог</Link>
              <Link to="/app">Приложение</Link>
              <Link to="/blog">Блог</Link>
              <Link to="/about">О компании</Link>
            </div>

            <div className="product-navigation-actions">
              <Link to="/login" className="product-login-button">Войти</Link>
              <Link to="/cart" className="product-cart-button">Корзина ({cartCount})</Link>
            </div>
          </nav>

          <div className="product-heading">
            <h1>Смарт-кольцо</h1>
            <p>Платежи, пульс и связь в тонком ободке</p>
          </div>
        </div>
      </header>

      <main className="product-main">
        <div className="product-container">
          <section className="product-layout" aria-label="Карточка товара">
            <ProductVisual
              selectedColor={color}
              onColorChange={(nextColor) => {
                setColor(nextColor);
                setAdded(false);
              }}
              selectedEngraving={engraving}
              onEngravingChange={(nextEngraving) => {
                setEngraving(nextEngraving);
                setAdded(false);
              }}
            />

            <div className="product-information">
              <p className="product-price">19 900 ₽</p>
              <p className="product-description">
                Кольцо с NFC, Bluetooth, датчиком пульса и беспроводной зарядкой.
                Подставка в комплекте.
              </p>

              <div className="product-option">
                <span className="product-option-label">Размер</span>
                <div className="product-size-list" role="group" aria-label="Выберите размер">
                  {sizes.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`product-size-button ${size === item ? "selected" : ""}`}
                      aria-pressed={size === item}
                      onClick={() => {
                        setSize(item);
                        setAdded(false);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <a
                  className="product-size-help"
                  href="https://auring.ru/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Как подобрать размер
                </a>
              </div>

              <button type="button" className="product-add-button" onClick={addToCart}>
                {added ? "Добавлено в корзину" : "Добавить в корзину"}
              </button>
              {added && (
                <p className="product-added-message" role="status">
                  Размер {size}, цвет «{color.toLowerCase()}», вариант «{engraving.toLowerCase()}» добавлен в корзину.
                </p>
              )}

              <dl className="product-specifications">
                {features.map(([label, value]) => (
                  <div className="product-specification" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </main>

      <footer className="product-footer">
        <div className="product-container product-footer-content">
          <p>© 2026 AURING</p>
          <div className="product-footer-links">
            <Link to="/privacy">Политика конфиденциальности</Link>
            <span>·</span>
            <Link to="/returns">Условия возврата</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ProductCard;
