import { axios } from './axios'
import {
  URL_GRADES,
  URL_REPORT_OR_UNMATCH_USER,
  URL_REPORT_REASONS,
} from './urls'
import {
  TUpsertGradeResponse,
  TUpsertGradeRequest,
  TReportOrUnmatchUserResponse,
  TReportOrUnmatchUserRequest,
  TReportReasons,
} from './grades.types'

export const upsertGrade = async (
  body: TUpsertGradeRequest
): Promise<TUpsertGradeResponse> => {
  const res = await axios.post(URL_GRADES.path(), body)
  return res.data.data
}

export const reportOrUnmatchUser = async (
  body: TReportOrUnmatchUserRequest
): Promise<TReportOrUnmatchUserResponse> => {
  const res = await axios.post(URL_REPORT_OR_UNMATCH_USER.path(), body)
  return res.data.data
}
export const getReportReasons = async (): Promise<TReportReasons> => {
  return await (
    await axios.get(URL_REPORT_REASONS.path())
  ).data
}
