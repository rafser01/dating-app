import React, { useMemo, useState } from 'react'
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useSelector } from 'react-redux'

import { RootState } from '../../store'

import { RestyleText } from '../ReStyleText'
import { Box } from '../Box'
import { typography } from '../../theme'

import { SCREEN_HEIGHT } from '../../constants'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { CHAT_ITEM_HEIGHT } from '../ChatItem/ChatItem.styled'
import RightArrowIconSource from '../../assets/icons/arrow-right.png'
import { TConversation } from '../../fetchers/conversations.types'
import { FullScreenLoader } from '../Loader/FullScreenLoader'
import FastImage from 'react-native-fast-image'
const ChatList = ({ authUser, onChatPress }: ChatListProps) => {
  // const dispatch = useDispatch<AppDispatch>()
  const { isConversationsLoading, conversations } = useSelector(
    (state: RootState) => state.matches
  )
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
  const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

  const [theirTernMessages, setTheirTernMessages] = useState<TConversation[]>(
    []
  )
  const [yourTernMessages, setYourTernMessages] = useState<TConversation[]>([])
  const numberOfYourTernMessages = useSharedValue(0)
  const numberOfTheirTernMessages = useSharedValue(0)
  useMemo(() => {
    if (!conversations?.data) return
    const data = conversations?.data?.filter((item) => item.members?.length > 1)
    const theirTernMessages = data?.filter(
      (item) =>
        item.last_message?.user?.user_id == authUser?.id &&
        !item?.last_message?.message.includes('start the chat')
    )
    const yourTernMessages = data?.filter(
      (item) =>
        item.last_message?.user?.user_id != authUser?.id ||
        item?.last_message?.message.includes('start the chat')
    )
    numberOfYourTernMessages.value = withTiming(yourTernMessages?.length, {
      duration: 100,
    })
    numberOfTheirTernMessages.value = withTiming(theirTernMessages?.length, {
      duration: 100,
    })
    setTheirTernMessages(theirTernMessages)
    setYourTernMessages(yourTernMessages)
  }, [conversations?.data])
  const isExpandingYourTern = useSharedValue(1)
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
  }))
  const isExpandingTheirTern = useSharedValue(1)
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
  }))

  return (
    <>
      {isConversationsLoading && <FullScreenLoader />}
      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        style={{ marginBottom: SCREEN_HEIGHT * 0.1 }}>
        <>
          {/** Your Tern */}
          <TouchableOpacity
            onPress={() => {
              isExpandingYourTern.value = withTiming(
                isExpandingYourTern.value == 1 ? 0 : 1,
                { duration: 300 }
              )
            }}
            style={styles.sactionHeaderContainer}>
            <RestyleText style={styles.headerTextStyle}>
              {`Your turn (${yourTernMessages?.length})`}
            </RestyleText>
            <AnimatedImage
              source={RightArrowIconSource}
              style={yourTernArrowStyle}
            />
          </TouchableOpacity>
          <Box
            marginHorizontal={'large'}
            height={1}
            marginLeft={'large'}
            backgroundColor="grey6"
            marginTop={'medium'}
          />
          <AnimatedFlatList
            style={yourTernFlatListStyle}
            data={yourTernMessages}
            renderItem={({ item }) => (
              <ChatItem
                authUser={authUser}
                conversation={item}
                onSelected={() => onChatPress(item)}
              />
            )}
            keyExtractor={({ item }) => item?.last_message?.message_id}
          />
        </>

        <>
          {/** Their Tern */}
          <TouchableOpacity
            onPress={() => {
              isExpandingTheirTern.value = withTiming(
                isExpandingTheirTern.value == 1 ? 0 : 1,
                { duration: 300 }
              )
            }}
            style={styles.sactionHeaderContainer}>
            <RestyleText style={styles.headerTextStyle}>
              {`Their turn (${theirTernMessages?.length})`}
            </RestyleText>
            <AnimatedImage
              source={RightArrowIconSource}
              style={theirTernArrowStyle}
            />
          </TouchableOpacity>
          <Box
            marginHorizontal={'large'}
            height={1}
            marginLeft={'large'}
            backgroundColor="grey6"
            marginTop={'medium'}
          />
          <AnimatedFlatList
            style={theirTernFlatListStyle}
            data={theirTernMessages}
            renderItem={({ item }) => (
              <ChatItem
                authUser={authUser}
                conversation={item}
                onSelected={() => onChatPress(item)}
              />
            )}
            keyExtractor={({ item }) => item?.last_message?.message_id}
          />
        </>
      </AnimatedScrollView>
    </>
  )
}

export default ChatList

const styles = StyleSheet.create({
  sactionHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
    marginVertical: 10,
  },
  headerTextStyle: { fontFamily: typography['poppins-medium'], fontSize: 14 },
})
