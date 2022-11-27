export interface Matches {
  id: string
  user_ids: string[]
  grades: Grade[]
}

export interface Grade {
  id: string
  user_id: string
  recipient_user_id: string
  match_mode: string
  liked: boolean
  quote_id?: string
  image_id?: string
  comment?: string
}
