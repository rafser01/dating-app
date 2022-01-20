import React, { useEffect, useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
// import { BlurView } from 'expo-blur'
import { useMutation, useQuery } from 'react-query'

import {
  updateUserProfile,
  getMe,
  getUserInterested,
} from '../../fetchers/users'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'
import TutorialModal from '../../components/TutorialModal'
import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
} from './Likes.styled'
import messageHandler from '../../utils/message-handler'

// import PremiumPromptModal from '../../components/PremiumPromptModal'

const LikesScreen = ({ navigation }: LikesProps) => {
  // const [isPremium, setIsPremium] = useState<boolean>(false)
  const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: interestedUsersData, refetch: refetchInterestedUsers } =
    useQuery<TUser[], Error>(['UserInterested', user?.id], () =>
      getUserInterested()
    )

  const [interestedUsers, setInterestedUsers] = useState<TUser[] | undefined>(
    []
  )

  useEffect(() => {
    if (interestedUsersData) {
      setInterestedUsers(interestedUsersData)
    }
  }, [user, interestedUsersData])
  // const interestedUsers = interestedUsersData || []

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.tutorial_watched) {
          // console.log(response?.tutorial_watched) //debug updating this value on server side
          setShowTutorialModal(false)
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

  // useEffect(() => {
  //   if (interestedUsers.length > 0 && user && user.premium) {
  //     setIsPremium(true)
  //   }
  // }, [interestedUsers, user])

  useOnceCall(() => {
    if (!user?.tutorial_watched) {
      setShowTutorialModal(true)
    }
  }, !!user)

  // console.log(user?.tutorial_watched)

  return (
    <SafeAreaView>
      <LikesContainer>
        {interestedUsersData && interestedUsersData.length === 0 ? (
          <LikesEmptyContainer>
            <EmptySection
              message="You&#x2019;re new here! No likes yet. Keep liking people to increase the odds!"
              image={HeartIcon}
              size={120}
            />
            <TutorialModal
              visible={showTutorialModal}
              islikedPage={true}
              onClose={() => setShowTutorialModal(false)}
              onOk={async () => {
                setShowTutorialModal(false)
                await mutateUpdateUserProfile({
                  tutorial_watched: true,
                })
              }}
              ms={5000}
              tutorial="You choose whether to connect with the people that like you"
            />
          </LikesEmptyContainer>
        ) : (
          <ScrollView>
            <LikesCardsContainer>
              {interestedUsers?.map((user, index) => (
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
