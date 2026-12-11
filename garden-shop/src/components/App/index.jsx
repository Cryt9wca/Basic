import s from './App.module.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { loadCatalog } from '../../store/catalog'
import Header from '../Header'
import Footer from '../Footer'
import HomePage from '../../pages/HomePage'
import CategoriesPage from '../../pages/CategoriesPage'
import CatalogPage from '../../pages/CatalogPage'
import ProductPage from '../../pages/ProductPage'
import CartPage from '../../pages/CartPage'
import NotFoundPage from '../../pages/NotFoundPage'

export default function App() {
  const { pathname } = useLocation()
  const status = useSelector((state) => state.catalog.status)
  const dispatch = useDispatch()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <Header />
      <main className={s.main}>
        {status === 'loading' && <p className={s.message}>Loading...</p>}
        {status === 'error' && (
          <div className={s.message} role="alert">
            Could not load the catalog.{' '}
            <button className="button" onClick={() => dispatch(loadCatalog())}>
              Try again
            </button>
          </div>
        )}
        {status === 'ready' && (
          <Routes key={pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:id" element={<CatalogPage />} />
            <Route path="/products" element={<CatalogPage />} />
            <Route path="/sales" element={<CatalogPage sale />} />
            <Route path="/products/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
      <Footer />
    </>
  )
}
