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
import userQuoteService from '../../api/user-quote'

const [useUserQuoteContext, UserQuoteContextProvider] =
  createGenericContext<UserQuoteContextType>()

const UserQuoteContext = ({ children }: UserQuoteProviderProps) => {
  const [usersQuotes, setUsersQuotes] = useState<Record<string, UserQuote[]>>(
    {}
  )
  const [getUserQuotesRequest, { loading: userQuotesLoading }] = useHttp<
    UserQuote[],
    string | undefined
  >(userQuoteService.getUserQuotes)

  const getUserQuotes = async (id?: string) => {
    try {
      const quotes = await getUserQuotesRequest(id)
      if (id)
        setUsersQuotes(usersQuotes => ({
          ...usersQuotes,
          [id]: quotes,
        }))
      return []
    } catch (err) {
      logger.info('getUserQuotes', err)
      throw err
    }
  }

  return (
    <UserQuoteContextProvider
      value={{
        userQuotesLoading,
        usersQuotes,
        getUserQuotes,
      }}>
      {children}
    </UserQuoteContextProvider>
  )
}

export { useUserQuoteContext, UserQuoteContext }
