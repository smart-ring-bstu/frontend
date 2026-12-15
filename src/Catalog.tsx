import {useId, useState} from 'react';
import {Link} from 'react-router-dom';
import {getCatalog} from './api/shop';
import type {RingColorId} from './api/types';
import PageLayout from './components/PageLayout/PageLayout';
import {useApiData} from './hooks/useApiData';
import {AURING_MODEL, formatVariantPrice} from './utils/auring';

type Audience = 'him' | 'her';
type FilterCategory = 'all' | Audience;

const FILTERS: { category: FilterCategory; label: string }[] = [
    {category: 'all', label: 'Все'},
    {category: 'him', label: 'Для него'},
    {category: 'her', label: 'Для неё'},
];

interface RingProduct {
    id: RingColorId;
    name: string;
    audienceLabel: string;
    categories: Audience[];
    gradientStops: [string, string];
}

const PRODUCTS: RingProduct[] = [
    {
        id: 'brand',
        name: 'Фирменный\nградиент',
        audienceLabel: 'Для него и для неё',
        categories: ['him', 'her'],
        gradientStops: ['#6B2CF5', '#0D70F2'],
    },
    {
        id: 'rose',
        name: 'Розовое золото',
        audienceLabel: 'Для неё',
        categories: ['her'],
        gradientStops: ['#D88C99', '#F2D0AA'],
    },
    {
        id: 'mint',
        name: 'Шалфей',
        audienceLabel: 'Для него',
        categories: ['him'],
        gradientStops: ['#99C1B9', '#CFE5DF'],
    },
    {
        id: 'sand',
        name: 'Песок',
        audienceLabel: 'Для него и для неё',
        categories: ['him', 'her'],
        gradientStops: ['#E2C29D', '#F1E3D3'],
    },
];

export function Catalog() {
    const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
    const gradientPrefix = useId();
    const { data: catalog, error } = useApiData(getCatalog);

    const filteredProducts = PRODUCTS.filter(
        (product) => activeFilter === 'all' || product.categories.includes(activeFilter),
    );

    return (
        <PageLayout
            variant="catalog"
            title="Каталог"
            subtitle="Четыре цвета одной модели. Выберите отделку и размер."
            footerLinks={null}
        >
            <div className="flex flex-col items-start gap-8">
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

                {error && <p role="alert">{error}</p>}
                {!catalog && !error && <p role="status">Загрузка каталога…</p>}
                {catalog && <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                    {filteredProducts.map((product) => {
                        const gradientId = `${gradientPrefix}-${product.id}`;
                        const variants = catalog.filter((variant) =>
                            variant.model === AURING_MODEL && variant.color === product.id,
                        );

                        return (
                            <Link
                                key={product.id}
                                to={`/product?color=${product.id}`}
                                className="block min-w-0 rounded-[28px] no-underline!"
                            >
                            <article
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
                    {formatVariantPrice(variants)}
                  </span>
                                </div>
                                <p className="text-[14px] leading-5.5 text-[#5A5C86]">
                                    {variants.some((variant) => variant.availableQuantity > 0) ? 'В наличии' : 'Нет в наличии'}
                                </p>
                            </article>
                            </Link>
                        );
                    })}
                </div>}
            </div>
        </PageLayout>
    );
}

export default Catalog;
