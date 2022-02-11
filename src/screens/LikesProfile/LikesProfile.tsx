import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { calculateMilesAway } from '../../utils/miles-away'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'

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
  AMPLITUDE_DISLIKE,
  AMPLITUDE_LIKE,
  AMPLITUDE_MATCH,
} from '../../constants/amplitude'

const LikesProfileScreen = ({ route, navigation }: LikesProfileProps) => {
  const { user } = route.params
  const queryClient = useQueryClient()
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        queryClient.invalidateQueries(['UserInterested', user?.id])
        if (response.liked) {
          Amplitude.logEventWithPropertiesAsync(AMPLITUDE_LIKE, {
            location: user.location,
            mode: user.match_mode,
            preference_age_range_low: user.preferences?.min_age,
            preference_age_range_high: user.preferences?.max_age,
            preference_distance: user.preferences?.max_distance,
          })
          if (response.matched_user) {
            const milesAway = authUser
              ? calculateMilesAway(authUser, user)
              : undefined
            Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MATCH, {
              location: user.location,
              profile_age: user.age,
              mode: user.match_mode,
              profile_miles_away: milesAway,
              preference_age_range_low: user.preferences?.min_age,
              preference_age_range_high: user.preferences?.max_age,
              preference_distance: user.preferences?.max_distance,
            })
            navigation.navigate('ITS_A_MATCH_SCREEN', {
              channel_id: response.channel_id,
              matchedUser: response.matched_user,
              from: 'LIKES_SCREEN',
            })
          }
        } else {
          Amplitude.logEventWithPropertiesAsync(AMPLITUDE_DISLIKE, {
            location: user.location,
            preference_age_range_low: null,
            preference_age_range_high: null,
            preference_distance: null,
            mode: user.match_mode,
          })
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
                user={user}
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
