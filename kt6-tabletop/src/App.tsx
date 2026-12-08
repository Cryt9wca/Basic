import { useState, type FormEvent, type ReactNode } from 'react'
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import {
  changeShelf,
  errorMessage,
  login,
  logout,
  useCatalog,
  useGame,
  useSession,
  useShelf,
  type Game,
} from './state'
import s from './App.module.css'

type IconName =
  | 'stack'
  | 'shelf'
  | 'search'
  | 'users'
  | 'clock'
  | 'arrow'
  | 'enter'
  | 'back'
  | 'logout'
const icons: Record<IconName, ReactNode> = {
  stack: (
    <>
      <path d="m3 8 9-5 9 5-9 5z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  shelf: <path d="M6 4h12v17l-6-4-6 4z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  back: <path d="M19 12H5m6-6-6 6 6 6" />,
  enter: (
    <>
      <path d="M14 4h6v16h-6M3 12h12m-5-5 5 5-5 5" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4H4v16h6m-2-8h13m-5-5 5 5-5 5" />
    </>
  ),
}
function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className={s.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

function Artwork({ art }: { art: string }) {
  const designs: Record<string, string> = {
    forest: s.forest,
    tide: s.tide,
    orbit: s.orbit,
    dunes: s.dunes,
    garden: s.garden,
    peaks: s.peaks,
  }
  return (
    <div aria-hidden="true" className={`${s.art} ${designs[art] || s.peaks}`}>
      <i />
      <b />
      <span />
      <em />
      <strong />
    </div>
  )
}

function Header() {
  const session = useSession()
  const navigate = useNavigate()
  const [logoutError, setLogoutError] = useState('')
  return (
    <header className={s.header}>
      <div className={s.navbar}>
        <Link className={s.brand} to="/">
          <span className={s.brandMark}>
            <Icon name="stack" />
          </span>
          Игротека
        </Link>
        <nav aria-label="Основная навигация">
          <NavLink to="/" end>
            Каталог
          </NavLink>
          <NavLink to="/shelf">
            <Icon name="shelf" />
            Моя полка
          </NavLink>
        </nav>
        {session ? (
          <button
            className={s.account}
            onClick={() => {
              try {
                logout()
                navigate('/')
              } catch (e) {
                setLogoutError(errorMessage(e))
              }
            }}
          >
            <Icon name="logout" />
            Выйти
          </button>
        ) : (
          <Link to="/login" className={s.account}>
            <Icon name="enter" />
            Войти
          </Link>
        )}
      </div>
      {logoutError && <p role="alert">{logoutError}</p>}
    </header>
  )
}

function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.heroCopy}>
        <h1>
          Настольные
          <br />
          <em>игры.</em>
        </h1>
        <p>Посмотрите, на сколько игроков рассчитана игра и сколько длится партия.</p>
      </div>
      <div className={s.heroArt} aria-hidden="true">
        <div className={s.board} />
        <div className={s.tileOne} />
        <div className={s.tileTwo} />
        <div className={s.pawn} />
        <div className={s.die}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  )
}

