import React, { useEffect } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { useDispatch } from 'react-redux'

import { useSelector } from 'react-redux'
import ProfileAnswerCard from '../../../components/ProfileAnswerCard'
import { getUserQuotes } from '../../../fetchers/user_quotes'
import { TUserQuote } from '../../../fetchers/user_quotes.types'

import { AppDispatch, RootState } from '../../../store'
import { updateFriendQuotes } from '../../../store/likes'
import { Props } from '../type'

export const Quote: React.FC<Props> = ({ id, source, isAnimate, friend }) => {
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
    queryKey: [`UserQuotes${friend?.id}`],
    queryFn: () => getUserQuotes(friend.id),
  })
  const dispatch = useDispatch<AppDispatch>()
  const { friendQuotes } = useSelector((state: RootState) => state.likes)

  useEffect(() => {
    if (userQuotesData && userQuotesData?.length) {
      dispatch(updateFriendQuotes(userQuotesData))
    }
  }, [userQuotesData])

  return (
    <View>
      <ProfileAnswerCard
        source={source}
        question={
          friendQuotes?.filter(
            (item) => item.id == (id || friendQuotes[0].id)
          )[0]?.prompt?.text || ''
        }
        answer={friendQuotes?.filter((item) => item.id == id)[0]?.quote || ''}
        isAnimate={isAnimate}
      />
    </View>
  )
}
