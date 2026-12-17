import { useState, type FormEvent } from "react";
import { getErrorMessage, getFieldErrors } from "./api/errors";
import { sendFeedback } from "./api/feedback";
import Button from "./components/Button/Button";
import PageLayout from "./components/PageLayout/PageLayout";
import "./AboutTheCompany.css";

function AboutTheCompany() {
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? '').trim();

    setIsSent(false);
    setError(null);
    setFieldErrors({});
    setIsSending(true);
    try {
      await sendFeedback({ name: value('name'), email: value('email'), message: value('message') });
      form.reset();
      setIsSent(true);
    } catch (cause) {
      const errors = getFieldErrors(cause);
      setFieldErrors(errors);
      if (!Object.keys(errors).length) setError(getErrorMessage(cause));
    } finally {
      setIsSending(false);
    }
  };

  function fieldProps(name: string) {
    return {
      name,
      readOnly: isSending,
      'aria-invalid': fieldErrors[name] ? true : undefined,
      'aria-describedby': fieldErrors[name] ? `contact-${name}-error` : undefined,
      onChange: () => setFieldErrors((previous) => ({ ...previous, [name]: '' })),
    };
  }

  return (
    <PageLayout
      variant="catalog"
      longTitle
      title="О компании"
      subtitle="Кто мы, как с нами связаться и где нас найти."
    >
      <section className="about-intro">
        <div className="intro-heading">
          <h2>
            Мы делаем кольцо,
            <br />
            которым
            <br />
            пользуются
            <br />
            каждый день
          </h2>
        </div>

        <div className="intro-description">
          <p>
            AURING — команда дизайнеров и инженеров.
            Мы собрали оплату, связь, пульс и зарядку
            в тонкое кольцо, которое не нужно снимать.
          </p>
        </div>
      </section>

      <section className="about-contacts">

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="contact-name">Имя</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Как к вам обращаться"
              autoComplete="name"
              {...fieldProps('name')}
              required
            />
            {fieldErrors.name && <p id="contact-name-error" className="contact-error" role="alert">{fieldErrors.name}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">
              Электронная почта
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="name@mail.ru"
              autoComplete="email"
              {...fieldProps('email')}
              required
            />
            {fieldErrors.email && <p id="contact-email-error" className="contact-error" role="alert">{fieldErrors.email}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Сообщение</label>
            <textarea
              id="contact-message"
              placeholder="Чем мы можем помочь?"
              {...fieldProps('message')}
              required
            />
            {fieldErrors.message && <p id="contact-message-error" className="contact-error" role="alert">{fieldErrors.message}</p>}
          </div>

          <Button type="submit" fullWidth={false} className="font-bold!" isLoading={isSending} loadingText="Отправляем…">
            Отправить сообщение
          </Button>

          {isSent && (
            <p className="success-message" role="status">
              Спасибо! Ваше сообщение отправлено.
            </p>
          )}
          {error && <p className="contact-error" role="alert">{error}</p>}
        </form>

        <div className="contact-information">
          <div className="contact-item">
            <h3>Поддержка</h3>
            <a href="mailto:supportauring@mail.ru">
              supportauring@mail.ru
            </a>
            <p>Ежедневно с 9:00 до 21:00</p>
          </div>

          <div className="contact-item">
            <h3>Сотрудничество</h3>
            <a href="mailto:auring@mail.ru">
              auring@mail.ru
            </a>
          </div>

          <div className="contact-item">
            <h3>Офис</h3>
            <p>Москва, ул. Пушкина, 1</p>
          </div>
        </div>
      </section>

      <section className="office-map">
        <div className="map-grid">
          <div className="map-green-area" />

          <div className="map-card">
            <h3>AURING, офис</h3>
            <p>Москва, ул. Пушкина, 1</p>
            <a
              href="https://yandex.ru/maps/?text=Москва%2C%20ул.%20Пушкина%2C%201"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full bg-linear-to-r from-(--color-can-can) to-(--color-peach) px-[15px] py-[9px] text-xs font-bold text-white! transition-transform hover:-translate-y-0.5"
            >
              Открыть в Яндекс Картах
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default AboutTheCompany;
