import { axios } from './axios'
import { URL_USER_QUOTES } from './urls'
import { TUserQuote, TUpsertUserQuoteRequest } from './user_quotes.types'

export const getUserQuotes = async (id?: string): Promise<TUserQuote[]> => {
  const res = await axios.get(
    URL_USER_QUOTES.path({ queryParams: { user_id: id } })
  )
  return res?.data?.data || []
}

export const upsertUserQuote = async (
  quote: TUpsertUserQuoteRequest
): Promise<TUserQuote> => {
  const res = await axios.post(URL_USER_QUOTES.path(), quote)
  return res?.data?.data
}
