import React, { useState } from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useDispatch, useSelector } from 'react-redux'
import {
  getConversationsThunk,
  setConversations,
} from '../../store/matches/Match.slice'
import { AppDispatch, RootState } from '../../store'
import { getConversations } from '../../fetchers/conversations'
import { RestyleText } from '../ReStyleText'
import { Box } from '../Box'
import { typography } from '../../theme'
import { ScrollView } from 'react-native-gesture-handler'
import { SCREEN_WIDTH } from '../../constants'

const ChatList = ({ authUser, onChatPress }: ChatListProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const { isConversationsLoading, conversations } = useSelector(
    (state: RootState) => state.matches
  )
  const [loading, setloading] = useState(false)
  const onRefresh = () => {
    dispatch(getConversationsThunk())
  }

  const handleLoadMore = async () => {
    // If total_count > conversation.length then call the api again and
    // Update the offset with conversation.length
    // Get The response and put the data into setConversations.
    if (!(conversations?.total_count && conversations?.data)) return

    if (conversations?.total_count > conversations?.data?.length) {
      setloading(true)
      const conv = await getConversations(conversations?.data?.length)
      conv.data = [...(conversations?.data || []), ...conv.data]
      dispatch(setConversations(conv))
      setloading(false)
    }
  }

  return (
    <>
      <TouchableOpacity
        onPress={()=>alert('hello')}
        style={styles.sactionHeaderContainer}>
        <RestyleText
          style={styles.headerTextStyle}>
          Your turn (2)
        </RestyleText>
        <Image
          source={require('../../assets/icons/arrow-right.png')}
          style={styles.arrowBtnStyle}
        />
      </TouchableOpacity>
      <Box height={1} width={SCREEN_WIDTH} marginLeft={'large'} backgroundColor='grey6' marginTop={'medium'}/>

      <ScrollView
        removeClippedSubviews={false}
        onRefresh={onRefresh}
        refreshing={isConversationsLoading}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0}
        showsVerticalScrollIndicator={false}>
        {conversations?.data.map((item) => (
          <ChatItem
            key={`${item?.last_message?.message_id}`}
            authUser={authUser}
            conversation={item}
            onSelected={() => onChatPress(item)}
          />
        ))}
        {loading && <ActivityIndicator animating={loading} />}
      </ScrollView>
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
  },
  headerTextStyle: { fontFamily: typography['poppins-semibold'], fontSize: 16 },
  arrowBtnStyle: { 
    height: 16,
    width: 16, 
    transform: [{rotate: '-90deg'}]}
})
