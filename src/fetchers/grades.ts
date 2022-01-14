import { axios, axiosParams } from './axios'
import { URL_GRADES } from './urls'
import { TUpsertGradeResponse, TUpsertGradeRequest } from './grades.types'

export const upsertGrade = async (
  body: TUpsertGradeRequest
): Promise<TUpsertGradeResponse> => {
  const res = await axios.post(URL_GRADES.path(), body, await axiosParams())
  return res.data.data
}
