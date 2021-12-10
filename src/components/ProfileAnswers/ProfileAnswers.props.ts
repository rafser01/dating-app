import { UpsertUserQuoteRequest } from '../../api/user-quote'
import { Prompt } from '../../models/prompt.model'
import { UserQuote } from '../../models/user-quote.model'

export type ProfileAnswersQuote = {
  order_index: number
  prompt?: Prompt | null
  quote: string
  remote?: boolean
  
}
export interface ProfileAnswersProps {
  quotesQuantity?: number
  showRequired?: boolean
  initialQuotes?: UserQuote[]
  onUserQuotesChange?: (answers: UpsertUserQuoteRequest[]) => void
  onDisabled?: (isDisabled: boolean) => void
}
