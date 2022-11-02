import { TUser } from '../../fetchers/users.types'

export type Props = {
  friend: TUser
  id?: string
  setQuoteViewHeight: (v: number) => void
}
