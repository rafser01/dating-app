import React from 'react'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import { GradeContextType, GradeProviderProps } from './grade.types'
import gradeService from '../../api/grade'

const [useGradeContext, GradeContextProvider] =
  createGenericContext<GradeContextType>()

const GradeProvider = ({ children }: GradeProviderProps) => {
  const [upsertGrade, { loading: loadingUpsertGrade }] = useHttp(
    gradeService.upsertGrade
  )

  return (
    <GradeContextProvider value={{ upsertGrade, loadingUpsertGrade }}>
      {children}
    </GradeContextProvider>
  )
}

export { useGradeContext, GradeProvider }
