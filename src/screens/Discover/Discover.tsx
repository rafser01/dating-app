import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import {
  DiscoverDislikeContainer,
  DiscoverPreference,
  DiscoverPreferenceIcon,
} from './Discover.styled'
import PreferenceIcon from '../../assets/icons/preference.png'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'
import { ScrollView } from 'react-native-gesture-handler'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import { useAuthContext } from '../../contexts/auth'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useUserContext } from '../../contexts/user'
import DiscoverProfile from '../../components/DiscoverProfile'
import messageHandler from '../../utils/message-handler'
import { useGradeContext } from '../../contexts/grade'
import { User } from '../../models'

const DiscoverScreen = () => {
  const { user } = useAuthContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [visible, setVisible] = useState<boolean>(false)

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
  }, [])

  const handlePreferencesPopup = () => {
    setVisible(!visible)
  }

  const handleDislike = async () => {
    if (userRecommendations && userRecommendations.length > 0) {
      const recommendations: User[] = [...userRecommendations]
      const currentUser = userRecommendations[0]
      console.log(`recommendations`, recommendations)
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

  console.log(`userRecommendations`, userRecommendations)

  return (
    <View>
      <TabHeader
        title="Discover"
        renderIcon={
          <DiscoverPreference onPress={() => setVisible(!visible)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
      />
      <DiscoverContent>
        {!userRecommendations || userRecommendations?.length === 0 ? (
          <DiscoverEmptyState
            isLocationEnabled={isLocationEnabled}
            onPreferencePopup={handlePreferencesPopup}
          />
        ) : (
          <ScrollView>
            <DiscoverProfile userId={userRecommendations[0].id} />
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
    </View>
  )
}

export default DiscoverScreen
