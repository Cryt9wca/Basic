import s from './CartPage.module.css'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { price, server } from '../../api'
import { completeOrder, removeItem, setQuantity } from '../../store/cart'
import SectionTitle from '../../components/SectionTitle'
import Quantity from '../../components/Quantity'
import Price from '../../components/Price'
import CustomerForm from '../../components/CustomerForm'

export default function CartPage() {
  const dialog = useRef(null)
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart)
  const products = useSelector((state) => state.catalog.products)
  const [submitted, setSubmitted] = useState(null)
  const rows = (submitted ?? cart)
    .map((row) => ({ ...row, item: products.find((p) => p.id === row.id) }))
    .filter((row) => row.item)
  const count = rows.reduce((sum, row) => sum + row.quantity, 0)
  const total =
    rows.reduce(
      (sum, row) => sum + Math.round(price(row.item) * 100) * row.quantity,
      0,
    ) / 100
  function success() {
    if (dialog.current) setSubmitted(cart)
    dispatch(completeOrder(cart))
    dialog.current?.showModal()
  }
  return (
    <div className={'container ' + s.page}>
      <SectionTitle main to="/products" label="Back to the store">
        Shopping cart
      </SectionTitle>
      {count === 0 ? (
        <>
          <p>Looks like you have no items in your basket currently.</p>
          <Link className="button" to="/products">
            Continue Shopping
          </Link>
        </>
      ) : (
        <div className={s.layout}>
          <div>
            {rows.map(({ id, quantity, item }) => (
              <article key={id} className={s.row}>
                <Link to={'/products/' + id}>
                  <img src={server + item.image} alt={item.title} />
                </Link>
                <div className={s.info}>
                  <Link to={'/products/' + id}>{item.title}</Link>
                  <button
                    aria-label={'Remove ' + item.title}
                    onClick={() => dispatch(removeItem(id))}
                  >
                    ×
                  </button>
                  <div className={s.line}>
                    <Quantity
                      value={quantity}
                      onChange={(value) =>
                        dispatch(setQuantity({ id, quantity: value }))
                      }
                    />
                    <div className={s.cost}>
                      <Price item={item} quantity={quantity} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className={s.summary}>
            <h2>Order details</h2>
            <p>
              {count} {count === 1 ? 'item' : 'items'}
            </p>
            <div>
              Total <strong>{'$' + total.toFixed(2).replace('.', ',')}</strong>
            </div>
            <CustomerForm
              placed={!!submitted}
              order={{ items: cart, total }}
              onSuccess={success}
            />
          </aside>
        </div>
      )}
      <dialog
        onClose={() => setSubmitted(null)}
        ref={dialog}
        className={s.dialog}
        aria-labelledby="success"
      >
        <button aria-label="Close" onClick={() => dialog.current.close()}>
          ×
        </button>
        <h2 id="success">Congratulations!</h2>
        <p>Your order has been successfully placed on the website.</p>
        <p>A manager will contact you shortly to confirm your order.</p>
      </dialog>
    </div>
  )
}
