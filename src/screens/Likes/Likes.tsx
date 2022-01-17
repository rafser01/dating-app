import React, { useEffect, useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Divider } from 'react-native-paper'
// import { BlurView } from 'expo-blur'
import { useMutation, useQuery } from 'react-query'

import {
  updateUserProfile,
  getMe,
  getUserInterested,
} from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'

import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
} from './Likes.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import messageHandler from '../../utils/message-handler'

// import PremiumPromptModal from '../../components/PremiumPromptModal'

const LikesScreen = ({ navigation }: LikesProps) => {
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [showTutorial, setShowTutorial] = useState<boolean>(false)
  const [modeModalOpen, setModeModalOpen] = useState<boolean>(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: interestedUsersData, refetch: refetchInterestedUsers } =
    useQuery<TUser[], Error>(['UserInterested', user?.id], () =>
      getUserInterested()
    )
  const interestedUsers = interestedUsersData || []

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.tutorial_watched) {
          setShowTutorial(false)
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useEffect(() => {
    const refetchData = navigation.addListener(
      'focus',
      async () => await refetchInterestedUsers()
    )
    return refetchData
  }, [navigation])

  useEffect(() => {
    if (interestedUsers.length > 0 && user && user.premium) {
      setIsPremium(true)
    }
  }, [interestedUsers, user])

  const handleNewUserTutorial = () => {
    const checkNewUser = async () => {
      if (user?.tutorial_watched) {
        setShowTutorial(false)
        setModeModalOpen(false)
      } else {
        setShowTutorial(true)
        setModeModalOpen(true)
      }
    }
    checkNewUser()
  }

  useEffect(() => {
    handleNewUserTutorial()
  }, [user])

  const handleTutorialClicked = async () => {
    await mutateUpdateUserProfile({
      tutorial_watched: true,
    })
  }

  return (
    <SafeAreaView>
      <LikesContainer>
        {interestedUsers?.length === 0 ? (
          <LikesEmptyContainer>
            <EmptySection
              message="You&#x2019;re new here! No likes yet. Keep liking people to increase the odds!"
              image={HeartIcon}
              size={120}
            />
            {user && showTutorial && !user?.tutorial_watched && (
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
                          borderRadius: 15,
                          zIndex: 50,
                          position: 'absolute',
                          marginTop: SCREEN_HEIGHT * 0.2,
                        }}>
                        <Text
                          style={{
                            fontSize: 32,
                            fontWeight: '600',
                          }}>
                          You choose whether to connect with the people that
                          like you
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
                    </View>
                  </View>
                </View>
              </Modal>
            )}
          </LikesEmptyContainer>
        ) : (
          <ScrollView>
            <LikesCardsContainer>
              {interestedUsers.map((user, index) => (
                <LikeCard
                  user={user}
                  key={index}
                  disabled={false} //Changed to false since moenetisation is postponed.
                  onPressed={() =>
                    navigation.navigate('LIKES_PROFILE_SCREEN', {
                      user,
                    })
                  }
                />
              ))}
            </LikesCardsContainer>
            {/* premium prompt for future monetization purppose */}
            {/* {!isPremium && interestedUsers?.length > 0 && (
                <PremiumPromptModal />
              )} */}
          </ScrollView>
        )}
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
