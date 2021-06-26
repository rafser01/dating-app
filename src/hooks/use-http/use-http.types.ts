export type HttpBody = Record<string, unknown>
export type HttpHook<T> = [
  (body?: HttpBody) => Promise<[T | null, HttpError | null]>,
  {
    loading: boolean
    data: T | null
    error: HttpError | null
  }
]
export type HttpConfig = Record<string, unknown>
export type HttpRequest<T> = (body?: HttpBody) => Promise<{ data: T } | T>
export type HttpCallback<T> = (data: T, error?: HttpError) => void
export class HttpError {
  status: number
  message: string

  constructor(status: number, message: string) {
    this.status = status
    this.message = message
  }
}
