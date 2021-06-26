import {useState, useEffect, useContext} from 'react'
// import { AuthContext } from '../../contexts/auth/auth.context'
import {
  HttpRequest,
  HttpCallback,
  HttpConfig,
  HttpHook,
  HttpError,
} from './use-http.types'

function useStartHttp<T>(
  request: HttpRequest<T>,
  cb: HttpCallback<T>,
  config?: HttpConfig<T>,
): HttpHook<T> {
  const [fetchApi, loading] = useHttp<T>(request, cb, config)

  useEffect(() => {
    fetchApi()
  }, [])

  return [fetchApi, loading]
}

export function useHttp<T>(
  request: HttpRequest<T>,
  cb?: HttpCallback<T>,
  config?: HttpConfig<T>,
): HttpHook<T> {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<HttpError | null>(null)
  const [response, setResponse] = useState<T | null>(null)
  // const { logout } = useContext(AuthContext)

  async function fetchApi(body?: any): Promise<[T | null, HttpError | null]> {
    setLoading(true)
    let err: HttpError | null = null
    let data: T | null = null
    try {
      const response: any = await request(body)
      if(response.data) {
        data = response.data;
      } else {
        data = response;
      }
    } catch (_err) {
      if(_err.response.data) err = new HttpError(_err.response.status, _err.response.data.message || _err.response.data.error)
      else err = _err
    } finally {
      setLoading(false)
      if(err && err.status === 401) {
        // logout()
        return [null, err];
      }
      if (err) {
        setError(err)
        setResponse(null)
        if(cb) cb({} as T, err)
      } else {
        setError(null)
        setResponse(data)
        if(cb) cb(data as T)
      }
      return [data, err];
    }
  }

  return [fetchApi, {loading, data: response, error}]
}

export default useStartHttp