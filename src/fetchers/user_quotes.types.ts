import { TPrompt } from './prompts.types'

export type TUserQuote = {
  id: string
  order_index: number
  prompt: TPrompt
  prompt_id: string
  quote: string
  user_id: string
  created_at: Date
}

export type TUpsertUserQuoteRequest = {
  order_index: number
  prompt_id: string
  quote: string
}

export type TProfileAnswersQuote = {
  order_index: number
  prompt?: TPrompt | null
  quote: string
  remote?: boolean
}
