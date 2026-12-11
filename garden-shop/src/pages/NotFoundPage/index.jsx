import s from './NotFoundPage.module.css'
import { Link } from 'react-router-dom'
import four from '../../assets/four.svg'
import cactus from '../../assets/cactus.png'
export default function NotFoundPage() {
  return (
    <div className={'container ' + s.page}>
      <div>
        <img src={four} alt="4" />
        <img src={cactus} alt="0" />
        <img src={four} alt="4" />
      </div>
      <h1>Page Not Found</h1>
      <p>
        We’re sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage.
      </p>
      <Link className="button" to="/">
        Go Home
      </Link>
    </div>
  )
}
