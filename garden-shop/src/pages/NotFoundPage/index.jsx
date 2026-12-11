import s from './NotFoundPage.module.css'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
export default function NotFoundPage() {
  return (
    <div className={'container ' + s.page}>
      <div>
        4<img src={logo} alt="0" />4
      </div>
      <h1>Page Not Found</h1>
      <p>Sorry, the page you requested could not be found.</p>
      <Link className="button" to="/">
        Go Home
      </Link>
    </div>
  )
}
