import { getOrders } from '../../api/shop'
import { useApiData } from '../../hooks/useApiData'
import { formatPrice, getRingColorName } from '../../utils/auring'

const orderDate = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })

export default function OrderHistory() {
  const { data: orders, error } = useApiData(getOrders)

  return (
    <section
      aria-labelledby="order-history"
      className="mx-auto mt-6 w-full max-w-115 rounded-(--radius-card) bg-(--bg-card) px-6 py-7 sm:px-9 sm:py-9"
    >
      <h2 id="order-history" className="text-xl font-semibold">История покупок</h2>
      {error && <p role="alert" className="mt-3 text-sm text-(--color-error)">{error}</p>}
      {!orders && !error && <p role="status" className="mt-3 text-sm">Загрузка заказов…</p>}
      {orders?.length === 0 && <p className="mt-3 text-sm text-(--text-muted)">У вас пока нет заказов.</p>}
      {orders && orders.length > 0 && (
        <ol className="mt-4 grid gap-4">
          {orders.map((order) => (
            <li key={order.id} className="grid gap-2 border-t border-(--text-main)/10 pt-4 text-sm">
              <div className="flex flex-wrap justify-between gap-x-4 font-semibold">
                <h3>Заказ №{order.id}</h3>
                <span>{formatPrice(order.total)}</span>
              </div>
              <p className="text-(--text-muted)">
                <time dateTime={order.createdAt}>{orderDate.format(new Date(order.createdAt))}</time>
                {' · '}{order.status === 'PLACED' ? 'Оформлен' : order.status}
              </p>
              <ul className="grid gap-1">
                {order.items.map((item) => (
                  <li key={item.ringId}>{item.model}, {getRingColorName(item.color)}, размер {item.size}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
