import React, { useState } from 'react'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  RecommendationContextType,
  RecommendationProviderProps,
} from './recommendation.types'
import recommendationService from '../../api/recommendation'
import { User } from '../../models'

const [useRecommendationContext, RecommendationContextProvider] =
  createGenericContext<RecommendationContextType>()

const RecommendationProvider = ({ children }: RecommendationProviderProps) => {
  const [userRecommendations, setUserRecommendations] = useState<
    User[] | undefined
  >()

  const [
    getUserRecommendationsRequest,
    { loading: loadingUserRecommendations },
  ] = useHttp(recommendationService.getUserRecommendations)

  const getUserRecommendations = async () => {
    const data = await getUserRecommendationsRequest('')
    setUserRecommendations(data)
    return data
  }

  const updateUserRecommendations = async (user: User[] | undefined) => {
    setUserRecommendations(user)
  }

  const clearRecommendationContext = () => {
    setUserRecommendations(undefined)
  }

  return (
    <RecommendationContextProvider
      value={{
        userRecommendations,
        getUserRecommendations,
        updateUserRecommendations,
        clearRecommendationContext,
        loadingUserRecommendations,
      }}>
      {children}
    </RecommendationContextProvider>
  )
}

export { useRecommendationContext, RecommendationProvider }
