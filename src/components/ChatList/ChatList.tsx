import React, { useEffect, useMemo } from 'react'
import { StyleSheet, TouchableOpacity, ScrollView } from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useSelector } from 'react-redux'

import { RootState } from '../../store'

import { RestyleText } from '../ReStyleText'
import { Box } from '../Box'
import { palette, typography } from '../../theme'

import { SCREEN_HEIGHT } from '../../constants'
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
  const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)
  const AnimatedImage = Animated.createAnimatedComponent(FastImage)

  const numberOfYourTernMessages = useSharedValue(0)
  const numberOfTheirTernMessages = useSharedValue(0)
  const isExpandingTheirTern = useSharedValue(1)
  const isExpandingYourTern = useSharedValue(1)
  useMemo(() => {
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
    if (isExpandingTheirTern.value && !theirTernConversation.length) {
      isExpandingTheirTern.value = withTiming(0, { duration: 100 })
    }
    if (isExpandingYourTern.value && !yourTernConversations.length) {
      isExpandingYourTern.value = withTiming(0, { duration: 100 })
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
  }, [yourTernConversations?.length])
  useEffect(() => {
    if (yourTernConversations?.length == 0) {
      theirTurnViewGroupMarginTop.value = -70
    } else {
      theirTurnViewGroupMarginTop.value = 0
    }
  }, [yourTernConversations?.length])
  return (
    <>
      {isConversationsLoading && <FullScreenLoader />}
      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        style={{ marginBottom: SCREEN_HEIGHT * 0.1 }}
        >
        <Box style={dynamicCSS('marginBottom', '5%')}>
          <TabHeader title="Matches"></TabHeader>
        </Box>
        <Box style={dynamicCSS('marginBottom', 10)}>
          {/** Your Tern */}
          {
            <>
              <TouchableOpacity
                onPress={() => {
                  isExpandingYourTern.value = withTiming(
                    isExpandingYourTern.value == 1 ? 0 : 1,
                    { duration: 300 }
                  )
                }}
                disabled={!yourTernConversations.length ? true : false}
                style={[
                  styles.sectionHeaderContainer,
                  dynamicCSS('opacity', yourTernConversations.length ? 1 : 0),
                ]}>
                <RestyleText style={styles.headerTextStyle}>
                  {`Your turn (${yourTernConversations?.length})`}
                </RestyleText>
                <AnimatedImage
                  source={RightArrowIconSource}
                  style={yourTernArrowStyle}
                />
              </TouchableOpacity>

              <Animated.View
                style={useAnimatedStyle(() => ({
                  opacity: interpolate(
                    isExpandingYourTern.value,
                    [0, 1],
                    [0, 1]
                  ),
                  marginHorizontal: 20,
                  height: 1,
                  backgroundColor: palette.grey6,
                  marginTop: 10,
                }))}
              />
            </>
          }

          <Animated.View style={yourTernFlatListStyle}>
            {yourTernConversations?.map((item) => (
              <ChatItem
                key={item.channel_url}
                authUser={authUser}
                conversation={item}
                onSelected={() => onChatPress(item)}
              />
            ))}
          </Animated.View>
        </Box>

        <Animated.View style={theirTurnViewGroup}>
          {/** Their Tern */}
          {
            <>
              <TouchableOpacity
                onPress={() => {
                  isExpandingTheirTern.value = withTiming(
                    isExpandingTheirTern.value == 1 ? 0 : 1,
                    { duration: 300 }
                  )
                }}
                disabled={!theirTernConversation.length ? true : false}
                style={[
                  styles.sectionHeaderContainer,
                  dynamicCSS('opacity', theirTernConversation.length ? 1 : 0),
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
                onSelected={() => onChatPress(item)}
              />
            ))}
          </Animated.View>
        </Animated.View>
      </AnimatedScrollView>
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
