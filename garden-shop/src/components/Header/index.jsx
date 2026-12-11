import s from './Header.module.css'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import logo from '../../assets/logo.svg'
import bag from '../../assets/cart.svg'
export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  const count = useSelector((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0),
  )
  return (
    <header className={s.header}>
      <div className={'container ' + s.row}>
        <Link to="/">
          <img src={logo} className={s.logo} alt="Garden Shop" />
        </Link>
        <nav className={open ? s.open : ''}>
          <NavLink to="/">Main Page</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/products">All products</NavLink>
          <NavLink to="/sales">All sales</NavLink>
        </nav>
        <Link
          className={s.cart}
          to="/cart"
          aria-label={'Cart, ' + count + ' items'}
        >
          <img src={bag} alt="" />
          {count > 0 && <span>{count}</span>}
        </Link>
        <button
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}
