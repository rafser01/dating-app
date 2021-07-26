import { Prompt } from "./prompt.model";

export type UserQuote = {
  id: string
  order_index: number
  prompt: Prompt
  prompt_id: string
  quote: string
  user_id: string
  created_at: Date
}
