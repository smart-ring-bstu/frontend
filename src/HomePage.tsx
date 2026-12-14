
import { useState } from "react";
import { Link } from "react-router-dom";

import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import "./HomePage.css";

const section = "py-12 lg:py-16";
const heading = "font-(family-name:--font-heading) text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.2] font-medium";
const cardTitle = "font-(family-name:--font-heading) text-[17px] leading-snug font-medium";
const description = "max-w-140 text-[15px] leading-relaxed text-(--text-muted) sm:text-base";
const card = "min-w-0 rounded-(--radius-card) bg-(--bg-card) p-5 sm:p-6";
const splitGrid = "grid items-center gap-8 md:grid-cols-2 lg:gap-16";
const stats = "flex flex-wrap gap-x-6 gap-y-4";
const statValue = "block font-(family-name:--font-heading) text-lg font-medium lg:text-xl";
const statLabel = "block text-sm text-(--text-muted)";
const heroLink = "inline-flex min-h-12.5 items-center justify-center rounded-(--radius-pill) px-4 text-[15px] font-semibold text-(--text-main)! transition-[background-color,filter] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--text-main) sm:px-8";

const features = [
  { icon: ")))", title: "NFC", description: "Оплата, ключ от двери, пропуск и визитка в одном касании." },
  { icon: "ᛒ", title: "Bluetooth", description: "Стабильно связывается с телефоном и передаёт данные в приложение." },
  { icon: "⌁", title: "Пульс", description: "Круглосуточный датчик показывает нагрузку, отдых и сон." },
  { icon: "ϟ", title: "Беспроводная зарядка", description: "Положите кольцо на подставку, и оно зарядится без кабеля." },
];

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
    <div className="flex min-h-screen flex-col bg-(--bg-page) pb-14">
      <header className="bg-(--bg-hero)" id="top">
        <Header variant="catalog" brandTo="/" />
      </header>

      <main className="grow">
        <section className="bg-(--bg-hero)" aria-labelledby="home-title">
          <div className="container grid items-center gap-6 pt-8 pb-12 sm:gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14 lg:pb-16">
            <div className="flex min-w-0 flex-col items-start gap-5">
              <h1 id="home-title" className="font-(family-name:--font-heading) text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.15] font-medium text-balance">
                Кольцо, в котором есть всё, кроме лишнего
              </h1>

              <p className="max-w-120 text-[15px] leading-relaxed sm:text-[17px]">
                Платите касанием, подключайте телефон, следите за пульсом
                и заряжайте без проводов. Обычное кольцо на каждый день,
                для него и для неё.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link to="/catalog" className={`${heroLink} bg-(image:--gradient-accent) hover:brightness-95`}>
                  Перейти к покупке
                </Link>
                <a href="#features" className={`${heroLink} border border-(--text-main) hover:bg-(--color-mint-light)`}>
                  Что оно умеет
                </a>
              </div>
            </div>

            <figure className="flex min-w-0 flex-col items-center gap-3 rounded-(--radius-card) bg-(--bg-product-preview) px-5 py-7 text-(--text-on-preview) sm:py-9">
              <div className="home-ring home-ring-brand mb-3 w-[62%] max-w-58" aria-hidden="true" />
              <div className="flex gap-3" aria-hidden="true">
                <span className="size-6 rounded-full bg-(image:--ring-brand) ring-1 ring-(--bg-card)" />
                <span className="size-6 rounded-full bg-(image:--ring-rose)" />
                <span className="size-6 rounded-full bg-(image:--ring-mint)" />
                <span className="size-6 rounded-full bg-(image:--ring-sand)" />
              </div>
              <figcaption className="text-sm">Фирменный градиент</figcaption>
            </figure>
          </div>
        </section>

        <section className={section} id="features">
          <div className="container flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className={heading}>Четыре функции в одном кольце</h2>
              <p className={description}>
                Всё работает без кнопок и экранов: надели один раз и забыли.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon, title, description }) => (
                <article className={`${card} flex flex-col items-start gap-3`} key={title}>
                  <span className="grid size-11 place-items-center rounded-full bg-(--color-mint-light) text-[23px] leading-none font-bold" aria-hidden="true">{icon}</span>
                  <h3 className={`${cardTitle} wrap-anywhere`}>{title}</h3>
                  <p className="text-sm leading-relaxed text-(--text-muted)">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-12 lg:pb-16">
          <div className="container flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className={heading}>Для него и для неё</h2>
              <p className={description}>
                Один минимализм, две индивидуальности. Гладкий ободок
                без выступов подходит к любому ритму и любому стилю.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <article className={`${card} flex flex-col gap-4`}>
                <div className="grid min-h-36 place-items-center rounded-[20px] bg-(--bg-product-preview) sm:min-h-44" aria-hidden="true">
                  <div className="home-ring home-ring-mint w-22 sm:w-27" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className={cardTitle}>Спокойный шалфей</h3>
                  <p className="text-sm text-(--text-muted)">Фото: мужская рука с кольцом, макро</p>
                </div>
              </article>

              <article className={`${card} flex flex-col gap-4`}>
                <div className="grid min-h-36 place-items-center rounded-[20px] bg-(--bg-product-preview) sm:min-h-44" aria-hidden="true">
                  <div className="home-ring home-ring-rose w-22 sm:w-27" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className={cardTitle}>Розовое золото</h3>
                  <p className="text-sm text-(--text-muted)">Фото: женская рука с кольцом, мягкий свет</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={`${section} bg-(--bg-card)`}>
          <div className={`container ${splitGrid}`}>
            <div className="flex min-w-0 flex-col gap-5">
              <h2 className={heading}>Пульс под контролем</h2>

              <p className={description}>
                Кольцо измеряет пульс на пальце, где сигнал стабильнее,
                чем на запястье, и собирает картину дня и ночи.
              </p>

              <div className={stats}>
                <div>
                  <strong className={statValue}>24/7</strong>
                  <span className={statLabel}>измерение</span>
                </div>
                <div>
                  <strong className={statValue}>7 дней</strong>
                  <span className={statLabel}>история в приложении</span>
                </div>
                <div>
                  <strong className={statValue}>5 мин</strong>
                  <span className={statLabel}>до первых данных</span>
                </div>
              </div>

              <div>
                <svg className="w-full" viewBox="0 0 520 70" role="img" aria-label="График пульса">
                  <path
                    d="M0 36 H115 L132 36 L145 10 L164 60 L181 26 L198 36 H260 L276 36 L290 12 L309 58 L326 27 L343 36 H390 L405 36 L420 17 L438 55 L455 36 H520"
                    fill="none"
                    stroke="var(--color-can-can)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex w-full max-w-80 flex-col gap-2 justify-self-center rounded-(--radius-card) bg-(--bg-product-preview) p-6 text-(--text-on-preview) sm:p-8">
              <div className="text-sm">Сегодня, 14:20</div>
              <strong className="font-(family-name:--font-heading) text-5xl font-medium text-(--bg-card)">68</strong>
              <span className="text-sm">ударов в минуту, покой</span>
              <div className="mt-4 rounded-(--radius-field) bg-(--color-mint-light) px-4 py-3">
                <svg className="w-full" viewBox="0 0 220 48" role="img" aria-label="График пульса">
                  <path
                    d="M0 25 C18 25 18 8 36 8 S54 42 72 25 S90 8 108 25 S126 42 144 25 S162 8 180 25 S198 42 220 25"
                    fill="none"
                    stroke="var(--text-main)"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className={section}>
          <div className={`container ${splitGrid}`}>
            <div className="relative grid min-h-48 place-items-center rounded-(--radius-card) bg-(--bg-card) sm:min-h-64" aria-hidden="true">
              <div className="home-charging-base absolute bottom-[23%] h-[24%] w-[68%] max-w-72 rounded-[50%] bg-(--text-main)" />
              <div className="home-charging-ring absolute bottom-[37%] aspect-square w-[32%] max-w-28 rounded-full" />
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <h2 className={heading}>Зарядка без проводов</h2>

              <p className={description}>
                Поставьте кольцо на подставку на ночь или пока принимаете
                душ. Индикатор подскажет, когда оно готово.
              </p>

              <div className={stats}>
                <div>
                  <strong className={statValue}>до 7 дней</strong>
                  <span className={statLabel}>работы без подзарядки</span>
                </div>
                <div>
                  <strong className={statValue}>~1 час</strong>
                  <span className={statLabel}>полная зарядка</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-(--border-input) pt-12 lg:pt-16">
          <div className="container flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className={heading}>Подберите размер</h2>
              <p className={description}>
                Измерьте палец нитью или закажите набор пробных колец.
                Размеры указаны по внутреннему диаметру.
              </p>
            </div>

            <div className="rounded-(--radius-card) bg-(--bg-card) px-3 py-2 sm:px-6">
              <table className="w-full table-fixed text-left text-sm [&_td]:px-2 [&_td]:py-3 [&_th]:px-2 [&_th]:py-3">
                <colgroup>
                  <col className="w-[23%] sm:w-1/3" />
                  <col className="w-[34%] sm:w-1/3" />
                  <col />
                </colgroup>
                <thead>
                  <tr className="text-xs text-(--text-muted) sm:text-sm">
                    <th scope="col">Размер</th>
                    <th scope="col">Диаметр, мм</th>
                    <th scope="col" className="wrap-anywhere">Окружность, мм</th>
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((item) => (
                    <tr key={item.size} className="border-t border-(--border-input)">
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

        <section className="pt-12 lg:pt-16">
          <div className="container flex flex-col gap-8">
            <h2 className={heading}>Частые вопросы</h2>

            <div className="flex flex-col gap-3">
              {questions.map((item, index) => (
                <article className="rounded-(--radius-field) bg-(--bg-card)" key={item.question}>
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-(--radius-field) p-4 text-left text-[15px]! font-bold! hover:bg-(--color-mint-light) focus-visible:outline-2 focus-visible:outline-(--link) sm:px-6"
                    aria-expanded={openQuestion === index}
                    aria-controls={`home-faq-answer-${index}`}
                    onClick={() =>
                      setOpenQuestion(openQuestion === index ? -1 : index)
                    }
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0 text-xl leading-none text-(--link)" aria-hidden="true">
                      {openQuestion === index ? "−" : "+"}
                    </span>
                  </button>

                  <p
                    id={`home-faq-answer-${index}`}
                    hidden={openQuestion !== index}
                    className="max-w-200 px-4 pb-4 text-sm leading-relaxed text-(--text-muted) sm:px-6"
                  >
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="catalog" links={{ privacy: "/privacy", returns: "/returns" }} />
    </div>
  );
}

export default HomePage;
