import React, { useEffect, useRef } from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useSelector } from 'react-redux'

import { RootState } from '../../store'

import { RestyleText } from '../ReStyleText'
import { Box } from '../Box'
import { palette, typography } from '../../theme'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import RightArrowIconSource from '../../assets/icons/arrow-right.png'

import { FullScreenLoader } from '../Loader/FullScreenLoader'
import FastImage from 'react-native-fast-image'
import { dynamicCSS } from '../../utils/styleUtils'

const CHAT_ITEM_HEIGHT = SCREEN_HEIGHT * 0.108

import TabHeader from '../../navigation/components/TabHeader'
import { translate } from '../../i18n'
import { IS_IOS } from '../../constants/breakpoint'
const ChatList = ({ authUser, onChatPress }: ChatListProps) => {
  // const dispatch = useDispatch<AppDispatch>()
  const {
    isConversationsLoading,
    conversations,
    theirTernConversation,
    yourTernConversations,
  } = useSelector((state: RootState) => state.matches)
  // const [loading, setloading] = useState(false)

  // const onRefresh = () => {
  //   dispatch(getConversationsThunk())
  // }

  // const handleLoadMore = async () => {

  //   if (!(conversations?.total_count && conversations?.data)) return

  //   if (conversations?.total_count > conversations?.data?.length) {
  //     setloading(true)
  //     const conv = await getConversations(conversations?.data?.length)
  //     conv.data = [...(conversations?.data || []), ...conv.data]
  //     dispatch(setConversations(conv))
  //     setloading(false)
  //   }
  // }

  const AnimatedImage = Animated.createAnimatedComponent(FastImage)

  const numberOfYourTernMessages = useSharedValue(
    yourTernConversations?.length || 0
  )
  const numberOfTheirTernMessages = useSharedValue(
    theirTernConversation?.length || 0
  )
  const isExpandingTheirTern = useSharedValue(1)
  const isExpandingYourTern = useSharedValue(1)
  useEffect(() => {
    if (!conversations?.data) return

    numberOfYourTernMessages.value = withTiming(yourTernConversations?.length, {
      duration: 100,
    })
    numberOfTheirTernMessages.value = withTiming(
      theirTernConversation?.length,
      {
        duration: 100,
      }
    )

    if (isExpandingTheirTern.value && !theirTernConversation?.length) {
      isExpandingTheirTern.value = withTiming(0, { duration: 100 })
    } else if (!isExpandingTheirTern.value && theirTernConversation?.length) {
      isExpandingTheirTern.value = withTiming(1, { duration: 100 })
    }

    if (isExpandingYourTern.value && !yourTernConversations?.length) {
      isExpandingYourTern.value = withTiming(0, { duration: 300 })
    } else if (!isExpandingYourTern.value && yourTernConversations?.length) {
      isExpandingYourTern.value = withTiming(1, { duration: 300 })
    }
  }, [yourTernConversations?.length, theirTernConversation?.length])

  const yourTernArrowStyle = useAnimatedStyle(() => ({
    height: 13,
    width: 13,
    transform: [
      {
        rotate: `${interpolate(
          isExpandingYourTern.value,
          [0, 1],
          [90, -90]
        )}deg`,
      },
    ],
  }))

  const yourTernFlatListStyle = useAnimatedStyle(() => ({
    height: interpolate(
      isExpandingYourTern.value,
      [0, 1],
      [0, numberOfYourTernMessages.value * CHAT_ITEM_HEIGHT || 0]
    ),
    opacity: interpolate(isExpandingYourTern.value, [0, 1], [0, 1]),
  }))

  const theirTernArrowStyle = useAnimatedStyle(() => ({
    height: 13,
    width: 13,
    transform: [
      {
        rotate: `${interpolate(
          isExpandingTheirTern.value,
          [0, 1],
          [90, -90]
        )}deg`,
      },
    ],
  }))

  const theirTernFlatListStyle = useAnimatedStyle(() => ({
    height: interpolate(
      isExpandingTheirTern.value,
      [0, 1],
      [0, numberOfTheirTernMessages.value * CHAT_ITEM_HEIGHT || 0]
    ),
    opacity: interpolate(isExpandingTheirTern.value, [0, 1], [0, 1]),
  }))
  const theirTurnViewGroupMarginTop = useSharedValue(0)
  const theirTurnViewGroup = useAnimatedStyle(() => {
    return {
      marginTop: theirTurnViewGroupMarginTop.value,
      paddingTop: 10,
    }
  }, [yourTernConversations])
  useEffect(() => {
    if (yourTernConversations?.length == 0) {
      const value = IS_IOS ? -70 : -100
      theirTurnViewGroupMarginTop.value = withTiming(value, { duration: 300 })
    } else {
      theirTurnViewGroupMarginTop.value = 0
    }
  }, [yourTernConversations?.length])
  const stickyHeaderOpacity = useSharedValue(0)

  const scrolled = useRef(false)

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollSensitivity = 4 / 3
    const offset = e?.nativeEvent?.contentOffset?.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT

    const SCALE = 4.5

    if (scrolledPercent > SCALE && !scrolled?.current) {
      scrolled.current = true
      stickyHeaderOpacity.value = withTiming(1, { duration: 300 })
    } else if (scrolledPercent < SCALE) {
      scrolled.current = false
      stickyHeaderOpacity.value = withTiming(0, { duration: 300 })
    }
  }

  const stickyTextStyle = useAnimatedStyle(() => ({
    fontFamily: typography['poppins-medium'],
    fontSize: 22,
    opacity: stickyHeaderOpacity.value,
  }))

  const stickyView = useAnimatedStyle(() => ({
    position: 'absolute',
    zIndex: 1,
    alignItems: 'center',
    backgroundColor: palette.white,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.1,
    justifyContent: 'flex-end',
    borderBottomColor: palette.grey13,
    borderBottomWidth: interpolate(stickyHeaderOpacity.value, [0, 1], [0, 0.2]),
  }))

  const yourTurnDividerStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(isExpandingYourTern.value, [0, 1], [0, 1]),
      marginHorizontal: 20,
      height: 1,
      backgroundColor: palette.grey6,
      marginTop: 10,
    }),
    [isExpandingYourTern.value]
  )
  return (
    <>
      {isConversationsLoading && <FullScreenLoader />}

      <Animated.View style={stickyView}>
        <Animated.Text style={stickyTextStyle}>
          {translate('matches.title')}
        </Animated.Text>
      </Animated.View>

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={20}
        showsVerticalScrollIndicator={false}
        style={{ marginBottom: SCREEN_HEIGHT * 0.1 }}>
        <Box style={dynamicCSS('marginBottom', '5%')}>
          <TabHeader title={translate('matches.title')}></TabHeader>
        </Box>
        <Animated.View style={dynamicCSS('marginBottom', 10)}>
          {
            <>
              <TouchableOpacity
                onPress={() => {
                  isExpandingYourTern.value = withTiming(
                    isExpandingYourTern.value == 1 ? 0 : 1,
                    { duration: 300 }
                  )
                }}
                disabled={!yourTernConversations?.length ? true : false}
                style={[
                  styles.sectionHeaderContainer,
                  dynamicCSS('opacity', yourTernConversations?.length ? 1 : 0),
                ]}>
                <RestyleText style={styles.headerTextStyle}>
                  {`Your turn (${yourTernConversations?.length})`}
                </RestyleText>
                <AnimatedImage
                  source={RightArrowIconSource}
                  style={yourTernArrowStyle}
                />
              </TouchableOpacity>

              <Animated.View style={yourTurnDividerStyle} />
            </>
          }

          <Animated.View style={yourTernFlatListStyle}>
            {yourTernConversations?.map((item) => (
              <ChatItem
                key={item.channel_url}
                authUser={authUser}
                conversation={item}
                unread_message_count={item?.unread_message_count || 0}
                onSelected={() => onChatPress(item)}
              />
            ))}
          </Animated.View>
        </Animated.View>

        <Animated.View style={theirTurnViewGroup}>
          {
            <>
              <TouchableOpacity
                onPress={() => {
                  isExpandingTheirTern.value = withTiming(
                    isExpandingTheirTern.value == 1 ? 0 : 1,
                    { duration: 300 }
                  )
                }}
                disabled={!theirTernConversation?.length ? true : false}
                style={[
                  styles.sectionHeaderContainer,
                  dynamicCSS('opacity', theirTernConversation?.length ? 1 : 0),
                ]}>
                <RestyleText style={styles.headerTextStyle}>
                  {`Their turn (${theirTernConversation?.length})`}
                </RestyleText>
                <AnimatedImage
                  source={RightArrowIconSource}
                  style={theirTernArrowStyle}
                />
              </TouchableOpacity>
              {
                <Animated.View
                  style={useAnimatedStyle(() => ({
                    opacity: interpolate(
                      isExpandingTheirTern.value,
                      [0, 1],
                      [0, 1]
                    ),
                    marginHorizontal: 20,
                    height: 1,
                    backgroundColor: palette.grey6,
                    marginTop: 10,
                  }))}
                />
              }
            </>
          }

          <Animated.View style={theirTernFlatListStyle}>
            {theirTernConversation?.map((item) => (
              <ChatItem
                key={item.channel_url}
                authUser={authUser}
                conversation={item}
                unread_message_count={item?.unread_message_count || 0}
                onSelected={() => onChatPress(item)}
              />
            ))}
          </Animated.View>
        </Animated.View>
      </Animated.ScrollView>
    </>
  )
}

export default ChatList

const styles = StyleSheet.create({
  sectionHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
    marginVertical: 10,
  },
  headerTextStyle: { fontFamily: typography['poppins-medium'], fontSize: 14 },
})
