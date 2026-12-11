import s from './ProductPage.module.css'
import { useSelector } from 'react-redux'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { server } from '../../api'
import Price from '../../components/Price'
import Quantity from '../../components/Quantity'
import AddButton from '../../components/AddButton'
import Breadcrumbs from '../../components/Breadcrumbs'
import NotFoundPage from '../NotFoundPage'

export default function ProductPage() {
  const { id } = useParams()
  const [count, setCount] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const { categories, products } = useSelector((state) => state.catalog)
  const item = products.find((product) => String(product.id) === id)
  if (!item) return <NotFoundPage />
  const category = categories.find((c) => c.id === item.categoryId)
  const long = item.description.length > 280
  return (
    <div className="container">
      <Breadcrumbs
        items={[
          ['Categories', '/categories'],
          [category.title, '/categories/' + category.id],
          [item.title],
        ]}
      />
      <div className={s.product}>
        <img src={server + item.image} alt={item.title} />
        <div>
          <h1>{item.title}</h1>
          <div className={s.price}>
            <Price item={item} badge />
          </div>
          <div className={s.buy}>
            <Quantity value={count} onChange={setCount} />
            <AddButton id={item.id} quantity={count} />
          </div>
          <h3>Description</h3>
          <p>
            {long && !expanded
              ? item.description.slice(0, 280) + '...'
              : item.description}
          </p>
          {long && (
            <button className={s.more} onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Read less' : 'Read more'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
