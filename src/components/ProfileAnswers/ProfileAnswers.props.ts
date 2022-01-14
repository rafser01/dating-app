import {
  TUserQuote,
  TUpsertUserQuoteRequest,
} from '../../fetchers/user_quotes.types'

export interface ProfileAnswersProps {
  quotesQuantity?: number
  showRequired?: boolean
  answers?: TUserQuote[]
  onUserQuotesChange?: (answer: TUpsertUserQuoteRequest) => void
  onDisabled?: (isDisabled: boolean) => void
}
