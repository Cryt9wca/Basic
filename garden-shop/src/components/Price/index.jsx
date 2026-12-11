import s from './Price.module.css'
import { money, price } from '../../api'
export default function Price({ item, quantity = 1, badge = false }) {
  return (
    <div className={s.price}>
      <strong>{money(price(item) * quantity)}</strong>
      {item.discont_price != null && (
        <>
          <del>{money(item.price * quantity)}</del>
          {badge && (
            <span className={badge === 'corner' ? s.corner : ''}>
              -{Math.round((1 - price(item) / item.price) * 100)}%
            </span>
          )}
        </>
      )}
    </div>
  )
}
