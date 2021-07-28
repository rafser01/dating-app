export type Message = {
  message: string
  message_id: string
  silent: boolean
  user: {
    user_id: string
    nickname: string
  }
}
