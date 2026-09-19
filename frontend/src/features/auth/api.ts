import {http} from '../../shared/api/http'
import type {
    AvailabilityResponse,
    CsrfTokenResponse,
    LoginRequest,
    LoginResponse,
    SignUpRequest,
    SignUpResponse
} from './types'

async function getCsrfToken() {
    const response = await http.get<CsrfTokenResponse>('/api/auth/csrf')
    return response.data
}

export async function signUp(request: SignUpRequest){
    const csrf = await getCsrfToken()

    const response = await http.post<SignUpResponse>(
        '/api/auth/signup',
        request,
        {
            headers: {
                [csrf.headerName]: csrf.token
            }
        }
    )

    return response.data
}

export async function checkEmailAvailability(email: string){
    const response = await http.get<AvailabilityResponse>(
        '/api/auth/email-availability',
        {
            params: {email},
        },
    )

    return response.data
}

export async function checkNicknameAvailability(
    nickname: string
){
    const response = await http.get<AvailabilityResponse>(
        '/api/auth/nickname-availability',
        {
            params: {nickname},
        },
    )
    return response.data
}

export async function login(
    request: LoginRequest
) {
    const csrf = await getCsrfToken()

    const response = await http.post<LoginResponse>(
        '/api/auth/login',
        request,
        {
            headers: {
                [csrf.headerName] : csrf.token,
            },
        },
    )

    return response.data
}

export async function logout() {
    const csrf = await getCsrfToken()

    await http.post(
        '/api/auth/logout',
        null,
        {
            headers: {
                [csrf.headerName]: csrf.token,
            },
        },
    )
}

export async function getCurrentUser() {
    const response = await http.get<LoginResponse>(
        '/api/auth/me',
    )

    return response.data
}
