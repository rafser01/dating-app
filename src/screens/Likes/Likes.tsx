import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text } from '../../components'

import { LikesContainer } from './Likes.styled'

const LikesScreen = () => {
  return (
    <SafeAreaView>
      <LikesContainer>
        <Text size={34} style={{ marginBottom: 30, marginTop: -20 }}>
          Settings
        </Text>
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
