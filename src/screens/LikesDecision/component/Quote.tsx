import React from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import ProfileAnswerCard from '../../../components/ProfileAnswerCard'
import { getUserQuotes } from '../../../fetchers/user_quotes'
import { TUserQuote } from '../../../fetchers/user_quotes.types'
import { Props } from '../type'

export const Quote: React.FC<Props> = ({ friend, id, setQuoteViewHeight }) => {
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', id],
    () => getUserQuotes(friend.id)
  )

  return (
    <View onLayout={(e) => setQuoteViewHeight(e.nativeEvent.layout.height)}>
      <ProfileAnswerCard
        question={
          userQuotesData?.filter(
            (item) => item.id == (id || userQuotesData[0].id)
          )[0]?.prompt?.text || ''
        }
        answer={userQuotesData?.filter((item) => item.id == id)[0]?.quote || ''}
      />
    </View>
  )
}