function Feedback({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div className={s.feedback} role={retry ? 'alert' : 'status'}>
      <p>{message}</p>
      {retry && (
        <button className={s.secondary} onClick={retry}>
          Повторить
        </button>
      )}
    </div>
  )
}
function GameCard({ game }: { game: Game }) {
  return (
    <Link className={s.card} to={`/games/${game.id}`}>
      <Artwork art={game.art} />
      <div className={s.cardInfo}>
        <span className={s.category}>{game.category}</span>
        <h3>{game.title}</h3>
        <div className={s.meta}>
          <span>
            <Icon name="users" />
            {game.players}
          </span>
          <span>
            <Icon name="clock" />
            {game.duration}
          </span>
          <Icon name="arrow" />
        </div>
      </div>
    </Link>
  )
}
function Gallery({ games }: { games: Game[] }) {
  return (
    <div className={s.grid}>
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  )
}
function Catalog() {
  const { request, retry } = useCatalog()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const games = request.status === 'data' ? request.data : []
  const categories = [...new Set(games.map((game) => game.category))]
  const filtered = games.filter(
    (game) =>
      (!category || category === game.category) &&
      game.title
        .toLocaleLowerCase('ru')
        .includes(query.trim().toLocaleLowerCase('ru')),
  )
  return (
    <>
      <Hero />
      <section className={s.catalog}>
        <div className={s.catalogHeader}>
          <h2>Каталог игр</h2>
          <label className={s.search}>
            <Icon name="search" />
            <input
              type="search"
              aria-label="Поиск по названию"
              placeholder="Поиск по названию"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        {request.status === 'loading' ? (
          <Feedback message="Загружаем игры…" />
        ) : request.status === 'error' ? (
          <Feedback message={request.message} retry={retry} />
        ) : (
          <>
            <div className={s.chips} aria-label="Категории">
              {['', ...categories].map((value) => (
                <button
                  key={value}
                  aria-pressed={category === value}
                  onClick={() => setCategory(value)}
                >
                  {value || 'Все игры'}
                </button>
              ))}
            </div>
            {filtered.length ? (
              <Gallery games={filtered} />
            ) : (
              <div className={s.feedback}>
                <p>Игр по вашему запросу нет.</p>
                <button
                  className={s.secondary}
                  onClick={() => {
                    setQuery('')
                    setCategory('')
                  }}
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}

function PrivateRoute({ children }: { children: ReactNode }) {
  const session = useSession()
  const location = useLocation()
  return session ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} replace />
  )
}
function Shelf() {
  const { request, retry } = useShelf()
  return (
    <section className={s.page}>
      <h1>Моя полка</h1>
      {request.status === 'loading' ? (
        <Feedback message="Загружаем вашу полку…" />
      ) : request.status === 'error' ? (
        <Feedback message={request.message} retry={retry} />
      ) : request.data.length ? (
        <Gallery games={request.data} />
      ) : (
        <div className={s.feedback}>
          <Icon name="shelf" />
          <h2>Пока нет игр</h2>
          <p>Откройте карточку игры и добавьте её на полку.</p>
          <Link className={s.primary} to="/">
            Перейти в каталог <Icon name="arrow" />
          </Link>
        </div>
      )}
    </section>
  )
}

type ActionState =
  | { status: 'idle' | 'loading' | 'done' }
  | { status: 'error'; message: string }
function ShelfButton({ id }: { id: number }) {
  const { request, retry } = useShelf()
  const [action, setAction] = useState<ActionState>({ status: 'idle' })
  if (request.status === 'loading')
    return <Feedback message="Проверяем полку…" />
  if (request.status === 'error')
    return <Feedback message={request.message} retry={retry} />
  const saved = request.data.some((game) => game.id === id)
  async function toggle() {
    setAction({ status: 'loading' })
    try {
      await changeShelf(id, !saved)
      setAction({ status: 'done' })
    } catch (e) {
      setAction({ status: 'error', message: errorMessage(e) })
    }
  }
  return (
    <div>
      <button
        className={s.primary}
        disabled={action.status === 'loading'}
        onClick={toggle}
      >
        <Icon name="shelf" />
        {action.status === 'loading'
          ? 'Сохраняем…'
          : saved
            ? 'Убрать с полки'
            : 'Добавить на полку'}
      </button>
      {action.status === 'error' && <p role="alert">{action.message}</p>}
      {action.status === 'done' && (
        <p role="status">
          {saved ? 'Игра на вашей полке.' : 'Игра убрана с полки.'}
        </p>
      )}
    </div>
  )
}
function Detail() {
  const { id } = useParams<'id'>()
  const { request, retry } = useGame(id)
  const session = useSession()
  const location = useLocation()
  if (request.status === 'not-found') return <NotFound title="Игра не найдена" />
  if (request.status === 'loading')
    return <Feedback message="Открываем игру…" />
  if (request.status === 'error')
    return (
      <>
        <Back />
        <Feedback message={request.message} retry={retry} />
      </>
    )
  const g = request.data
  return (
    <>
      <Back />
      <article className={s.detail}>
        <Artwork art={g.art} />
        <div>
          <span className={s.category}>{g.category}</span>
          <h1>{g.title}</h1>
          <p>{g.description}</p>
          <dl className={s.specs}>
            {[
              ['Игроки', g.players],
              ['Партия', g.duration],
              ['Возраст', `${g.min_age}+`],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {session ? (
            <ShelfButton key={g.id} id={g.id} />
          ) : (
            <Link
              to="/login"
              state={{ from: location.pathname }}
              className={s.primary}
            >
              <Icon name="shelf" />
              Войти и добавить на полку
            </Link>
          )}
        </div>
      </article>
    </>
  )
}
function Back() {
  return (
    <Link className={s.back} to="/">
      <Icon name="back" />В каталог
    </Link>
  )
}
function Login() {
  const location = useLocation()
  const session = useSession()
  const from = (location.state as { from?: string } | null)?.from
  const destination =
    from && /^\/(shelf|games\/\d+)$/.test(from) ? from : '/shelf'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [action, setAction] = useState<ActionState>({ status: 'idle' })
  if (session) return <Navigate to={destination} replace />
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setAction({ status: 'error', message: 'Введите логин и пароль.' })
      return
    }
    setAction({ status: 'loading' })
    try {
      await login(username.trim(), password)
      setAction({ status: 'done' })
    } catch (e) {
      setAction({ status: 'error', message: errorMessage(e) })
    }
  }
  return (
    <>
      <Back />
      <section className={s.login}>
        <span className={s.brandMark}>
          <Icon name="shelf" />
        </span>
        <h1>Вход в Игротеку</h1>
        <p>Войдите, чтобы сохранять игры на свою полку.</p>
        <form onSubmit={submit}>
          <label>
            Логин
            <input
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label>
            Пароль
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {action.status === 'error' && <p role="alert">{action.message}</p>}
          <button disabled={action.status === 'loading'} className={s.primary}>
            {action.status === 'loading' ? 'Входим…' : 'Войти'}{' '}
            <Icon name="arrow" />
          </button>
        </form>
        <aside>
          <b>Демо-доступ по умолчанию</b>
          <div>
            Логин <code>demo</code> · пароль <code>Tabletop2026</code>
          </div>
        </aside>
      </section>
    </>
  )
}
function NotFound({ title = 'Страница не найдена' }: { title?: string }) {
  return (
    <section className={s.page}>
      <p className={s.category}>404</p>
      <h1>{title}</h1>
      <Back />
    </section>
  )
}
export default function App() {
  return (
    <>
      <Header />
      <main className={s.main}>
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/games/:id" element={<Detail />} />
          <Route
            path="/shelf"
            element={
              <PrivateRoute>
                <Shelf />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
