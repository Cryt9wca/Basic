import s from './CatalogPage.module.css'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { price } from '../../api'
import Breadcrumbs from '../../components/Breadcrumbs'
import ProductCard from '../../components/ProductCard'
import NotFoundPage from '../NotFoundPage'

export default function CatalogPage({ sale = false }) {
  const { id } = useParams()
  const { products, categories } = useSelector((state) => state.catalog)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [discount, setDiscount] = useState(false)
  const [sort, setSort] = useState('default')
  const category = categories.find((item) => String(item.id) === id)
  if (id && !category) return <NotFoundPage />
  const title = category?.title || (sale ? 'Discounted items' : 'All products')
  const items = products.filter(
    (item) =>
      (!category || item.categoryId === category.id) &&
      (!(sale || discount) || item.discont_price != null) &&
      price(item) >= Number(from) &&
      (to === '' || price(item) <= Number(to)),
  )
  if (sort === 'asc') items.sort((a, b) => price(a) - price(b))
  if (sort === 'desc') items.sort((a, b) => price(b) - price(a))
  if (sort === 'new') items.sort((a, b) => b.id - a.id)
  function reset() {
    setFrom('')
    setTo('')
    setDiscount(false)
    setSort('default')
  }
  return (
    <div className="container">
      <Breadcrumbs
        items={category ? [['Categories', '/categories'], [title]] : [[title]]}
      />
      <h1>{title}</h1>
      <div className={s.filters}>
        <div>
          Price
          <input
            type="number"
            min="0"
            step="any"
            placeholder="from"
            aria-label="Minimum price"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <input
            type="number"
            min="0"
            step="any"
            placeholder="to"
            aria-label="Maximum price"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
        {!sale && (
          <label>
            Discounted items
            <input
              type="checkbox"
              checked={discount}
              onChange={(e) => setDiscount(e.target.checked)}
            />
          </label>
        )}
        <label>
          Sorted
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">by default</option>
            <option value="new">newest</option>
            <option value="asc">price: low to high</option>
            <option value="desc">price: high to low</option>
          </select>
        </label>
      </div>
      {items.length ? (
        <div className="grid">
          {items.map((item) => (
            <ProductCard item={item} key={item.id} />
          ))}
        </div>
      ) : (
        <p>
          No products found.{' '}
          <button className={s.reset} onClick={reset}>
            Reset filters
          </button>
        </p>
      )}
    </div>
  )
}
