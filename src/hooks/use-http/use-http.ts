import { useState, useEffect } from 'react'
import { logger } from '../../utils/logger'
import {
  HttpRequest,
  HttpCallback,
  HttpConfig,
  HttpHook,
  HttpError,
  HttpBody,
} from './use-http.types'

function useStartHttp<T extends { data: T }>(
  request: HttpRequest<T>,
  cb: HttpCallback<T>,
  config?: HttpConfig
): HttpHook<T> {
  const [fetchApi, loading] = useHttp<T>(request, cb, config)

  useEffect(() => {
    fetchApi()
  }, [])

  return [fetchApi, loading]
}

export function useHttp<T extends { data: T }>(
  request: HttpRequest<T>,
  cb?: HttpCallback<T>,
  config?: HttpConfig
): HttpHook<T> {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<HttpError | null>(null)
  const [response, setResponse] = useState<T | null>(null)
  // const { logout } = useContext(AuthContext)
  logger.log('Config: ', config)

  async function fetchApi(body?: HttpBody): Promise<[T | null, HttpError | null]> {
    setLoading(true)
    let error: HttpError | null = null
    let data: T | null = null
    try {
      const response = await request(body)
      data = response.data? response.data : response as T
      setResponse(data)
      setError(null)
      if (cb) cb(data as T)
      return [data, error]
    } catch (err) {
      if (err.response.data) {
        error = new HttpError(
          err.response.status,
          err.response.data.message || err.response.data.error
        )
      } else error = err
      if (error) {
        setError(error)
        setResponse(null)
      }
      // if (error && error.status === 401) logout()
      if (cb) cb({} as T, error as HttpError)
      return [null, error]
    } finally {
      setLoading(false)      
    }
  }

  return [fetchApi, { loading, data: response, error }]
}

export default useStartHttp
