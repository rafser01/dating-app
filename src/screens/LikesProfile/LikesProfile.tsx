import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { calculateMilesAway } from '../../utils/miles-away'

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
import { AMPLITUDE_MATCH } from '../../constants/amplitude'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import { getConversationsThunk } from '../../store/matches'

const LikesProfileScreen = ({ route, navigation }: LikesProfileProps) => {
  const { user } = route.params
  const queryClient = useQueryClient()
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        queryClient.invalidateQueries(['UserInterested', authUser?.id])
        queryClient.invalidateQueries(['Counters'])
        dispatch(getConversationsThunk())

        if (response.liked) {
          if (response.matched_user) {
            queryClient.invalidateQueries(['Counters'])

            const milesAway = authUser
              ? calculateMilesAway(authUser, user)
              : undefined

            await Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MATCH, {
              location: user.location,
              profile_age: user.age,
              mode: user.match_mode,
              profile_miles_away: milesAway,
              preference_age_range_low: user.preferences?.min_age,
              preference_age_range_high: user.preferences?.max_age,
              preference_distance: user.preferences?.max_distance,
            })

            navigation.navigate('ITS_A_MATCH_SCREEN', {
              channelUrl: response.channel_id,
              conversationUser: response.matched_user,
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
        }
      },
    }
  )

  const handleAction = async (isLike: boolean) => {
    mutateUpsertGrade({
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
            size={25}
            imageSize={25}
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
