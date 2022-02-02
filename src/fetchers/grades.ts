import { axios, axiosParams } from './axios'
import { URL_GRADES, URL_REPORT_OR_UNMATCH_USER } from './urls'
import {
  TUpsertGradeResponse,
  TUpsertGradeRequest,
  TReportOrUnmatchUserResponse,
  TReportOrUnmatchUserRequest,
} from './grades.types'

export const upsertGrade = async (
  body: TUpsertGradeRequest
): Promise<TUpsertGradeResponse> => {
  const res = await axios.post(URL_GRADES.path(), body, await axiosParams())
  return res.data.data
}

export const reportOrUnmatchUser = async (
  body: TReportOrUnmatchUserRequest
): Promise<TReportOrUnmatchUserResponse> => {
  const res = await axios.post(
    URL_REPORT_OR_UNMATCH_USER.path(),
    body,
    await axiosParams()
  )
  return res.data.data
}
