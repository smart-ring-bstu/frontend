import {useId, useState} from 'react';
import {Link} from 'react-router-dom';

type Audience = 'him' | 'her';
type FilterCategory = 'all' | Audience;

const FILTERS: { category: FilterCategory; label: string }[] = [
    {category: 'all', label: 'Все'},
    {category: 'him', label: 'Для него'},
    {category: 'her', label: 'Для неё'},
];

interface RingProduct {
    id: string;
    name: string;
    audienceLabel: string;
    categories: Audience[];
    price: string;
    gradientStops: [string, string];
}

const PRODUCTS: RingProduct[] = [
    {
        id: 'signature-gradient',
        name: 'Фирменный\nградиент',
        audienceLabel: 'Для него и для неё',
        categories: ['him', 'her'],
        price: '19 900 ₽',
        gradientStops: ['#6B2CF5', '#0D70F2'],
    },
    {
        id: 'rose-gold',
        name: 'Розовое золото',
        audienceLabel: 'Для неё',
        categories: ['her'],
        price: '19 900 ₽',
        gradientStops: ['#D88C99', '#F2D0AA'],
    },
    {
        id: 'sage',
        name: 'Шалфей',
        audienceLabel: 'Для него',
        categories: ['him'],
        price: '19 900 ₽',
        gradientStops: ['#99C1B9', '#CFE5DF'],
    },
    {
        id: 'sand',
        name: 'Песок',
        audienceLabel: 'Для него и для неё',
        categories: ['him', 'her'],
        price: '19 900 ₽',
        gradientStops: ['#E2C29D', '#F1E3D3'],
    },
];

