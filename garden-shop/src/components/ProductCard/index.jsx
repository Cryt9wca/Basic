import s from './ProductCard.module.css'
import { Link } from 'react-router-dom'
import { server } from '../../api'
import Price from '../Price'
import AddButton from '../AddButton'
export default function ProductCard({ item }) {
  return (
    <article className={s.card}>
      <Link to={'/products/' + item.id}>
        <img loading="lazy" src={server + item.image} alt="" />
        <div className={s.details}>
          <h3 title={item.title}>{item.title}</h3>
          <Price item={item} badge="corner" />
        </div>
      </Link>
      <div className={s.action}>
        <AddButton id={item.id} />
      </div>
    </article>
  )
}
