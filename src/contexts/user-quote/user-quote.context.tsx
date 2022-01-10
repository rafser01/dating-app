import React from 'react'
import {
  UserQuoteContextType,
  UserQuoteProviderProps,
} from './user-quote.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import { useState } from 'react'
import { logger } from '../../utils/logger'
import { UserQuote } from '../../models/user-quote.model'
import userQuoteService, { UpsertUserQuoteRequest } from '../../api/user-quote'
import { useAuthContext } from '../auth'

const [useUserQuoteContext, UserQuoteContextProvider] =
  createGenericContext<UserQuoteContextType>()

const UserQuoteContext = ({ children }: UserQuoteProviderProps) => {
  const { user } = useAuthContext()
  const [usersQuotes, setUsersQuotes] = useState<Record<string, UserQuote[]>>(
    {}
  )
  const [getUserQuotesRequest, { loading: loadingUserQuotes }] = useHttp<
    UserQuote[],
    string | undefined
  >(userQuoteService.getUserQuotes)
  const [upsertUserQuote] = useHttp(userQuoteService.upsertUserQuote)
  const [loadingUpsertUserQuotes, setLoadingUpsertUserQuotes] = useState(false)

  const upsertUserQuotes = async (quotes: UpsertUserQuoteRequest[]) => {
    const id = user ? user.id : undefined
    setLoadingUpsertUserQuotes(true)
    const promises = quotes.map((quote) => upsertUserQuote(quote))
    try {
      const updatedQuotes = await Promise.all(promises)
      if (id)
        setUsersQuotes((usersQuotes) => ({
          ...usersQuotes,
          [id]: usersQuotes[id]
            ? usersQuotes[id].map(
                (quote) =>
                  updatedQuotes.find(
                    (updated) => updated.order_index === quote.order_index
                  ) || quote
              )
            : updatedQuotes,
        }))
      return updatedQuotes
    } catch (err) {
      logger.info('upsertUserQuotes failed', err)
      throw err
    } finally {
      setLoadingUpsertUserQuotes(false)
    }
  }

  const getUserQuotes = async (_id?: string) => {
    const id = _id ? _id : user ? user.id : undefined
    try {
      const quotes = await getUserQuotesRequest(id)
      if (id)
        setUsersQuotes((usersQuotes) => ({
          ...usersQuotes,
          [id]: quotes,
        }))
      return quotes
    } catch (err) {
      logger.info('getUserQuotes', err)
      throw err
    }
  }

  return (
    <UserQuoteContextProvider
      value={{
        loadingUserQuotes,
        usersQuotes,
        getUserQuotes,
        upsertUserQuotes,
        loadingUpsertUserQuotes,
      }}>
      {children}
    </UserQuoteContextProvider>
  )
}

export function useUserQuotes(id?: string) {
  const { usersQuotes } = useUserQuoteContext()
  return id && usersQuotes[id] ? usersQuotes[id] : []
}

export { useUserQuoteContext, UserQuoteContext }