export function Catalog() {
    const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
    const gradientPrefix = useId();
    const logoGradientId = `${gradientPrefix}-logo`;

    const filteredProducts = PRODUCTS.filter(
        (product) => activeFilter === 'all' || product.categories.includes(activeFilter),
    );

    return (
        /* Frame: White Parchment (#F1E3D3), gap: 64px, padding-bottom: 56px */
        <div
            className="min-h-screen w-full bg-[#F1E3D3] flex flex-col items-center pb-14 gap-16 font-['Manrope'] text-[#0E1054]">

            {/* Header: background #99C1B9, height 296px */}
            <header className="w-full min-h-74 bg-[#99C1B9] flex flex-col items-center">
                {/* Container: width 1120px, padding 0 24px */}
                <div className="w-full max-w-280 px-6 flex flex-col">

                    {/* Nav: height 98px */}
                    <nav aria-label="Основное меню"
                         className="w-full min-h-24.5 flex flex-wrap items-center justify-between gap-4 py-4">
                        {/* Link - Brand, на главную */}
                        <Link to="/" className="flex items-center gap-2.5 h-12.5">
                            {/* Component 1 (Логотип 50x50, border-radius 20px) */}
                            <div className="w-12.5 h-12.5 rounded-[20px] flex items-center justify-center relative">
                                <svg aria-hidden="true" width="50" height="50" viewBox="0 0 50 50" fill="none">
                                    <defs>
                                        <linearGradient id={logoGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#99C1B9"/>
                                            <stop offset="50%" stopColor="#D88C99"/>
                                            <stop offset="100%" stopColor="#F2D0AA"/>
                                        </linearGradient>
                                    </defs>
                                    <circle
                                        cx="25"
                                        cy="25"
                                        r="17"
                                        stroke={`url(#${logoGradientId})`}
                                        strokeWidth="4"
                                    />
                                    <path
                                        d="M21 28L22.5 24.5L26 23L22.5 21.5L21 18L19.5 21.5L16 23L19.5 24.5L21 28Z"
                                        fill="#F1E3D3"
                                    />
                                </svg>
                            </div>
                            <span className="font-['Unbounded'] font-semibold text-[32px] leading-10 text-[#F1E3D3]">
                AURING
              </span>
                        </Link>

                        {/* Навигационные ссылки (Manrope 24px, #F1E3D3) */}
                        <ul className="flex flex-wrap items-center gap-9 font-['Manrope'] font-normal text-[24px] leading-6 text-[#F1E3D3]">
                            <li>
                                <Link to="/catalog" aria-current="page"
                                      className="text-inherit! opacity-80 hover:opacity-100 transition-opacity py-1">
                                    Каталог
                                </Link>
                            </li>
                            <li>
                                <Link to="/app"
                                      className="text-inherit! opacity-80 hover:opacity-100 transition-opacity py-1">
                                    Приложение
                                </Link>
                            </li>
                            <li>
                                <Link to="/blog" className="text-inherit! opacity-80 hover:opacity-100 transition-opacity py-1">Блог</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-inherit! hover:opacity-80 transition-opacity py-1">
                                    О компании
                                </Link>
                            </li>
                        </ul>

                        {/* Кнопки справа: gap 10px, height 42px */}
                        <div className="flex items-center gap-2.5 h-10.5">

                            <Link
                                to="/login"
                                className="box-border flex items-center justify-center px-5 py-2.5 h-10.5 border border-[#F1E3D3] rounded-[999px] font-['Manrope'] font-bold text-[15px] leading-5 text-[#F1E3D3]!"
                            >
                                Войти
                            </Link>

                            <Link
                                to="/cart"
                                className="flex items-center justify-center px-5 py-2.5 h-10.5 rounded-[999px] bg-linear-to-r from-[#D88C99] to-[#F2D0AA] font-['Manrope'] font-bold text-[15px] leading-5 text-white! hover:opacity-95 transition-opacity"
                            >
                                Корзина (1)
                            </Link>
                        </div>
                    </nav>

                    {/* Header Heading Container: padding 32px 0 64px, gap 14px */}
                    <div className="flex flex-col items-start pt-8 pb-16 gap-3.5 w-full">
                        <h1 className="font-['Unbounded'] font-medium text-[52px] leading-15 text-[#F1E3D3]">
                            Каталог
                        </h1>
                        <p className="font-['Manrope'] font-normal text-[17px] leading-6.75 text-[#0E1054] max-w-140">
                            Четыре цвета одной модели. Выберите отделку и размер.
                        </p>
                    </div>

                </div>
            </header>

            {/* Main -> Section: width 1120px, padding 0 24px, gap 32px */}
            <main className="w-full max-w-280 px-6 flex flex-col items-start gap-8">

                {/* Group - Фильтр: gap 10px, height 42px */}
                <div
                    role="group"
                    aria-label="Фильтр"
                    className="flex flex-row flex-wrap items-start gap-2.5 w-full min-h-10.5"
                >
                    {FILTERS.map(({category, label}) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={activeFilter === category}
                            onClick={() => setActiveFilter(category)}
                            className="flex items-center justify-center px-5 h-10.5 rounded-full border border-[#0E1054]/16 font-bold! text-[15px]! leading-5! transition-colors cursor-pointer hover:border-[#0E1054]/40 aria-pressed:bg-[#0E1054] aria-pressed:border-[#0E1054] aria-pressed:text-[#F1E3D3]"
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Cards Container: gap 20px, width 1072px */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                    {filteredProducts.map((product) => {
                        const gradientId = `${gradientPrefix}-${product.id}`;

                        return (
                            <article
                                key={product.id}
                                className="flex flex-col items-start pt-5 px-5 pb-6 gap-0.75 w-full min-w-0 min-h-[372.54px] bg-[#FBF4EC] rounded-[28px]"
                            >
                                {/* Background: 213x213px, padding 31.5px 0, bg #0E1054, border-radius 20px */}
                                <div
                                    className="w-full aspect-square max-h-53.25 py-[31.5px] bg-[#0E1054] rounded-[20px] flex flex-col items-center justify-center">
                                    {/* Component 1: 150x150px (внешний вектор 17%, внутренний 23.5% с обводкой 1.5px rgba(0,0,0,0.2)) */}
                                    <svg
                                        aria-hidden="true"
                                        className="max-w-full max-h-full"
                                        width="150"
                                        height="150"
                                        viewBox="0 0 150 150"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <defs>
                                            <linearGradient
                                                id={gradientId}
                                                x1="0%"
                                                y1="50%"
                                                x2="100%"
                                                y2="50%"
                                            >
                                                <stop offset="0%" stopColor={product.gradientStops[0]}/>
                                                <stop offset="100%" stopColor={product.gradientStops[1]}/>
                                            </linearGradient>
                                        </defs>
                                        {/* Основное кольцо */}
                                        <circle
                                            cx="75"
                                            cy="75"
                                            r="44.625"
                                            stroke={`url(#${gradientId})`}
                                            strokeWidth="9.75"
                                        />
                                        {/* Внутренняя тонкая граница: Black 20%, 1.5px */}
                                        <circle
                                            cx="75"
                                            cy="75"
                                            r="39.75"
                                            stroke="rgba(0, 0, 0, 0.2)"
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                </div>

                                {/* Product heading: padding-top 13px, Unbounded 500, 17px, line-height 20px */}
                                <div className="pt-3.25 w-full">
                                    <h2 className="font-['Unbounded'] font-medium text-[17px] leading-5 text-[#0E1054] whitespace-pre-line wrap-break-word">
                                        {product.name}
                                    </h2>
                                </div>

                                {/* Подзаголовок категории: Manrope 400, 14px, line-height 22px, color #5A5C86 */}
                                <div className="w-full h-5.75 flex items-center">
                  <span className="font-['Manrope'] font-normal text-[14px] leading-5.5 text-[#5A5C86]">
                    {product.audienceLabel}
                  </span>
                                </div>

                                {/* Цена: padding-top 9px, Unbounded 500, 18px, line-height 22px, color #0E1054 */}
                                <div className="pt-2.25 w-full h-7.75 flex items-center">
                  <span className="font-['Unbounded'] font-medium text-[18px] leading-5.5 text-[#0E1054]">
                    {product.price}
                  </span>
                                </div>
                            </article>
                        );
                    })}
                </div>

            </main>

            {/* Footer: width 1120px, padding 64.01px 24px 0px */}
            <footer
                className="w-full max-w-280 px-6 pt-16 flex flex-row flex-wrap items-center justify-between gap-4 font-['Manrope'] font-normal text-[14px] leading-5.5 text-[#5A5C86]">
                <span>© 2026 AURING</span>
                <div className="flex flex-wrap items-center gap-1.5">
                    <span>Политика конфиденциальности</span>
                    <span aria-hidden="true">·</span>
                    <span>Условия возврата</span>
                </div>
            </footer>

        </div>
    );
}

export default Catalog;
