import { TUser } from './users.types'

export type TUpsertGradeRequest = {
  recipient_user_id: string
  liked: boolean
  reported?: boolean
  quote_id?: string
  image_id?: string
  source: 'discover' | 'likes'
  comment?: string
  super_like?: boolean
  message?: string
  isMatch?: boolean
}

export type TUpsertGradeResponse = {
  id: string
  recipient_user_id: string
  user_id: string
  liked: boolean
  reported?: boolean
  created_at: string
  channel_id: string
  matched_user?: TUser
  msg?: string
}

export type TReportOrUnmatchUserRequest = {
  user_id: string
  unmatched?: boolean
  reported?: boolean
  report_reason_id?: string
  report_text?: string
  blocked?: boolean
}

export type TReportOrUnmatchUserResponse = {
  unmatched?: boolean
  reported?: boolean
}

export interface TReportReasons {
  data: [
    {
      id: string
      text: string
    }
  ]
}
