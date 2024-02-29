import React, { useEffect, useState } from 'react'
import Image from '../../components/Image'
import { useMutation, useQueryClient } from 'react-query'

import {
  Platform,
  View,
  Image as RNImage,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native'
// import { RefreshControl, ScrollView } from 'react-native'
import { updateUserProfile } from '../../fetchers/users'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'
import TutorialModal from '../../components/TutorialModal'
import { UpgradeModalContainer } from './Likes.styled'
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
import { RestyleText } from '../../components/ReStyleText'
import { palette, typography } from '../../theme'
import { IS_BIG_SCREEN, IS_IOS } from '../../constants/breakpoint'
import { BlurView as BlurViewCommunityBlur } from '@react-native-community/blur'
import { BlurView as ExpoBlurView } from 'expo-blur'
import Modal from 'react-native-modal'
import SubscriptionScreen from '../SubscriptionScreen/SubscriptionScreen'

/* font size - iPhone11
 * up next font size : 20
 * sub header font size : 14
 */
const UP_NEXT_FONT_SIZE =
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.635 : 0.795)
const SUB_HEADER_FONT_SIZE =
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.455 : 0.565)

/* image size */
const IMAGE_SIZE = SCREEN_WIDTH * 0.9

const LikesScreen = ({ navigation }: LikesProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const queryClient = useQueryClient()
  const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)
  const { user } = useSelector((state: RootState) => state.auth)
  const [is_open_subscription_screen, setSubscriptionScreenOpen] =
    useState(false)
  const {
    interestedUsersData: interestedUsers,
    isLoadingUserInterested,
    profile_viewed = [],
  } = useSelector((state: RootState) => state.likes)
  const interestedUsersData = interestedUsers.filter(
    (item) => !profile_viewed.includes(item.id)
  )
  const [subscription, setSubscription] = useState(user?.subscription)

  useEffect(() => {
    let isMounted = true
    if (user?.subscription) {
      if (isMounted) setSubscription(user?.subscription)
    }
    return () => {
      isMounted = false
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
    let isMounted = true
    if (isMounted) refetchCounters()

    return () => {
      isMounted = false
    }
  }, [interestedUsersData?.length])
  useEffect(() => {
    let isMounted = true
    if (isMounted) dispatch(getUserInterestedThunk())
    return () => {
      isMounted = false
    }
    // dispatch(getUserThunk())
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
  // const DynamicView =
  //   Platform.OS == 'android' ? BlurViewCommunityBlur : ExpoBlurView

  const navigateToSubscriptionScreen = () => {
    if (IS_IOS) {
      navigation.navigate('SUBSCRIPTION_SCREEN')
    } else {
      setSubscriptionScreenOpen(true)
    }
  }
  const renderHeader = () => (
    <>
      <TouchableOpacity
        activeOpacity={0.99}
        style={styles.likeCardContainer}
        onPress={() => {
          if (!subscription) {
            navigateToSubscriptionScreen()
          } else {
            navigation.navigate('LIKES_PROFILE_SCREEN', {
              user: interestedUsersData && interestedUsersData[0],
              index: interestedUsers
                .map((item) => item.id)
                .findIndex((item) => item == interestedUsersData[0].id),
            })
          }
        }}>
        <RestyleText style={styles.likeCardName}>
          {(interestedUsersData && interestedUsersData[0]?.first_name) || ''}
        </RestyleText>
        <Box style={styles.photoCardContainer}>
          <Image
            url={interestedUsersData && interestedUsersData[0]?.avatar_url}
            style={styles.imageStyle}
          />
          {!subscription &&
            (Platform.OS == 'android' ? (
              <View style={styles.blurViewContainer}>
                <BlurViewCommunityBlur
                  blurType={'dark'}
                  blurAmount={32}
                  blurRadius={25}
                  downsampleFactor={25}
                  reducedTransparencyFallbackColor={'white'}
                  style={styles.blurView}
                />
              </View>
            ) : (
              <View style={styles.blurViewContainer}>
                <ExpoBlurView
                  blurType={'light'}
                  blurAmount={25}
                  overlayColor={'rgba(255,255,255,0.25)'}
                  blurRadius={25}
                  downsampleFactor={10}
                  style={styles.blurView}
                  intensity={60}
                  tint={'dark'}
                />
              </View>
            ))}
        </Box>
      </TouchableOpacity>
      {!subscription &&
      interestedUsersData &&
      interestedUsersData.length >= 2 ? (
        <View style={styles.upNextGroup}>
          <RestyleText style={styles.upNextText}>
            {translate('likes.upNext')}
          </RestyleText>
          <RestyleText
            style={styles.upCardSubText}
            fontFamily={typography['poppins-medium']}
            fontSize={15}
            lineHeight={23}>
            {translate('likes.subscribeToSee')}
          </RestyleText>
        </View>
      ) : null}
    </>
  )
  return (
    <>
      <Box style={styles.likesContainer}>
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
            <FlatList
              style={styles.likesListContainer}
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
                      index: interestedUsers
                        .map((item) => item.id)
                        .findIndex((index) => index == item.id),
                    })
                  }}
                  showSubscriptionPopUp={() => setSubscriptionScreenOpen(true)}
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
                navigateToSubscriptionScreen()
                ampli.openSubscriptionPopUp({
                  source: 'likes_you',
                })
              }}
            />
          </UpgradeModalContainer>
        ) : null}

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
      <Modal
        visible={is_open_subscription_screen}
        animationType="slide"
        backdropOpacity={0}
        showContent={false}
        animationInTiming={450}
        animationOutTiming={500}
        useNativeDriver={true}
        coverScreen={true}
        hideModalContentWhileAnimating={true}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        style={styles.modal}
        presentationStyle="fullScreen">
        <SubscriptionScreen goBack={() => setSubscriptionScreenOpen(false)} />
      </Modal>
    </>
  )
}

export default withIAPContext(LikesScreen)

export const styles = StyleSheet.create({
  likesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    flex: 1,
    overflow: 'hidden',
  },
  likesListContainer: {
    marginBottom: 70,
  },
  contentContainerStyle: {
    paddingBottom: 60,
  },
  imageStyle: {
    width: IMAGE_SIZE - 30,
    height: IMAGE_SIZE - 30,
    borderRadius: 8,
  },
  emptyContainerStyle: {
    flex: 1,
    alignItems: 'center',
  },
  upNextGroup: {
    height: '6%',
    width: '100%',
    marginTop: 30,
  },
  upNextText: {
    fontFamily: typography['poppins-medium'],
    fontSize: UP_NEXT_FONT_SIZE,
  },
  upCardSubText: {
    fontFamily: typography.poppins,
    fontSize: SUB_HEADER_FONT_SIZE,
  },
  photoCardContainer: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    flex: 1,
  },
  likeCardName: {
    fontFamily: typography.alata,
    fontSize: 24,
  },
  likeCardContainer: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: palette.grey13,
    opacity: 0.9,
  },
  blurViewContainer: {
    position: 'absolute',
    flex: 1,
    overflow: 'hidden',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modal: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: palette.white,
    margin: 0,
  },
})
