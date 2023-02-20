import React from 'react'
import { View } from 'react-native'

import { useSelector } from 'react-redux'
import ProfileAnswerCard from '../../../components/ProfileAnswerCard'

import { RootState } from '../../../store'
import { Props } from '../type'

export const Quote: React.FC<Props> = ({ id, source }) => {
  const { friendQuotes } = useSelector((state: RootState) => state.likes)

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
      />
    </View>
  )
}
