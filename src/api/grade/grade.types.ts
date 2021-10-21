import { User } from '../../models'

export type UpsertGradeRequest = {
  recipient_user_id: string
  liked: boolean
}

export type UpsertGradeResponse = {
  id: string
  liked: boolean
  recipient_user_id: string
  user_id: string
  created_at: string
  channel_id: string
  matched_user?: User
  msg?: string
}
