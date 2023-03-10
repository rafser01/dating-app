import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { useEffect } from 'react'
import { View, Text, Platform, StyleSheet } from 'react-native'
import { useQuery } from 'react-query'

import { getUserQuotes } from '../../fetchers/user_quotes'
import { TUserQuote } from '../../fetchers/user_quotes.types'

import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import ProfileAboutCard from '../ProfileAboutCard'
import HeartButton from '../HeartButton'

import { DiscoverProfileProps } from './DiscoverProfile.props'
import {
  DiscoverProfileLikeCard,
  DiscoverProfileLikeContainer,
  DiscoverProfileBottomView,
  styles,
} from './DiscoverProfile.styled'
import { TUserImage } from '../../fetchers/user_images.types'
import { getImageUrl } from '../../utils/media'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import {
  updateFriendQuotes,
  updateMeasurement,
  updateSelectedElement,
} from '../../store/likes'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { useAnimationUtilities } from '../../hooks/use-animation-utilities/useAnimationUtilities'
import { BlurView } from '@react-native-community/blur'

const DiscoverProfile = forwardRef(
  (
    {
      user,
      onPressLike,
      hideUserTitle,
      isOutOfLikes,
      hideLikeButton,
    }: DiscoverProfileProps,
    ref
  ) => {
    const { user: authUser } = useSelector((state: RootState) => state.auth)
    const { selectedElement } = useSelector((state: RootState) => state.likes)
    const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
      ['UserQuotes', user.id],
      () => getUserQuotes(user.id)
    )
    
    const {calculate, center} = useAnimationUtilities({component: {width: 0, height: 0}})
    const userQuotes = userQuotesData || []
    const dispatch = useDispatch<AppDispatch>()
    const [icon, setIcon] = useState<'clap' | 'heart'>()

    const pic1ViewRef = useRef(),
      pic2ViewRef = useRef(),
      pic3ViewRef = useRef(),
      quote1ViewRef = useRef(),
      quote2ViewRef = useRef(),
      quote3ViewRef = useRef(),
      pic4ViewRef = useRef(),
      pic5ViewRef = useRef(),
      pic6ViewRef = useRef()

    useEffect(() => {
      if (!icon && user && authUser) {
        const myUserMatchMode = authUser.match_mode
        if (myUserMatchMode) {
          if (myUserMatchMode === 'FRIENDS') {
            setIcon('clap')
          } else {
            setIcon('heart')
          }
        }
      }
    }, [icon])
    useEffect(() => {
      if (Platform.OS == 'ios') {
        getLatestPosition()
        return
      }
      // Android
      setTimeout(() => {
        getLatestPosition()
      }, 200)
    }, [])

    useEffect(() => {
      if (userQuotesData && userQuotesData?.length) {
        dispatch(updateFriendQuotes(userQuotesData))
      }
    }, [user?.id, userQuotesData])

    useImperativeHandle(ref, () => ({
      onScrollParent() {
        getLatestPosition()
      },
    }))

    const getLatestPosition = () => {
      if (pic1ViewRef?.current) {
        pic1ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic1View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (pic2ViewRef?.current) {
        pic2ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic2View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (pic3ViewRef?.current) {
        pic3ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic3View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (pic4ViewRef?.current) {
        pic4ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic4View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (pic5ViewRef?.current) {
        pic5ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic5View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (pic6ViewRef?.current) {
        pic6ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'pic6View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }

      if (quote1ViewRef?.current) {
        quote1ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'quote1View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }

      if (quote2ViewRef?.current) {
        quote2ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'quote2View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
      if (quote3ViewRef?.current) {
        quote3ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          dispatch(
            updateMeasurement({
              key: 'quote3View',
              value: { fx, fy, width, height, px, py },
            })
          )
        })
      }
    }

    const onImageLikePress = (index: number) => {
      if (user?.images && user?.images[index]) {
        const images = user?.images?.filter((image) => !image.deleted)
        dispatch(updateSelectedElement({ elementType: 'image', index }))
        onPressLike(images[index].id, 'image')
      }
    }

    const onQuoteLike = (index: number) => {
      if (userQuotes && userQuotes[index]) {
        dispatch(updateSelectedElement({ elementType: 'quote', index }))
        onPressLike(userQuotes[index].id, 'quote')
      }
    }

    const imageUrls =
      user?.images
        ?.filter((image: TUserImage) => !image.deleted)
        .map((image) => getImageUrl(image)) || []
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const zIndex = useSharedValue(0);
    const imageStyle = useAnimatedStyle(() => {
      return {
        transform: [ { translateY: translateY.value }],
        // zIndex: 10000
      };
    });

    const animateToCenter = (type: 'quote' | 'image', index: number) => {
      
      const imageWidth = 340
      const imageHeight = 340
      const screenCenterX = center
      const screenCenterY = center // Assumes top and bottom screen padding of 1px
  
      // translateX.value = withTiming(screenCenterX - imageWidth / 2);
      translateY.value = withTiming(screenCenterY - imageHeight / 2, {duration: 500}, () => {
        translateY.value =withDelay(2000, withTiming(0, {duration: 500}))
      });
      zIndex.value  = withTiming(1000, {duration: 500}, () => {
        
      })
    };
    
    return (
      <>
      <BlurView blurAmount={20} reducedTransparencyFallbackColor={'white'} blurType='material' style={[StyleSheet.absoluteFill, { zIndex: 100, opacity: 0, marginLeft: -20, marginRight: -20}]}/>
        {!hideUserTitle && user && (
          <Text style={styles.name}>{user.first_name}</Text>
        )}
        {/* pic 1 */}
        {imageUrls[0] && (
          <>
            
          <Animated.View  ref={pic1ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[0]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(0)
                    animateToCenter()
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </Animated.View>
          </>
          
        )}

        {/* about me */}
        {user?.about && user?.first_name && (
          <View>
            <ProfileAboutCard about={user.about} title={user.first_name} />
          </View>
        )}

        {/* pic 2 */}
        {imageUrls[1] && (
          <>
          <BlurView blurAmount={0} blurType='light' style={[{ flex: 1}, { zIndex: 1, opacity: 1,  }]}>
          <Animated.View style={[imageStyle, { flex: 1}]} ref={pic2ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[1]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(1)
                    animateToCenter()
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </Animated.View>
          </BlurView>
          </>
        )}

        {/* general info */}
        {user &&
          (user.age ||
            user.location ||
            user.company ||
            user.occupation ||
            user.education) && (
            <View>
              <ProfileDetailsCard
                age={user.age}
                location={user.location}
                company={user.company}
                occupation={user.occupation}
                education={user.education}
              />
            </View>
          )}

        {/* prompt 1 */}
        {user && userQuotes && userQuotes[0] && (
          <View ref={quote1ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[0].prompt.text}
              answer={userQuotes[0].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(0)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 3 */}
        {imageUrls[2] && (
          <View ref={pic3ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[2]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(2)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </View>
        )}

        {/* pic 4 */}
        {imageUrls[3] && (
          <View ref={pic4ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[3]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(3)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </View>
        )}

        {/* prompt 2 */}
        {user && userQuotes && userQuotes[1] && (
          <View ref={quote2ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[1].prompt.text}
              answer={userQuotes[1].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(1)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 5 */}
        {imageUrls[4] && (
          <View ref={pic5ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[4]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(4)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </View>
        )}

        {/* prompt 3 */}
        {user && userQuotes && userQuotes[2] && (
          <View ref={quote3ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[2].prompt.text}
              answer={userQuotes[2].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(2)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 6 */}
        {imageUrls[5] && (
          <View ref={pic6ViewRef} collapsable={false}>
            <PhotoCard imageUrl={imageUrls[5]} />
            {!hideUserTitle && (
              <DiscoverProfileLikeContainer>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onImageLikePress(5)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeContainer>
            )}
          </View>
        )}
        <DiscoverProfileBottomView />
      </>
    )
  }
)

export default DiscoverProfile
