export interface ApiResult<T> {
    result: T
    errors: ErrorDto[],
    isSuccess: boolean,
}

export interface ErrorDto {
    errorMessage: string
    errorIssuer: string
    errorType: number
}

export interface MessageDto {
    id: number,
    registrationDate: string,
    body: string,
    response: string,
    sessionId: string,
    sessionTitle: string,
    tags: string[],
}