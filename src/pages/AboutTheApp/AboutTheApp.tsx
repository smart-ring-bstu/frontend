import PageLayout from '../../components/PageLayout/PageLayout'
import './AboutTheApp.css'

const storeButtonClass =
  'inline-flex min-h-11.5 items-center justify-center rounded-full border px-4.5 py-2.5 text-[14px]! font-bold! ' +
  'disabled:cursor-not-allowed min-[600px]:min-h-13 min-[600px]:px-7 min-[600px]:py-3 min-[600px]:text-[16px]!'

const instructions = [
  {
    title: 'Скачайте приложение',
    description: 'Найдите AURING в App Store или Google Play.',
  },
  {
    title: 'Войдите в аккаунт',
    description: 'Используйте почту и пароль с сайта.',
  },
  {
    title: 'Добавьте кольцо',
    description: 'Включите Bluetooth, поставьте кольцо на подставку и нажмите «Добавить кольцо».',
  },
]

function AboutTheApp() {
  return (
    <PageLayout variant="catalog" longTitle title="Приложение" subtitle="Пульс, заряд и настройки кольца в телефоне.">
      <section className="app-content" aria-labelledby="app-title">
        <div className="app-information">
          <h2 id="app-title">AURING</h2>
          <p className="app-description">
            Приложение для кольца: пульс, заряд и история измерений.
          </p>

          {/* TODO: заменить кнопки ссылками после публикации приложения. */}
          <div className="app-store-buttons" aria-describedby="app-store-note">
            <button
              type="button"
              className={`${storeButtonClass} border-transparent bg-linear-to-r from-(--color-can-can) to-(--color-peach) text-white`}
              disabled
            >
              App Store
            </button>
            <button
              type="button"
              className={`${storeButtonClass} border-(--text-main) bg-transparent text-(--text-main)`}
              disabled
            >
              Google Play
            </button>
          </div>
          <p id="app-store-note" className="app-store-note">
            Ссылки на скачивание появятся после публикации приложения.
          </p>

          <ol className="app-instructions">
            {instructions.map((instruction) => (
              <li className="app-instruction" key={instruction.title}>
                <span className="app-instruction-icon" aria-hidden="true" />
                <div className="app-instruction-text">
                  <h3>{instruction.title}</h3>
                  <p>{instruction.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Иллюстрация мобильного приложения, без данных пользователя. */}
        <figure className="app-preview">
          <div className="app-preview-screen">
            <span className="app-preview-name">Brand Ring</span>
            <div className="app-preview-ring" aria-hidden="true" />
            <span className="app-preview-value">AURING</span>
            <span className="app-preview-status">Пример интерфейса приложения</span>
          </div>
        </figure>
      </section>
    </PageLayout>
  )
}

export default AboutTheApp
