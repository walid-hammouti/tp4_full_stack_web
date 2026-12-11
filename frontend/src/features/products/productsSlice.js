import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api, { apiError } from '../../api/client'

export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
  try { return (await api.get('/products')).data.data.products } catch (error) { return rejectWithValue(apiError(error)) }
})
export const fetchProduct = createAsyncThunk('products/fetchOne', async (id, { rejectWithValue }) => {
  try { return (await api.get(`/products/${id}`)).data.data.product } catch (error) { return rejectWithValue(apiError(error)) }
})
export const saveProduct = createAsyncThunk('products/save', async ({ id, product }, { rejectWithValue }) => {
  try {
    const response = id ? await api.put(`/products/${id}`, product) : await api.post('/products', product)
    return response.data.data.product
  } catch (error) { return rejectWithValue(apiError(error)) }
})
export const removeProduct = createAsyncThunk('products/remove', async (id, { rejectWithValue }) => {
  try { await api.delete(`/products/${id}`); return id } catch (error) { return rejectWithValue(apiError(error)) }
})

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], selected: null, loading: false, saving: false, error: '' },
  reducers: { clearProductError(state) { state.error = '' } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = '' })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.items = action.payload })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(fetchProduct.pending, (state) => { state.loading = true; state.error = ''; state.selected = null })
      .addCase(fetchProduct.fulfilled, (state, action) => { state.loading = false; state.selected = action.payload })
      .addCase(fetchProduct.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(saveProduct.pending, (state) => { state.saving = true; state.error = '' })
      .addCase(saveProduct.fulfilled, (state, action) => {
        state.saving = false
        const index = state.items.findIndex((item) => item._id === action.payload._id)
        if (index >= 0) state.items[index] = action.payload
        else state.items.unshift(action.payload)
      })
      .addCase(saveProduct.rejected, (state, action) => { state.saving = false; state.error = action.payload })
      .addCase(removeProduct.fulfilled, (state, action) => { state.items = state.items.filter((item) => item._id !== action.payload) })
      .addCase(removeProduct.rejected, (state, action) => { state.error = action.payload })
  },
})

export const { clearProductError } = productsSlice.actions
export default productsSlice.reducer
