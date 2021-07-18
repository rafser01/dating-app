export type UserQuote = {
  id: string,
  created_at: Date,
  order_index: number,
  prompt: {
    category: string
    created_at: Date
    id: string
    text: string
  },
  prompt_id: string,
  quote: string,
  user_id: string
}
