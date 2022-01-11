import React, { useState, useEffect, useRef } from 'react'
import {
  Alert,
  NativeScrollEvent,
  NativeSyntheticEvent,
  View,
  Text,
  Pressable,
  Modal,
  Image,
} from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'

import {
  DiscoverContainer,
  DiscoverDislikeContainer,
  DiscoverEmptyContainer,
  DiscoverPreference,
  DiscoverPreferenceIcon,
  DiscoverProfileContainer,
  ReportIcon,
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
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import DiscoverProfile from '../../components/DiscoverProfile'
import TimeoutModal from '../../components/TimeoutModal'
import { useGradeContext } from '../../contexts/grade'
import messageHandler from '../../utils/message-handler'
import { User } from '../../models'
import { useConversationContext } from '../../contexts/conversation'
import DiscoverHeader from '../../navigation/components/DiscoverHeader'
import PreferenceIcon from '../../assets/icons/preference.png'
import DotIcon from '../../assets/icons/elipses.png'
import { AMPLITUDE_LIKE_EVENT } from '../../constants/amplitude'
import * as Amplitude from 'expo-analytics-amplitude'
import { UpsertGradeResponse } from '../../api/grade'
import { DiscoverProps } from '.'
import ActionSheet from 'react-native-actionsheet'
import { Divider } from 'react-native-paper'
import LikesIcon from '../../assets/icons/heart.png'
// import { useNavigation } from '@react-navigation/core'

const DiscoverScreen = ({ navigation }: DiscoverProps) => {
  // const goto = useNavigation()
  const { updateOutOfLikes } = useUserContext()
  const { user, setInCompletedSession } = useAuthContext()
  const { getConversations, conversations } = useConversationContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [likeModalVisible, setLikeModalVisible] = useState<boolean>(false)
  const [showTutorial, setShowTutorial] = useState<boolean>(false)
  const [modeModalOpen, setModeModalOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  const {
    getUserPreference,
    userPreference,
    showPreferenceModal,
    setShowModal,
    updateUserProfile,
    updateUserLocation,
  } = useUserContext()

  const {
    userRecommendations,
    getUserRecommendations,
    updateUserRecommendations,
  } = useRecommendationContext()

  const { upsertGrade } = useGradeContext()

  useEffect(() => {
    async function updateLocation() {
      const permission = await PermissionHandler.requestLocationPermission()
      setIsLocationEnabled(permission)
      if (permission) {
        updateUserLocation()
      }
    }
    updateLocation()
  }, [])

  useEffect(() => {
    setInCompletedSession(null)
    const refetchData = navigation.addListener('focus', async () => {
      // eslint-disable-next-line @typescript-eslint/no-extra-semi
      ;(async () => {
        if (!userRecommendations) {
          await getUserRecommendations()
        }
      })()
      if (!conversations || conversations.length === 0) {
        // eslint-disable-next-line @typescript-eslint/no-extra-semi
        ;(async () => {
          await getConversations()
        })()
      }
    })
    return refetchData
  }, [navigation])

  useEffect(() => {
    if (!userPreference) {
      handleUserPreferences()
    }
  }, [userPreference])

  const handleUserPreferences = async () => {
    await getUserPreference().then(async () => {
      await getConversations()
    })
  }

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
        (recommendation) => recommendation.id !== userId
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
              channel_id: response.channel_id,
              matchedUser: response.matched_user,
            })
          }
        })
        .catch((err) => {
          if (err.status === 400) {
            updateOutOfLikes(true)
            navigation.navigate('OUT_OF_LIKES_SCREEN')
          } else {
            messageHandler.danger(err.message, false)
          }
        })
    }
  }

  const handleDislike = async () => {
    if (userRecommendations && userRecommendations.length > 0) {
      const recommendations: User[] = [...userRecommendations]
      const currentUser = userRecommendations[0]
      const newUserRecommendations = recommendations.filter(
        (recommendation) => recommendation.id !== currentUser.id
      )
      await upsertGrade({
        recipient_user_id: currentUser.id,
        liked: false,
      })
        .then(() => updateUserRecommendations(newUserRecommendations))
        .catch((err) => {
          messageHandler.danger(err.message, false)
        })
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = ['Report', 'Cancel']

  const handleReportUser = async () => {
    if (!userRecommendations) {
      return
    }
    if (user && userRecommendations && userRecommendations.length > 0) {
      const recommendations: User[] = [...userRecommendations]
      const currentUser = userRecommendations[0]
      const newUserRecommendations = recommendations.filter(
        (recommendation) => recommendation.id !== currentUser.id
      )
      await upsertGrade({
        reported: true,
        recipient_user_id: user.id,
        liked: false,
      })
        .then((user_reported: UpsertGradeResponse) => {
          if (user_reported?.reported) {
            updateUserRecommendations(newUserRecommendations)
            Alert.alert('Submitted', 'Account successfully reported')
          }
        })
        .catch((err) => {
          messageHandler.danger(err.message)
        })
    }
  }

  const showActionSheet = async () => {
    if (!userRecommendations) {
      return
    }
    actionSheet.current.show()
  }

  const handleNewUserTutorial = () => {
    const checkNewUser = async () => {
      if (user?.tutorial_watched) {
        setShowTutorial(false)
      } else {
        setShowTutorial(true)
      }
    }
    checkNewUser()
  }

  useEffect(() => {
    handleNewUserTutorial()
  }, [user])

  const handleTutorialClicked = async () => {
    await updateUserProfile({
      tutorial_watched: true,
    })
      .then(() => {
        if (user?.tutorial_watched) {
          setShowTutorial(false)
          setModeModalOpen(!modeModalOpen)
        }
      })
      .catch((err) => {
        messageHandler.danger(err.message)
      })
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
          <View style={{ flexDirection: 'row' }}>
            <DiscoverPreference onPress={() => setShowModal(true)}>
              <DiscoverPreferenceIcon source={PreferenceIcon} />
            </DiscoverPreference>
            <DiscoverPreference onPress={showActionSheet}>
              <ReportIcon source={DotIcon} />
            </DiscoverPreference>
          </View>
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
              width={user.match_mode === 'FRIENDS' ? 70 : 87}
              height={80}
              ms={500}
              visible={likeModalVisible}
              onClose={() => setLikeModalVisible(false)}
            />
          )}

          {user && showTutorial && !user.tutorial_watched && (
            <Modal
              animationType="fade"
              transparent={true}
              visible={modeModalOpen}
              onRequestClose={() => {
                setModeModalOpen(!modeModalOpen)
              }}>
              <View>
                <View
                  style={{
                    height: SCREEN_HEIGHT,
                    width: SCREEN_WIDTH,
                  }}>
                  <View
                    style={{
                      bottom: 0,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'black',
                      height: SCREEN_HEIGHT,
                      width: SCREEN_WIDTH,
                      paddingLeft: 10,
                      paddingRight: 10,
                      opacity: 0.4,
                    }}></View>
                  <View
                    style={{
                      height: SCREEN_HEIGHT * 0.58,
                      width: SCREEN_WIDTH,
                      // backgroundColor: 'red',
                      position: 'absolute',
                    }}>
                    <View
                      style={{
                        alignSelf: 'center',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'white',
                        height: SCREEN_HEIGHT / 3,
                        width: SCREEN_WIDTH * 0.75,
                        paddingHorizontal: 30,
                        paddingTop: 25,
                        borderTopRightRadius: 15,
                        borderTopLeftRadius: 15,
                        borderBottomLeftRadius: 15,
                        borderBottomRightRadius: 30,
                        zIndex: 50,
                        position: 'absolute',
                        marginTop: SCREEN_HEIGHT * 0.2,
                      }}>
                      <Text
                        style={{
                          fontSize: 40,
                          fontWeight: '600',
                        }}>
                        If you like someone, pick one thing to like
                      </Text>
                      <Divider />
                      <Pressable
                        onPress={handleTutorialClicked}
                        style={{
                          height: '30%',
                          width: '100%',
                          paddingTop: 20,
                          justifyContent: 'flex-start',
                        }}>
                        <Text
                          style={{
                            color: '#842BD7',
                            fontSize: 16,
                            fontWeight: '700',
                          }}>
                          Ok got it
                        </Text>
                      </Pressable>
                    </View>
                    <View
                      style={{
                        height: 50,
                        width: 50,
                        backgroundColor: 'white',
                        borderRadius: 25,
                        position: 'absolute',
                        bottom: 0,
                        right: '5%',
                        zIndex: 50,
                        shadowOffset: { width: 0, height: 1 },
                        elevation: 2,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        source={LikesIcon}
                        style={{ width: 25, height: 25 }}
                        resizeMode="contain"
                      />
                    </View>
                  </View>
                </View>
              </View>
            </Modal>
          )}

          {!userRecommendations || userRecommendations?.length === 0 ? (
            <DiscoverEmptyContainer>
              <DiscoverEmptyState
                isLocationEnabled={isLocationEnabled}
                onPreferencePopup={handlePreferencesPopup}
              />
              {/* <TouchableOpacity
                onPress={() => goto.navigate('SIGN_UP_LOCATION_SCREEN', {
                  from: 'auth'
                })}>
                <Text>Button</Text>
              </TouchableOpacity> */}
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
      <ActionSheet
        ref={actionSheet}
        title="Would you like to report this account?"
        options={optionArray}
        cancelButtonIndex={1}
        destructiveButtonIndex={1}
        onPress={(index) => {
          if (index === 0) {
            handleReportUser()
          } else {
            return
          }
        }}
      />
    </DiscoverContainer>
  )
}

export default DiscoverScreen
