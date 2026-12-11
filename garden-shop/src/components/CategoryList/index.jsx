import s from './CategoryList.module.css'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { server } from '../../api'
export default function CategoryList({ limit }) {
  const categories = useSelector((state) => state.catalog.categories)
  return (
    <div className={s.list}>
      {categories.slice(0, limit).map((item) => (
        <Link key={item.id} to={'/categories/' + item.id}>
          <img src={server + item.image} alt="" />
          {item.title}
        </Link>
      ))}
    </div>
  )
}
