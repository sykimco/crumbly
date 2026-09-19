import axios from 'axios'
import {
    createAsyncThunk,
    createSlice,
} from '@reduxjs/toolkit'
import { getCurrentUser, login, logout } from './api'
import type {
    LoginRequest,
    LoginResponse,
} from './types'

type AuthStatus =
    | 'checking'
    | 'unauthenticated'
    | 'loading'
    | 'authenticated'

type AuthState = {
    user: LoginResponse | null
    status: AuthStatus
    error: string | null
}

const initialState: AuthState = {
    user: null,
    status: 'checking',
    error: null,
}

export const fetchCurrentUser = createAsyncThunk<
    LoginResponse
>(
    'auth/fetchCurrentUser',
    async () => {
        return await getCurrentUser()
    }
)

export const loginUser = createAsyncThunk<
    LoginResponse,
    LoginRequest,
    { rejectValue: string }
>(
    'auth/login',
    async (request, { rejectWithValue }) => {
        try {
            return await login(request)
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const responseData = error.response?.data as
                    | { detail?: string; message?: string }
                    | undefined

                return rejectWithValue(
                    responseData?.detail ??
                    responseData?.message ??
                    '이메일 또는 비밀번호가 올바르지 않습니다.',
                )
            }

            return rejectWithValue(
                '로그인 중 오류가 발생했습니다.',
            )
        }
    },
)

export const logoutUser = createAsyncThunk<
    void,
    void,
    {rejectValue:string}
>(
    'auth/logout',
    async (_,{rejectWithValue}) => {
        try {
            await logout()
        } catch {
            return rejectWithValue(
                '로그아웃에 실패했습니다.'
            )
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.status = 'authenticated'
                state.user = action.payload
                state.error = null
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'unauthenticated'
                state.user = null
                state.error =
                    action.payload ??
                    '로그인에 실패했습니다.'
            })

            .addCase(logoutUser.fulfilled, (state)=>{
                state.user = null
                state.status = 'unauthenticated'
                state.error = null
            })
            .addCase(logoutUser.rejected, (state,action)=> {
                state.error = action.payload ?? "로그아웃에 실패했습니다."
            })
            .addCase(fetchCurrentUser.pending, (state)=>{
                state.status = 'checking'
                state.error = null
            })
            .addCase(fetchCurrentUser.fulfilled,(state,action)=>{
                state.status = 'authenticated'
                state.error = null
                state.user = action.payload
            })
            .addCase(fetchCurrentUser.rejected, (state)=>{
                state.status = 'unauthenticated'
                state.user = null
                state.error = null
            })
    },
})

export default authSlice.reducer
