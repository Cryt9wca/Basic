import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { request } from '../api'

export const loadCatalog = createAsyncThunk('catalog/load', async () => {
  const [categories, products] = await Promise.all([
    request('/categories/all'),
    request('/products/all'),
  ])
  return { categories, products }
})

const catalog = createSlice({
  name: 'catalog',
  initialState: { categories: [], products: [], status: 'loading' },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadCatalog.pending, (state) => {
      state.status = 'loading'
    })
    builder.addCase(loadCatalog.fulfilled, (_, action) => ({
      ...action.payload,
      status: 'ready',
    }))
    builder.addCase(loadCatalog.rejected, (state) => {
      state.status = 'error'
    })
  },
})

export default catalog.reducer
