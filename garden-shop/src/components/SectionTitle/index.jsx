import s from './SectionTitle.module.css'
import { Link } from 'react-router-dom'
export default function SectionTitle({ children, to, label, main = false }) {
  const Title = main ? 'h1' : 'h2'
  return (
    <div className={s.title}>
      <Title>{children}</Title>
      {to && (
        <>
          <span />
          <Link to={to}>{label}</Link>
        </>
      )}
    </div>
  )
}
