import React, { useRef, useState } from 'react'
import { Alert, Animated, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation, useQueryClient, useQuery } from 'react-query'

import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

import { calculateMilesAway } from '../../utils/miles-away'

import {
  getReportReasons,
  reportOrUnmatchUser,
  upsertGrade,
} from '../../fetchers/grades'
import {
  TReportOrUnmatchUserRequest,
  TReportReasons,
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../fetchers/grades.types'

import { LikesProfileProps } from '.'
import DiscoverProfile, { LikeType } from '../../components/DiscoverProfile'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import {
  LikesProfileBackContainer,
  LikesProfileContainer,
} from './LikesProfile.styled'
import { storage } from '../../utils/storage'
import { IS_OUT_OF_LIKES } from '../../constants/storage'

import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import {
  getConversationsThunk,
  setLoader,
  updateMatchedApiResponse,
} from '../../store/matches'
import { ProfileAnimation } from '../Discover/components/animation/DislikeAnimation'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'

import { CommentedPicture } from '../../components/CommentedPicture/CommentedPicture'
import { RecommendedUser, TUser } from '../../fetchers/users.types'
import { LikesReceive } from '../LikesDecision/LikesReceive'
import { translate } from '../../i18n'
import { styles } from '../Discover/Discover'
import MessageIconRegular from '../../assets/icons/message-regular.png'
import { ampli } from '../../ampli'
import { getUserInterestedThunk } from '../../store/likes'
import { LikeDecisionModal } from '../LikesDecision/LikesDecisionModal'
import ItsAMatch from '../ItsAMatch'

const LikesProfileScreen = ({
  route,
  navigation,
  setShowTab,
}: LikesProfileProps) => {
  const [user, setUser] = useState<TUser | null>(route.params?.user)
  const [isVisibleItsAMatch, setItsAMatchVisibility] = useState<boolean>(false)

  const queryClient = useQueryClient()
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const [actionType, setActionType] = useState<'like' | 'dislike'>('dislike')

  const dispatch = useDispatch<AppDispatch>()
  const tabBarHeight = useBottomTabBarHeight()
  const bottomIconHeight = tabBarHeight + 40
  const firstValue = useRef<Animated.Value>(new Animated.Value(0)).current
  const secondValue = useRef<Animated.Value>(new Animated.Value(0)).current
  const thirdValue = useRef<Animated.Value>(new Animated.Value(0)).current

  const likeDecisionModalRef = useRef()

  const animate = async (isLike: boolean, isError = false) => {
    const animations = !isLike
      ? [
          Animated.timing(firstValue, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(firstValue, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]
      : [
          Animated.timing(firstValue, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]
    Animated.sequence(animations).start(() => {
      navigateToItsAMatch(isError, isLike)
    })
    setTimeout(() => {
      setUser(null)
    }, 2300)
  }

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        dispatch(updateMatchedApiResponse(response))
        await refetchData()
        if (response.liked) {
          if (response.matched_user) {
            const milesAway = authUser
              ? calculateMilesAway(authUser, user)
              : undefined
            if (user) {
              ampli.match({
                location: user.location,
                profile_age: user.age,
                mode: user.match_mode,
                profile_miles_away: milesAway,
                preference_age_range_low: user.preferences?.min_age,
                preference_age_range_high: user.preferences?.max_age,
                preference_distance: user.preferences?.max_distance,
                sourceUserId: user?.mobile_number,
              })
              const eventProperties = {
                location: user.location || 'unknown',
                mode: user.match_mode || 'unknown',
                sourceUserId: authUser?.mobile_number,
                targetUserId: user?.mobile_number,
              }
              ampli.initiateNewConversation(eventProperties)
              ampli.sendMessage(eventProperties)
            }
          }
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: async (err: any) => {
        dispatch(setLoader(false))
        captureException(
          err?.response?.data?.msg ? new Error(err.response.data.msg) : err,
          SENTRY_LOG.UPSERT_GRADE_API_ERROR,
          ''
        )
        Alert.alert('Error', err?.response?.data?.msg || 'Failed to match')
        if (err.response.data?.msg === 'Out of likes') {
          await storage.setObject(IS_OUT_OF_LIKES, true)
        }
      },
      onMutate: async (data) => {
        dispatch(setLoader(true))
        await animate(data?.liked)
      },
    }
  )

  const navigateToItsAMatch = (isError: boolean, isLike: boolean) => {
    if (!isLike || isError) {
      return navigation.goBack()
    }
    setItsAMatchVisibility(true)
  }

  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async () => {
        await refetchData()
        await queryClient.invalidateQueries(['UserRecommendations'])
        dispatch(getUserInterestedThunk())
      },
      onMutate: async () => {
        setLikesDecisionVisible(false)
        dispatch(getUserInterestedThunk())
        await animate(false)
      },
    }
  )

  const { data: reportReasonData } = useQuery<TReportReasons>(
    [`ReportReasons`],
    () => getReportReasons()
  )

  const refetchData = async () => {
    dispatch(setLoader(true))
    dispatch(getConversationsThunk())
    dispatch(getUserInterestedThunk())
    await queryClient.invalidateQueries('UserRecommendations')
    await queryClient.invalidateQueries(['Counters'])
    dispatch(setLoader(false))
  }

  const onPressLikeHandler = () => {
    setActionType('like')
    setTimeout(() => {
      setLikesDecisionVisible(false)
    }, 500)
    likeDecisionModalRef?.current?.onClose('like')
  }

  const handleAction = async (
    isLike: boolean,
    id?: string,
    type?: LikeType
  ) => {
    if (!isLike) {
      setActionType('dislike')
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: isLike,
        source: 'likes',
      })
      return
    }
    setActionType('like')
    if (!id || !type) return
    if (type == 'image') {
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: true,
        image_id: id,
        source: 'likes',
      })
    } else {
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: true,
        quote_id: id,
        source: 'likes',
      })
    }
  }

  const openLikesDecision = (id: string, type: LikeType) => {
    setLikesDecisionVisible(true)
    setLikesMedia({ id, type })
  }
  const [isLikesDecisionVisible, setLikesDecisionVisible] =
    useState<boolean>(false)
  const [selectedMedia, setLikesMedia] = useState<{
    id: string
    type: 'image' | 'quote'
  } | null>(null)

  // return isLikesDecisionVisible ? (
  //   <LikesReceive
  //     from="likes"
  //     cancel={() => {
  //       setLikesDecisionVisible(false)
  //       setShowTab(true)
  //     }}
  //     friend={user}
  //     type={selectedMedia?.type as 'image' | 'quote'}
  //     id={selectedMedia?.id as string}
  //     sendLike={onPressLikeHandler}
  //     setShowTab={setShowTab}
  //     mutateUpsertGrade={mutateUpsertGrade}
  //     mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
  //     reportReasonData={reportReasonData}
  //   />
  // ) :
  return (
    <SafeAreaView>
      <LikesProfileContainer>
        <LikesProfileBackContainer>
          <IconButton
            icon="chevron-left"
            size={28}
            onPress={() => navigation.goBack()}
          />
        </LikesProfileBackContainer>
        <ScrollView>
          {user && (
            <View>
              <Animated.View
                style={[
                  {
                    zIndex: firstValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, 0, -10],
                    }),
                    opacity: firstValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 0.5, 0],
                    }),
                  },
                  {
                    transform: [
                      {
                        translateY: firstValue.interpolate({
                          inputRange: [0, 0.5, 1],
                          outputRange: [0, 50, 100],
                        }),
                      },
                    ],
                  },
                ]}>
                {user.liked_image_id && (
                  <CommentedPicture
                    isSuperLike={user?.super_like}
                    paddingHorizontal={0}
                    comment={
                      user.comment ||
                      (user?.super_like
                        ? translate('likesDecision.sent_You_A_superlike')
                        : translate('likesDecision.liked_your_photo')) ||
                      ''
                    }
                    liked_image_id={user.liked_image_id}
                    me={authUser as RecommendedUser}
                  />
                )}
                <DiscoverProfile
                  user={user}
                  onPressLike={(id: string, type: LikeType) =>
                    openLikesDecision(id, type)
                  }
                  hideLikeButton={true}
                />
              </Animated.View>
              <ProfileAnimation
                type={actionType}
                secondValue={secondValue}
                thirdValue={thirdValue}
              />
            </View>
          )}
        </ScrollView>
      </LikesProfileContainer>
      <View style={[styles.dislikeContainer, { bottom: bottomIconHeight }]}>
        {
          <>
            <RoundButton
              image={DislikeIcon}
              size={25}
              imageSize={25}
              shadowBackground
              onPress={() => {
                handleAction(false)
              }}
            />
            <RoundButton
              image={MessageIconRegular}
              size={25}
              imageSize={30}
              shadowBackground
              padding={14}
              onPress={() => {
                user?.images?.length &&
                  openLikesDecision(user.images[0].id, 'image')
              }}
            />
          </>
        }
      </View>
      <LikeDecisionModal
        ref={likeDecisionModalRef}
        isVisible={isLikesDecisionVisible}>
        <LikesReceive
          from="likes"
          cancel={() => {
            setLikesDecisionVisible(false)
            setShowTab(true)
          }}
          friend={user}
          type={selectedMedia?.type as 'image' | 'quote'}
          id={selectedMedia?.id as string}
          sendLike={onPressLikeHandler}
          setShowTab={setShowTab}
          mutateUpsertGrade={mutateUpsertGrade}
          mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
          reportReasonData={reportReasonData}
        />
      </LikeDecisionModal>
      <ItsAMatch
        isVisible={isVisibleItsAMatch}
        navigation={navigation}
        setVisibility={(value) => {
          navigation.goBack()
          setItsAMatchVisibility(value)
        }}
        from="like"
      />
    </SafeAreaView>
  )
}

export default LikesProfileScreen
