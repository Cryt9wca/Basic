import { createSlice } from '@reduxjs/toolkit'
import { loadCatalog } from './catalog'

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem('garden-cart'))
    if (Array.isArray(data))
      return data.filter(
        (item) =>
          Number.isInteger(item?.id) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0,
      )
  } catch {}
  return []
}

const cart = createSlice({
  name: 'cart',
  initialState: readCart(),
  reducers: {
    addItem(state, { payload }) {
      const item = state.find((row) => row.id === payload.id)
      if (item) item.quantity += payload.quantity
      else state.push(payload)
    },
    setQuantity(state, { payload }) {
      const item = state.find((row) => row.id === payload.id)
      if (item) item.quantity = payload.quantity
    },
    removeItem(state, { payload }) {
      return state.filter((item) => item.id !== payload)
    },
    completeOrder(state, { payload }) {
      return state
        .map((item) => {
          const ordered = payload.find((row) => row.id === item.id)
          return ordered
            ? { ...item, quantity: item.quantity - ordered.quantity }
            : item
        })
        .filter((item) => item.quantity > 0)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadCatalog.fulfilled, (state, { payload }) =>
      state.filter((row) =>
        payload.products.some((product) => product.id === row.id),
      ),
    )
  },
})

export const { addItem, setQuantity, removeItem, completeOrder } = cart.actions
export default cart.reducer
