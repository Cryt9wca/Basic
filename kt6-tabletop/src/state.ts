import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { create } from 'zustand'

export interface Game {
  id: number
  title: string
  category: string
  players: string
  duration: string
  description: string
  art: 'forest' | 'tide' | 'orbit' | 'dunes' | 'garden' | 'peaks'
  min_age: number
}

interface Credentials {
  username: string
  password: string
}
interface TokenResponse {
  access_token: string
  token_type: 'bearer'
}
export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'data'; data: T }

export function errorMessage(error: unknown): string {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === 'string') return detail
    if (!error.response)
      return 'Нет связи с сервером. Проверьте подключение и повторите попытку.'
  }
  return 'Не удалось выполнить запрос. Попробуйте ещё раз.'
}

const storageKey = 'igroteka.access-token'
function expiresAt(token: string | null): number {
  try {
    const payload = JSON.parse(
      atob((token ?? '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/')),
    )
    return typeof payload.exp === 'number' ? payload.exp * 1000 : 0
  } catch {
    return 0
  }
}
function storedToken() {
  const token = localStorage.getItem(storageKey)
  return expiresAt(token) > Date.now() ? token : null
}
const useAuth = create<{ token: string | null }>(() => ({
  token: storedToken(),
}))

export function logout() {
  localStorage.removeItem(storageKey)
  useAuth.setState({ token: null })
}
window.addEventListener('storage', (event) => {
  if (event.key === storageKey || event.key === null)
    useAuth.setState({ token: storedToken() })
})
export function useSession() {
  const token = useAuth((state) => state.token)
  useEffect(() => {
    if (!token) return
    const timeout = window.setTimeout(
      logout,
      Math.max(0, expiresAt(token) - Date.now()),
    )
    return () => window.clearTimeout(timeout)
  }, [token])
  return Boolean(token)
}

const api = axios.create({ baseURL: '/api', timeout: 10000 })
api.interceptors.request.use((config) => {
  const token = useAuth.getState().token
  if (token && config.url !== '/login')
    config.headers.Authorization = 'Bearer ' + token
  return config
})
api.interceptors.response.use(undefined, (error: unknown) => {
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 401 &&
    error.config?.headers.Authorization === 'Bearer ' + useAuth.getState().token
  )
    logout()
  return Promise.reject(error)
})

export async function login(username: string, password: string) {
  const credentials: Credentials = { username, password }
  const { data } = await api.post<TokenResponse>('/login', credentials)
  localStorage.setItem(storageKey, data.access_token)
  useAuth.setState({ token: data.access_token })
}

interface CatalogStore {
  request: RequestState<Game[]>
  fetch: () => Promise<void>
}
let catalogGeneration = 0
const useCatalogStore = create<CatalogStore>((set) => ({
  request: { status: 'loading' },
  fetch: async () => {
    const generation = ++catalogGeneration
    set({ request: { status: 'loading' } })
    try {
      const { data } = await api.get<Game[]>('/games')
      if (generation === catalogGeneration)
        set({ request: { status: 'data', data } })
    } catch (error) {
      if (generation === catalogGeneration)
        set({ request: { status: 'error', message: errorMessage(error) } })
    }
  },
}))

export function useCatalog() {
  const store = useCatalogStore()
  useEffect(() => {
    if (catalogGeneration === 0) void store.fetch()
  }, [store.fetch])
  return { request: store.request, retry: store.fetch }
}

type GameRequest = RequestState<Game> | { status: 'not-found' }

export function useGame(id: string | undefined) {
  const [attempt, setAttempt] = useState(0)
  const [snapshot, setSnapshot] = useState<{
    id?: string
    request: GameRequest
  }>()
  const retry = useCallback(() => setAttempt((value) => value + 1), [])
  useEffect(() => {
    if (!id || !/^[1-9]\d*$/.test(id)) {
      setSnapshot({
        id,
        request: { status: 'not-found' },
      })
      return
    }
    const controller = new AbortController()
    setSnapshot({ id, request: { status: 'loading' } })
    api
      .get<Game>('/games/' + id, { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted)
          setSnapshot({ id, request: { status: 'data', data } })
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setSnapshot({
            id,
            request: axios.isAxiosError(error) && error.response?.status === 404
              ? { status: 'not-found' }
              : { status: 'error', message: errorMessage(error) },
          })
      })
    return () => controller.abort()
  }, [id, attempt])
  const request: GameRequest =
    snapshot && snapshot.id === id ? snapshot.request : { status: 'loading' }
  return { request, retry }
}

interface ShelfStore {
  token: string | null
  request: RequestState<Game[]>
}
const loadingShelf: RequestState<Game[]> = { status: 'loading' }
const useShelfStore = create<ShelfStore>(() => ({
  token: null,
  request: loadingShelf,
}))
let shelfGeneration = 0

useAuth.subscribe((current, previous) => {
  if (current.token === previous.token) return
  ++shelfGeneration
  useShelfStore.setState({ token: null, request: loadingShelf })
})

async function fetchShelf(token: string) {
  const generation = ++shelfGeneration
  useShelfStore.setState({ token, request: loadingShelf })
  try {
    const { data } = await api.get<Game[]>('/shelf')
    if (generation === shelfGeneration)
      useShelfStore.setState({ request: { status: 'data', data } })
  } catch (error) {
    if (generation === shelfGeneration)
      useShelfStore.setState({
        request: { status: 'error', message: errorMessage(error) },
      })
  }
}

export function useShelf() {
  const token = useAuth((state) => state.token)
  const snapshot = useShelfStore()
  const retry = useCallback(() => {
    if (token) void fetchShelf(token)
  }, [token])
  useEffect(() => {
    if (token) void fetchShelf(token)
  }, [token])
  const request: RequestState<Game[]> =
    token && snapshot.token === token ? snapshot.request : loadingShelf
  return { request, retry }
}

export async function changeShelf(id: number, save: boolean) {
  const token = useAuth.getState().token
  const path = '/shelf/' + id
  const { data } = save
    ? await api.put<Game[]>(path)
    : await api.delete<Game[]>(path)
  if (token === useAuth.getState().token) {
    ++shelfGeneration
    useShelfStore.setState({ token, request: { status: 'data', data } })
  }
}
