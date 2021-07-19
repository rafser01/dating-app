import { UserQuote } from '../../models/user-quote.model'
import { axios } from '../axios'


class UserQuoteService {
  url = '/user_quotes'

  getUserQuotes = async (id?: string): Promise<UserQuote[]> => {
    const { data } = await axios.get(`${this.url}${id? `?user_id=${id}` : ''}`)
    return data.data
  }
}

export default new UserQuoteService()
