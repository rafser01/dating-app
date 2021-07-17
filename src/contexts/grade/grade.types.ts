import { ReactNode } from 'react'
import { UpsertGradeRequest, UpsertGradeResponse } from '../../api/grade'

export type GradeContextType = {
  upsertGrade: (body: UpsertGradeRequest) => Promise<UpsertGradeResponse>
  loadingUpsertGrade: boolean
  
} 

export type GradeProviderProps = {
  children: ReactNode
}
