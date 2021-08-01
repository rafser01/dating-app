import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import {
  DiscoverContainer,
  DiscoverDislikeContainer,
  DiscoverPreference,
  DiscoverPreferenceIcon,
} from './Discover.styled'
import PreferenceIcon from '../../assets/icons/preference.png'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'
import { FlatList, ScrollView } from 'react-native-gesture-handler'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import ClapIcon from '../../assets/icons/clap-symbol.png'
import HeartIcon from '../../assets/icons/heart.png'
import { useAuthContext } from '../../contexts/auth'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useUserContext } from '../../contexts/user'
import DiscoverProfile from '../../components/DiscoverProfile'
import TimeoutModal from '../../components/TimeoutModal'
import { useGradeContext } from '../../contexts/grade'
import messageHandler from '../../utils/message-handler'
import { User } from '../../models'
import { useConversationContext } from '../../contexts/conversation'

const DiscoverScreen = () => {
  const { user } = useAuthContext()
  const { getConversations, conversations } = useConversationContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [visible, setVisible] = useState<boolean>(false)
  const [likeModalVisible, setLikeModalVisible] = useState<boolean>(false)
  const { getUserPreference, userPreference } = useUserContext()
  const {
    userRecommendations,
    getUserRecommendations,
    updateUserRecommendations,
  } = useRecommendationContext()

  const { upsertGrade } = useGradeContext()

  useEffect(() => {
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
  }, [])

  const handlePreferencesPopup = () => {
    setVisible(!visible)
  }

  const handleLike = async (userId: string) => {
    await upsertGrade({
      recipient_user_id: userId,
      liked: true,
    })
      .then(() => setLikeModalVisible(true))
      .catch((err: { message: string }) => {
        messageHandler.danger(err.message, false)
      })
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
      <TabHeader
        title="Discover"
        renderIcon={
          <DiscoverPreference onPress={() => setVisible(!visible)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
      />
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
          <DiscoverEmptyState
            isLocationEnabled={isLocationEnabled}
            onPreferencePopup={handlePreferencesPopup}
          />
        ) : (
          <ScrollView>
            <FlatList
              data={userRecommendations}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <DiscoverProfile
                  userId={item.id}
                  onPressLike={() => {
                    handleLike(item.id)
                  }}
                />
              )}
            />
          </ScrollView>
        )}
        {userRecommendations && userRecommendations.length > 0 && (
          <DiscoverDislikeContainer>
            <RoundButton
              image={DislikeIcon}
              size={35}
              shadowBackground
              onPress={handleDislike}
            />
          </DiscoverDislikeContainer>
        )}
      </DiscoverContent>
      <PreferenceModal
        userPreference={userPreference}
        visible={visible}
        onHandleModal={() => {
          setVisible(!visible)
        }}
      />
    </DiscoverContainer>
  )
}

export default DiscoverScreen
