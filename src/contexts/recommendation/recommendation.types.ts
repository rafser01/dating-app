import { ReactNode } from 'react'
import { User } from '../../models'

export type RecommendationContextType = {
  userRecommendations?: User[]
  getUserRecommendations: () => Promise<User[]>
  loadingUserRecommendations: boolean
}

export type RecommendationProviderProps = {
  children: ReactNode
}
