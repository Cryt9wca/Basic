import { configureStore } from '@reduxjs/toolkit'
import catalog, { loadCatalog } from './catalog'
import cart from './cart'

export const store = configureStore({ reducer: { catalog, cart } })
store.subscribe(() => {
  try {
    localStorage.setItem('garden-cart', JSON.stringify(store.getState().cart))
  } catch {
    console.warn('Cart storage unavailable')
  }
})
store.dispatch(loadCatalog())
