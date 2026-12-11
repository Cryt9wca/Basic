import s from './HomePage.module.css'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import SectionTitle from '../../components/SectionTitle'
import ProductCard from '../../components/ProductCard'
import CustomerForm from '../../components/CustomerForm'
export default function HomePage() {
  const products = useSelector((state) => state.catalog.products)
  const sales = products
    .filter((item) => item.discont_price != null)
    .slice(0, 4)
  return (
    <>
      <section className={s.hero}>
        <div className="container">
          <h1>
            Amazing Discounts
            <br />
            on Garden Products!
          </h1>
          <Link className="button" to="/sales">
            Check out
          </Link>
        </div>
      </section>
      <div className={'container ' + s.sections}>
        <section>
          <SectionTitle to="/categories" label="All categories">
            Categories
          </SectionTitle>
          <CategoryList limit={4} />
        </section>
        <section className={s.promo}>
          <h2>5% off on the first order</h2>
          <div className={s.offer}>
            <div className={s.tools} />
            <CustomerForm />
          </div>
        </section>
        <section>
          <SectionTitle to="/sales" label="All sales">
            Sale
          </SectionTitle>
          <div className="grid">
            {sales.map((item) => (
              <ProductCard item={item} key={item.id} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
