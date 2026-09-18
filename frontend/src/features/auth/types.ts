export type SignUpRequest = {
    name: string
    nickname: string
    email: string
    password: string
    passwordConfirm: string
    requiredAgreement: boolean
    marketingAgreement: boolean
}

export type SignUpResponse = {
    userId: number
    email: string
    nickname: string
}

export type CsrfTokenResponse = {
    headerName: string
    parameterName: string
    token: string
}

export type AvailabilityResponse = {
    available: boolean
}
