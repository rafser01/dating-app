import { UserQuote } from '../../models/user-quote.model'
import { axios } from '../axios'
import { UpsertUserQuoteRequest } from './user-quote.types'

class UserQuoteService {
  private url = '/user_quotes'

  getUserQuotes = async (id?: string): Promise<UserQuote[]> => {
    const { data } = await axios.get(`${this.url}${id ? `?user_id=${id}` : ''}`)
    return data.data
  }

  upsertUserQuote = async (
    quote: UpsertUserQuoteRequest
  ): Promise<UserQuote> => {
    try {
      const { data } = await axios.post(this.url, quote)
      return data.data
    } catch (err) {
      console.log('errr2: ', err)
      throw err
    }
  }
}

export default new UserQuoteService()
