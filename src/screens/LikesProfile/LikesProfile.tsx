import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation, useQueryClient } from 'react-query'

import { upsertGrade } from '../../fetchers/grades'
import {
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../fetchers/grades.types'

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
import messageHandler from '../../utils/message-handler'
import {
  AMPLITUDE_LIKE_EVENT,
  AMPLITUDE_MATCH_EVENT,
  AMPLITUDE_CONVERSATION_EVENT,
} from '../../constants/amplitude'
import * as Amplitude from 'expo-analytics-amplitude'

const LikesProfileScreen = ({ route, navigation }: LikesProfileProps) => {
  const { user } = route.params
  const queryClient = useQueryClient()

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        queryClient.invalidateQueries(['UserInterested', user?.id])
        if (response.liked) {
          Amplitude.logEventWithPropertiesAsync(AMPLITUDE_LIKE_EVENT, {
            whoLiked: user,
          })
          if (response.matched_user) {
            Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MATCH_EVENT, {
              whoLiked: user,
              matchedUser: response.matched_user,
            })
            Amplitude.logEventWithPropertiesAsync(
              AMPLITUDE_CONVERSATION_EVENT,
              {
                creator: user,
                recipient: response.matched_user,
              }
            )
            navigation.navigate('ITS_A_MATCH_SCREEN', {
              channel_id: response.channel_id,
              matchedUser: response.matched_user,
              from: 'LIKES_SCREEN',
            })
          }
        } else {
          navigation.goBack()
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        if (err.response.data?.msg === 'Out of likes') {
          navigation.navigate('OUT_OF_LIKES_SCREEN')
        } else {
          messageHandler.danger(JSON.stringify(err.response.data), false)
        }
      },
    }
  )

  const handleAction = async (isLike: boolean) => {
    await mutateUpsertGrade({
      recipient_user_id: user.id,
      liked: isLike,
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
