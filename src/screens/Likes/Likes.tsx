import React, { useEffect, useState } from 'react'
import Image from '../../components/Image'
import { useMutation, useQueryClient } from 'react-query'
import { BlurView } from '@react-native-community/blur'
import { Platform, View, Image as RNImage, StyleSheet } from 'react-native'
// import { RefreshControl, ScrollView } from 'react-native'
import { updateUserProfile } from '../../fetchers/users'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'
import TutorialModal from '../../components/TutorialModal'
import {
  UpgradeModalContainer,
  PhotoCardContainer,
  LikeCardName,
  LikeCardContainer,
  UpCardText,
  LikesListContainer,
  UpCardSubText,
  styles,
} from './Likes.styled'
import { Subscription } from '../Settings/SubscriptionModal'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../store'
import { UpgradePrompt } from '../../components/UpgradePrompt'
import { translate } from '../../i18n'
import { getUserInterestedThunk } from '../../store/likes'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { useIAP, withIAPContext } from 'react-native-iap'
import { ampli } from '../../ampli'
import EmptyLikesImageSrc from '../../assets/icons/EmptyLikesImage.png'
import { Box } from '../../components/Box'

const LikesScreen = ({ navigation }: LikesProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const queryClient = useQueryClient()
  const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)
  const { user } = useSelector((state: RootState) => state.auth)
  const { interestedUsersData, isLoadingUserInterested } = useSelector(
    (state: RootState) => state.likes
  )
  const [subscription, setSubscription] = useState(user?.subscription)

  useEffect(() => {
    if (user?.subscription) {
      setSubscription(user?.subscription)
    }
  }, [user?.subscription])
  const { connected } = useIAP()

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.likes_tutorial_watched) {
          dispatch(getUserThunk())
          setShowTutorialModal(false)
        }
      },
    }
  )

  useEffect(() => {
    refetchCounters()
  }, [interestedUsersData?.length])
  useEffect(() => {
    dispatch(getUserInterestedThunk())
    dispatch(getUserThunk())
  }, [navigation.isFocused])

  const refetchCounters = async () => {
    await queryClient.invalidateQueries({ queryKey: ['Counters'] })
  }

  useOnceCall(() => {
    if (!user?.likes_tutorial_watched) {
      setTimeout(() => {
        setShowTutorialModal(true)
      }, 1500)
    }
  }, !!user)
  const renderHeader = () => (
    <>
      <LikeCardContainer
        onPress={() => {
          if (!subscription) {
            navigation.navigate('SUBSCRIPTION_SCREEN')
          } else {
            navigation.navigate('LIKES_PROFILE_SCREEN', {
              user: interestedUsersData && interestedUsersData[0],
              index: 0,
            })
          }
        }}>
        <LikeCardName>
          {interestedUsersData && interestedUsersData[0]?.first_name}
        </LikeCardName>
        <PhotoCardContainer>
          <Image
            url={interestedUsersData && interestedUsersData[0]?.avatar_url}
            style={styles.imageStyle}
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
      {!subscription &&
      interestedUsersData &&
      interestedUsersData.length >= 2 ? (
        <View style={styles.upNextGroup}>
          <UpCardText>{translate('likes.upNext')}</UpCardText>
          <UpCardSubText>
            {translate('likes.premiumCanViewLikesAtOnce')}
          </UpCardSubText>
        </View>
      ) : null}
    </>
  )
  return (
    <Box style={RNstyles.likesContainer}>
      {interestedUsersData?.length === 0 ? (
        <View
          style={styles.emptyContainerStyle}
          // refreshControl={
          //   <RefreshControl
          //     refreshing={false}
          //     onRefresh={() => dispatch(getUserInterestedThunk())}
          //   />
          // }
          //showsVerticalScrollIndicator={false}
        >
          <EmptySection
            loading={isLoadingUserInterested}
            message={translate('likes.noLikesYet')}
            Image={
              <RNImage
                source={EmptyLikesImageSrc}
                style={{
                  width: SCREEN_WIDTH * 0.65,
                  height: SCREEN_HEIGHT * 0.325,
                }}
              />
            }
            description={translate('likes.WeCanGetYou')}
          />
        </View>
      ) : (
        interestedUsersData?.length && (
          <LikesListContainer
            contentContainerStyle={styles.contentContainerStyle}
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
                onPressed={() => {
                  navigation.navigate('LIKES_PROFILE_SCREEN', {
                    user: item,
                    index: index + 1,
                  })
                }}
                subscription={subscription}
              />
            )}
            onRefresh={() => dispatch(getUserInterestedThunk())}
            refreshing={isLoadingUserInterested}
          />
        )
      )}
      {interestedUsersData?.length && connected && !subscription ? (
        <UpgradeModalContainer>
          <UpgradePrompt
            promptText={translate('likes.seeAndMatchByUpgrading')}
            onPressUpgrade={() => {
              setIsSubscriptionVisible(!isSubscriptionVisible)
              ampli.openSubscriptionPopUp({
                source: 'likes_you',
              })
            }}
          />
        </UpgradeModalContainer>
      ) : null}

      {isSubscriptionVisible && (
        <Subscription
          close={() => setIsSubscriptionVisible(false)}
          isSubscriptionVisible={isSubscriptionVisible}
        />
      )}
      <TutorialModal
        visible={showTutorialModal}
        islikedPage={true}
        onClose={() => setShowTutorialModal(false)}
        onOk={async () => {
          setShowTutorialModal(false)
          await mutateUpdateUserProfile({
            likes_tutorial_watched: true,
          })
        }}
        ms={5000}
        tutorial={translate('likes.youChooseWhetherToConnect')}
      />
    </Box>
  )
}

export default withIAPContext(LikesScreen)

const RNstyles = StyleSheet.create({
  likesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
})
