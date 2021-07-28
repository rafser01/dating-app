import { User } from './user.model'

export type Conversation = {
  blocked: boolean
  closed: boolean
  created_at: string
  id: string
  users: User[]
}
