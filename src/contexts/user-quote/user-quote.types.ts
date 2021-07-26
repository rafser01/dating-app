import { ReactNode } from 'react'
import { UpsertUserQuoteRequest } from '../../api/user-quote'
import { UserQuote } from '../../models/user-quote.model'

export type UserQuoteContextType = {
  usersQuotes: Record<string, UserQuote[]>
  getUserQuotes: (id?: string) => Promise<UserQuote[]>
  loadingUserQuotes: boolean
  upsertUserQuotes: (quotes: UpsertUserQuoteRequest[]) => Promise<UserQuote[]>
  loadingUpsertUserQuotes: boolean
}

export type UserQuoteProviderProps = {
  children: ReactNode
}
