import React, { useEffect, useState } from 'react'
import Image from '../../components/Image'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { BlurView } from '@react-native-community/blur'
import { Platform } from 'react-native'

import { updateUserProfile, getUserInterested } from '../../fetchers/users'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import HeartIcon from '../../assets/icons/heart_primary.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'
import TutorialModal from '../../components/TutorialModal'
import {
  LikesContainer,
  LikesEmptyContainer,
  UpgradeModalContainer,
  PhotoCardContainer,
  LikeCardName,
  LikeCardContainer,
  LikeCardTextContainer,
  UpCardText,
  LikesListContainer,
  UpCardSubText,
  styles,
} from './Likes.styled'
import { Subscription } from '../Settings/SubscriptionModal'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { UpgradePrompt } from '../../components/UpgradePrompt'
import { SCREEN_WIDTH } from '../../constants/layout'
const IMAGE_SIZE = SCREEN_WIDTH * 0.9
import { ActivityIndicator } from '../../components/AccountModal/AccountModal.styled'
import { Color } from '../../theme/color'
import useSubscription from '../../hooks/use-subscription'

const LikesScreen = ({ navigation }: LikesProps) => {
  const queryClient = useQueryClient()
  const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)
  const { user } = useSelector((state: RootState) => state.auth)
  const { subscription = null } = user || {}
  const { loading } = useSelector((state: RootState) => state.matches)
  const { data: interestedUsersData } = useQuery<TUser[], Error>(
    ['UserInterested'],
    () => getUserInterested(),
    { initialData: [] }
  )
  const { rniapInitialized } = useSubscription({})

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.tutorial_watched) {
          setShowTutorialModal(false)
        }
      },
    }
  )

  useEffect(() => {
    refetchCounters()
  }, [interestedUsersData?.length])

  const refetchCounters = async () => {
    await queryClient.invalidateQueries(['Counters'])
  }

  useOnceCall(() => {
    if (!user?.tutorial_watched) {
      setShowTutorialModal(true)
    }
  }, !!user)

  const renderHeader = () => (
    <>
      {loading && <ActivityIndicator color={Color.PURPLE} size={'large'} />}
      <LikeCardContainer
        onPress={() => {
          if (subscription) {
            navigation.navigate('LIKES_PROFILE_SCREEN', {
              user: interestedUsersData && interestedUsersData[0],
            })
          }
        }}>
        <LikeCardName>
          {interestedUsersData && interestedUsersData[0]?.first_name}
        </LikeCardName>
        <PhotoCardContainer>
          <Image
            url={interestedUsersData && interestedUsersData[0]?.avatar_url}
            style={{
              width: IMAGE_SIZE - 30,
              height: IMAGE_SIZE - 30,
              borderRadius: 8,
            }}
          />
          {!subscription && (
            <BlurView
              blurType={Platform.OS == 'android' ? 'dark' : 'light'}
              blurAmount={15}
              overlayColor={'dark'}
              style={styles.blurView}
            />
          )}
        </PhotoCardContainer>
      </LikeCardContainer>
      {!subscription && interestedUsersData?.length >= 2 ? (
        <LikeCardTextContainer>
          <UpCardText>Up Next</UpCardText>
          <UpCardSubText>
            Premium members can view all their likes at once
          </UpCardSubText>
        </LikeCardTextContainer>
      ) : null}
    </>
  )

  return (
    <LikesContainer>
      {interestedUsersData?.length === 0 ? (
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
        interestedUsersData?.length && (
          <LikesListContainer
            contentContainerStyle={{
              paddingBottom: 60,
            }}
            data={interestedUsersData?.slice(1)}
            keyExtractor={(item) => item?.id}
            showsVerticalScrollIndicator={false}
            numColumns={2}
            ListHeaderComponent={renderHeader}
            renderItem={({ item, index }) => (
              <LikeCard
                user={item}
                key={index}
                index={index}
                disabled={subscription ? false : true} //Changed to false since moenetisation is postponed.
                onPressed={() =>
                  navigation.navigate('LIKES_PROFILE_SCREEN', {
                    user: item,
                  })
                }
              />
            )}
          />
        )
      )}
      {rniapInitialized && !subscription ? (
        <UpgradeModalContainer>
          <UpgradePrompt
            promptText="See and match with who likes you by upgrading to Premium"
            onPressUpgrade={() =>
              setIsSubscriptionVisible(!isSubscriptionVisible)
            }
          />
        </UpgradeModalContainer>
      ) : null}

      {isSubscriptionVisible && (
        <Subscription
          close={() => setIsSubscriptionVisible(false)}
          isSubscriptionVisible={isSubscriptionVisible}
        />
      )}
    </LikesContainer>
  )
}

export default LikesScreen
