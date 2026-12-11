import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api, { apiError } from '../../api/client'

function readSavedAuth() {
  try { return JSON.parse(localStorage.getItem('auth')) || { token: null, user: null } } catch { return { token: null, user: null } }
}

const savedAuth = readSavedAuth()

export const register = createAsyncThunk('auth/register', async (form, { rejectWithValue }) => {
  try { return (await api.post('/auth/register', form)).data.data.user } catch (error) { return rejectWithValue(apiError(error)) }
})

export const login = createAsyncThunk('auth/login', async (form, { rejectWithValue }) => {
  try { return (await api.post('/auth/login', form)).data.data } catch (error) { return rejectWithValue(apiError(error)) }
})

export const oauthLogin = createAsyncThunk('auth/oauthLogin', async (token, { rejectWithValue }) => {
  try {
    const response = await api.post('/auth/oauth', null, { headers: { Authorization: `Bearer ${token}` } })
    return { token, user: response.data.data.user }
  } catch (error) { return rejectWithValue(apiError(error)) }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: savedAuth.token, user: savedAuth.user, loading: false, error: '' },
  reducers: {
    logout(state) {
      state.token = null
      state.user = null
      state.error = ''
      localStorage.removeItem('auth')
    },
    clearAuthError(state) { state.error = '' },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => { state.loading = true; state.error = '' })
      .addCase(register.fulfilled, (state) => { state.loading = false })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(login.pending, (state) => { state.loading = true; state.error = '' })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem('auth', JSON.stringify(action.payload))
      })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(oauthLogin.pending, (state) => { state.loading = true; state.error = '' })
      .addCase(oauthLogin.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem('auth', JSON.stringify(action.payload))
      })
      .addCase(oauthLogin.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  },
})

export const { logout, clearAuthError } = authSlice.actions
export default authSlice.reducer
