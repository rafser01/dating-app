import { UserQuote } from '../../models/user-quote.model'
import { logger } from '../../utils/logger'
import { axios } from '../axios'
import { UpsertUserQuoteRequest } from './user-quote.types'


class UserQuoteService {
  url = '/user_quotes'

  getUserQuotes = async (id?: string): Promise<UserQuote[]> => {
    const { data } = await axios.get(`${this.url}${id? `?user_id=${id}` : ''}`)
    logger.info('Quotes', `for user with ID: ${id}`, data)
    return data.data
  }

  upsertUserQuote = async (quote: UpsertUserQuoteRequest): Promise<UserQuote> => {
    const { data } = await axios.post(this.url, quote)
    return data.data
  }
}

export default new UserQuoteService()
