import { ReactNode } from 'react'
import { UserQuote } from '../../models/user-quote.model'

export type UserQuoteContextType = {
  usersQuotes: Record<string, UserQuote[]>
  getUserQuotes: (id?: string) => Promise<UserQuote[]>
  userQuotesLoading: boolean
}

export type UserQuoteProviderProps = {
  children: ReactNode
}
