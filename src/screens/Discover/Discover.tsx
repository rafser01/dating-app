import React, { useState, useEffect } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'

import {
  DiscoverContainer,
  DiscoverDislikeContainer,
  DiscoverEmptyContainer,
  DiscoverPreference,
  DiscoverPreferenceIcon,
  DiscoverProfileContainer,
} from './Discover.styled'

import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'
import { ScrollView } from 'react-native-gesture-handler'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import ClapIcon from '../../assets/icons/clap-symbol.png'
import HeartIcon from '../../assets/icons/heart.png'
import { useAuthContext } from '../../contexts/auth'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useUserContext } from '../../contexts/user'
import { SCREEN_HEIGHT } from '../../constants/layout'
import DiscoverProfile from '../../components/DiscoverProfile'
import TimeoutModal from '../../components/TimeoutModal'
import { useGradeContext } from '../../contexts/grade'
import messageHandler from '../../utils/message-handler'
import { User } from '../../models'
import { useConversationContext } from '../../contexts/conversation'
import DiscoverHeader from '../../navigation/components/DiscoverHeader'
import PreferenceIcon from '../../assets/icons/preference.png'
import { AMPLITUDE_LIKE_EVENT } from '../../constants/amplitude'
import * as Amplitude from 'expo-analytics-amplitude'
import { UpsertGradeResponse } from '../../api/grade'
import { DiscoverProps } from '.'

const DiscoverScreen = ({ navigation }: DiscoverProps) => {
  const { user } = useAuthContext()
  const { getConversations, conversations } = useConversationContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [likeModalVisible, setLikeModalVisible] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)
  const {
    getUserPreference,
    userPreference,
    showPreferenceModal,
    setShowModal,
  } = useUserContext()

  const {
    userRecommendations,
    getUserRecommendations,
    updateUserRecommendations,
  } = useRecommendationContext()

  const { upsertGrade } = useGradeContext()

  useEffect(() => {
    const refetchData = navigation.addListener('focus', async () => {
      if (user) {
        const { latitude, longitude } = user
        if (!latitude && !longitude) {
          setIsLocationEnabled(false)
        } else {
          setIsLocationEnabled(true)
        }
      } else {
        (async () => {
          setIsLocationEnabled(
            await PermissionHandler.requestLocationPermission()
          )
        })()
      }
      (async () => {
        if (!userPreference) {
          await getUserPreference()
        }
      })()
      ;(async () => {
        if (!userRecommendations) {
          await getUserRecommendations()
        }
      })()
      if (!conversations || conversations.length === 0) {
        (async () => {
          await getConversations()
        })()
      }
    })
    return refetchData
  }, [navigation])

  // useEffect(() => {
  //   if (user) {
  //     const { latitude, longitude } = user
  //     if (!latitude && !longitude) {
  //       setIsLocationEnabled(false)
  //     } else {
  //       setIsLocationEnabled(true)
  //     }
  //   } else {
  //     (async () => {
  //       setIsLocationEnabled(
  //         await PermissionHandler.requestLocationPermission()
  //       )
  //     })()
  //   }
  //   (async () => {
  //     if (!userPreference) {
  //       await getUserPreference()
  //     }
  //   })()
  //   ;(async () => {
  //     if (!userRecommendations) {
  //       await getUserRecommendations()
  //     }
  //   })()
  //   if (!conversations || conversations.length === 0) {
  //     (async () => {
  //       await getConversations()
  //     })()
  //   }
  // }, [])

  const handlePreferencesPopup = () => {
    setShowModal(!showPreferenceModal)
  }

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollSensitivity = 4 / 3
    const offset = e.nativeEvent.contentOffset.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT
    setScrolled(scrolledPercent > 4 ? true : false)
  }

  const handleLike = async (userId: string) => {
    if (userRecommendations && userRecommendations.length > 0) {
      const recommendations: User[] = [...userRecommendations]
      const newUserRecommendations = recommendations.filter(
        recommendation => recommendation.id !== userId
      )
      await upsertGrade({
        recipient_user_id: userId,
        liked: true,
      })
        .then(async (response: UpsertGradeResponse) => {
          Amplitude.logEventAsync(AMPLITUDE_LIKE_EVENT)
          updateUserRecommendations(newUserRecommendations)
          if (response.matched_user) {
            await getConversations()
            navigation.navigate('ITS_A_MATCH_SCREEN', {
              matchedUser: response.matched_user,
            })
          }
        })
        .catch(err => {
          messageHandler.danger(err.message, false)
        })
    }
  }

  const handleDislike = async () => {
    if (userRecommendations && userRecommendations.length > 0) {
      const recommendations: User[] = [...userRecommendations]
      const currentUser = userRecommendations[0]
      const newUserRecommendations = recommendations.filter(
        recommendation => recommendation.id !== currentUser.id
      )
      await upsertGrade({
        recipient_user_id: currentUser.id,
        liked: false,
      })
        .then(() => updateUserRecommendations(newUserRecommendations))
        .catch(err => {
          messageHandler.danger(err.message, false)
        })
    }
  }

  return (
    <DiscoverContainer>
      <DiscoverHeader
        title="Discover"
        remove={
          userRecommendations && userRecommendations.length > 0 ? true : false
        }
        scrolled={scrolled}
        name={
          userRecommendations &&
          userRecommendations[0] &&
          userRecommendations[0].first_name
        }
        renderIcon={
          <DiscoverPreference onPress={() => setShowModal(true)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={20}
        onScroll={onScroll}>
        <DiscoverContent>
          {user && user.match_mode && (
            <TimeoutModal
              icon={user.match_mode === 'FRIENDS' ? ClapIcon : HeartIcon}
              width={user.match_mode === 'FRIENDS' ? 60 : 77}
              height={70}
              ms={500}
              visible={likeModalVisible}
              onClose={() => setLikeModalVisible(false)}
            />
          )}

          {!userRecommendations || userRecommendations?.length === 0 ? (
            <DiscoverEmptyContainer>
              <DiscoverEmptyState
                isLocationEnabled={isLocationEnabled}
                onPreferencePopup={handlePreferencesPopup}
              />
            </DiscoverEmptyContainer>
          ) : (
            <DiscoverProfileContainer>
              <DiscoverProfile
                userId={userRecommendations[0].id}
                onPressLike={() => {
                  handleLike(userRecommendations[0].id)
                }}
              />
            </DiscoverProfileContainer>
          )}
        </DiscoverContent>
      </ScrollView>
      {userRecommendations && userRecommendations.length > 0 && (
        <DiscoverDislikeContainer>
          <RoundButton
            image={DislikeIcon}
            size={35}
            imageSize={35}
            shadowBackground
            onPress={handleDislike}
          />
        </DiscoverDislikeContainer>
      )}
      <PreferenceModal
        userPreference={userPreference}
        visible={showPreferenceModal}
        onHandleModal={() => {
          setShowModal(!showPreferenceModal)
        }}
      />
    </DiscoverContainer>
  )
}

export default DiscoverScreen
