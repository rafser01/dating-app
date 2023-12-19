import React, { useEffect } from 'react'

import { useSendbirdContext } from '../../contexts/senbird'
import MessageList from '../../components/MessageList'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { SafeAreaView, StyleSheet } from 'react-native'
import { palette } from '../../theme'

const ChatScreen = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { conversations, conversation } = useSelector(
    (state: RootState) => state.matches
  )
  const { setUser, setConversations } = useSendbirdContext()

  useEffect(() => {
    if (user) {
      setUser(user)
    }
    if (conversations) {
      setConversations(conversations)
    }
  }, [user?.id, conversations?.data?.length])

  return (
    <SafeAreaView style={styles.chatContainer}>
        {user && <MessageList authUser={user} conversation={conversation} />}
    </SafeAreaView>
  )
}

export default ChatScreen

const styles = StyleSheet.create({
  chatContainer: {
    flex: 1,
    backgroundColor: palette.background
  },
})
