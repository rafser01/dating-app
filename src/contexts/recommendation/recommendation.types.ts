import { ReactNode } from 'react'
import { User } from '../../models'

export type RecommendationContextType = {
  userRecommendations?: User[]
  getUserRecommendations: () => Promise<User[]>
  updateUserRecommendations: (user: User[] | undefined) => void
  clearRecommendationContext: () => void
  loadingUserRecommendations: boolean
}

export type RecommendationProviderProps = {
  children: ReactNode
}
