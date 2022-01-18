import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LikesProfileProps } from '.'
import DiscoverProfile from '../../components/DiscoverProfile'
import RoundButton from '../../components/RoundButton'
import { DiscoverDislikeContainer } from '../Discover/Discover.styled'
import DislikeIcon from '../../assets/icons/dislike.png'
import {
  LikesProfileBackContainer,
  LikesProfileContainer,
  LikesProfileDiscoverContainer,
} from './LikesProfile.styled'
import { useGradeContext } from '../../contexts/grade'
import messageHandler from '../../utils/message-handler'
import { useUserContext } from '../../contexts/user'
import { UpsertGradeResponse } from '../../api/grade'
import { AMPLITUDE_LIKE_EVENT } from '../../constants/amplitude'
import * as Amplitude from 'expo-analytics-amplitude'

const LikesProfileScreen = ({ route, navigation }: LikesProfileProps) => {
  const { user } = route.params
  const { interestedUsers, updateInterestedUser } = useUserContext()
  const { upsertGrade } = useGradeContext()

  const handleAction = async (isLike: boolean) => {
    const interestedList = [...interestedUsers]
    const newList = interestedList.filter(
      (interestedUser) => interestedUser.id !== user.id
    )
    await upsertGrade({
      recipient_user_id: user.id,
      liked: isLike,
    })
      .then(async (response: UpsertGradeResponse) => {
        if (response.msg === 'Out of likes') {
          // console.log('error liking user: ', response.msg)
          //User daily no of likes updated from 8 to 1000 from backend.
          navigation.navigate('OUT_OF_LIKES_SCREEN')
        }
        if (isLike) {
          Amplitude.logEventAsync(AMPLITUDE_LIKE_EVENT)
          updateInterestedUser(newList)
          if (response.matched_user) {
            navigation.navigate('ITS_A_MATCH_SCREEN', {
              channel_id: response.channel_id,
              matchedUser: response.matched_user,
              from: 'LIKES_SCREEN',
            })
          }
        } else {
          navigation.goBack()
          updateInterestedUser(newList)
        }
      })
      .catch((err) => {
        if (err.status === 400) {
          // console.log('error liking user: ', err)
          messageHandler.danger(err.message, false)
          // navigation.navigate('OUT_OF_LIKES_SCREEN')
        } else {
          messageHandler.danger(err.message, false)
        }
      })
  }

  return (
    <SafeAreaView>
      <LikesProfileContainer>
        <LikesProfileBackContainer>
          <IconButton
            icon="chevron-left"
            size={28}
            onPress={() => navigation.goBack()}
          />
        </LikesProfileBackContainer>
        <ScrollView>
          {user && (
            <LikesProfileDiscoverContainer>
              <DiscoverProfile
                userId={user.id}
                onPressLike={() => handleAction(true)}
              />
            </LikesProfileDiscoverContainer>
          )}
        </ScrollView>
        <DiscoverDislikeContainer>
          <RoundButton
            image={DislikeIcon}
            size={35}
            imageSize={35}
            shadowBackground
            onPress={() => {
              handleAction(false)
            }}
          />
        </DiscoverDislikeContainer>
      </LikesProfileContainer>
    </SafeAreaView>
  )
}

export default LikesProfileScreen
