import s from './Breadcrumbs.module.css'
import { Link } from 'react-router-dom'
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={s.trail}>
      {[['Main page', '/'], ...items].map(([title, path]) =>
        path ? (
          <Link key={path} to={path}>
            {title}
          </Link>
        ) : (
          <span key={title}>{title}</span>
        ),
      )}
    </nav>
  )
}
