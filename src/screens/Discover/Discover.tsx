import React, { useState, useEffect, useRef } from 'react'
import { View, Animated } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import {
  DiscoverContainer,
  DiscoverDislikeContainer,
  DiscoverPreference,
  DiscoverContentTitle,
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
import { SCREEN_WIDTH } from '../../constants/layout'
import DiscoverProfile from '../../components/DiscoverProfile'
import TimeoutModal from '../../components/TimeoutModal'
import { useGradeContext } from '../../contexts/grade'
import messageHandler from '../../utils/message-handler'
import { User } from '../../models'
import { useConversationContext } from '../../contexts/conversation'
import { Text } from '../../components'
import { Divider } from 'react-native-paper'

const DiscoverScreen = () => {
  const { user } = useAuthContext()
  const { getConversations, conversations } = useConversationContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [visible, setVisible] = useState<boolean>(false)
  const [likeModalVisible, setLikeModalVisible] = useState<boolean>(false)
  const { getUserPreference, userPreference } = useUserContext()
  const [titleWidth, setTitleWidth] = useState(0)
  const [scrollOffset] = useState(new Animated.Value(0))
  const [offset, setOffSet] = useState(0)
  const {
    userRecommendations,
    getUserRecommendations,
    updateUserRecommendations,
  } = useRecommendationContext()

  const { upsertGrade } = useGradeContext()

  useEffect(() => {
    scrollOffset.addListener(({ value }) => setOffSet(value))
  })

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

  const onScroll = (e: any) => {
    const scrollSensitivity = 4 / 3
    const offset = e.nativeEvent.contentOffset.y / scrollSensitivity
    scrollOffset.setValue(offset)
  }

  const height = scrollOffset.interpolate({
    inputRange: [0, 200],
    outputRange: [110, 74],
    extrapolate: 'clamp',
  })

  const fontSize = scrollOffset.interpolate({
    inputRange: [0, 200],
    outputRange: [26, 20],
    extrapolate: 'clamp',
  })

  const width = scrollOffset.interpolate({
    inputRange: [0, 200],
    outputRange: [SCREEN_WIDTH * 0.9 - titleWidth, 0],
    extrapolate: 'clamp',
  })

  const onLayout = (e: any) => {
    if (offset === 0 && titleWidth === 0) {
      setTitleWidth(e.nativeEvent.layout.width)
    }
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
        title=""
        renderIcon={
          <DiscoverPreference onPress={() => setVisible(!visible)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
        height={height}
        width={width}
        fontSize={fontSize}
        onLayout={onLayout}
        discoverTab
      />
      <DiscoverContentTitle>
        <Text size={34} align="left">
          Discover
        </Text>
        <Divider />
      </DiscoverContentTitle>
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
          <ScrollView
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={20}
            onScroll={onScroll}>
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
