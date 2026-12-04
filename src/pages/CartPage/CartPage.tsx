
import { Link } from "react-router-dom";
import { useState, type FormEvent } from "react";

import Button from "../../components/Button/Button";
import PageLayout from "../../components/PageLayout/PageLayout";
import paymentCardImage from "../../assets/payment-card.png";
import paymentSbpImage from "../../assets/payment-sbp.png";

import "./CartPage.css";

function CartPage() {
  const [quantity, setQuantity] = useState(1);

  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [entrance, setEntrance] = useState("");
  const [apartment, setApartment] = useState("");
  const [office, setOffice] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<"card" | "sbp">("card");
  const [bank, setBank] = useState("Альфа");

  const [isOrdered, setIsOrdered] = useState(false);

  const productPrice = 19900;
  const deliveryPrice = 0;
  const totalPrice = productPrice * quantity + deliveryPrice;

  const formatPrice = (price: number) => {
    return `${price.toLocaleString("ru-RU")} ₽`;
  };

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsOrdered(true);
  };

  return (
    <PageLayout
      variant="catalog"
      longTitle
      title="Корзина"
      subtitle="Проверьте заказ и укажите адрес доставки."
      cartCount={quantity}
      footerLinks={{ privacy: "/privacy", returns: "/returns" }}
    >
      <div className="cart-layout">

        {/* Левая колонка */}

        <div className="cart-left-column">

          {/* Карточка товара */}

          <section className="cart-product">

            <div className="cart-product-image">
              <div className="cart-ring">
                <div className="cart-ring-inner" />
              </div>
            </div>

            <div className="cart-product-information">

              <div className="cart-product-description">
                <h2>
                  Кольцо, Фирменный
                  <br />
                  градиент, Без гравировки
                </h2>

                <p>Размер 8</p>

                <div className="cart-quantity">

                  <button
                    type="button"
                    onClick={handleDecrease}
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    onClick={handleIncrease}
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>

                </div>
              </div>

              <div className="cart-product-price">
                {formatPrice(productPrice * quantity)}
              </div>

            </div>

          </section>

          {/* Форма заказа */}

          <form className="cart-form" onSubmit={handleSubmit}>

            {/* Доставка */}

            <section className="cart-form-section">

              <h3 className="cart-section-title">Доставка</h3>

              <div className="delivery-fields">

                <input
                  type="text"
                  placeholder="Город"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Улица"
                  value={street}
                  onChange={(event) => setStreet(event.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Подъезд"
                  value={entrance}
                  onChange={(event) => setEntrance(event.target.value)}
                />

                <input
                  type="text"
                  placeholder="Квартира/Дом"
                  value={apartment}
                  onChange={(event) => setApartment(event.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Офис"
                  value={office}
                  onChange={(event) => setOffice(event.target.value)}
                />

              </div>

            </section>

            {/* Контакты */}

            <section className="cart-form-section">

              <h3 className="cart-section-title">Контакты</h3>

              <div className="contact-fields">

                <input
                  type="text"
                  placeholder="ФИО"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder="Номер телефона"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="Электронная почта"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />

              </div>

            </section>

            {/* Способ оплаты */}

            <section className="cart-form-section payment-section">

              <div className="payment-methods">

                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "card" ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <img
                    src={paymentCardImage}
                    alt=""
                  />
                  <span>Добавить карту</span>
                </button>

                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "sbp" ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod("sbp")}
                >
                  <img
                    src={paymentSbpImage}
                    alt=""
                  />
                  <span>Через СБП</span>
                </button>

              </div>

              <div className="bank-selection">

                <label htmlFor="cart-bank">
                  Каким банком будете оплачивать?
                </label>

                <div className="bank-select-wrapper">

                  <select
                    id="cart-bank"
                    value={bank}
                    onChange={(event) => setBank(event.target.value)}
                  >
                    <option value="Альфа">Альфа</option>
                    <option value="Сбербанк">Сбербанк</option>
                    <option value="Т-Банк">Т-Банк</option>
                    <option value="ВТБ">ВТБ</option>
                    <option value="Газпромбанк">Газпромбанк</option>
                    <option value="Другой банк">Другой банк</option>
                  </select>

                  <span className="bank-select-arrow">▼</span>

                </div>

              </div>

            </section>

            <p className="cart-login-hint">
              Уже есть аккаунт?{" "}
              <Link to="/login">Войти</Link>
            </p>

            {isOrdered && (
              <p className="cart-success-message" role="status">
                Заказ подготовлен. Данные успешно заполнены.
              </p>
            )}

            {/* Кнопка для мобильной версии */}

            <Button
              type="submit"
              className="mobile-submit-button font-bold!"
            >
              Оплатить заказ
            </Button>

          </form>

        </div>

        {/* Правая колонка — итог заказа */}

        <aside className="cart-summary">

          <div className="summary-row">
            <span>Кольцо</span>
            <span>{formatPrice(productPrice * quantity)}</span>
          </div>

          <div className="summary-row">
            <span>Доставка</span>
            <span>Бесплатно</span>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Итого</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          <Button
            type="button"
            className="summary-submit-button font-bold!"
            onClick={() => {
              document
                .querySelector<HTMLFormElement>(".cart-form")
                ?.requestSubmit();
            }}
          >
            Оплатить заказ
          </Button>

        </aside>

      </div>
    </PageLayout>
  );
}

export default CartPage;
