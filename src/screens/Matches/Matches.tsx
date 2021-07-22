import React from 'react'
import { View } from 'react-native'
import ChatList from '../../components/ChatList'
import { Chat } from '../../models/message.model'
// import { MatchesProps } from './Matches.props'

import MatchesEmptyState from './components/MatchesEmptyState'
import { MatchesProps } from './Matches.props'

const mockChats: Chat[] = [
  {
    firstName: 'Amanda',
    lastName: 'Shepherd',
    photo: 'https://media.resources.festicket.com/www/artists/alicia-keys.jpg',
    read: false,
    lastMessage: `How's your weekend going?`,
  },
  {
    firstName: 'Charlotte',
    lastName: '',
    photo:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcB0jYNNpxhQD9JxRJ2HjMRR8-kzhVE3pr4w&usqp=CAU',
    read: true,
  },
  {
    firstName: 'Gabby',
    lastName: 'Bradshaw',
    photo:
      'https://static.wikia.nocookie.net/transformers/images/6/63/MeganFox.jpg/revision/latest/scale-to-width-down/645?cb=20140424184434&path-prefix=es',
    read: false,
    lastMessage: `How are you?`,
  },
]

const MatchesScreen = ({ navigation }: MatchesProps) => {
  return (
    <View>
      {mockChats ? (
        <ChatList
          chats={mockChats}
          onSelected={() => {
            console.log('me ejecute')
            navigation.push('MESSAGES_NAVIGATOR')
          }}
        />
      ) : (
        <MatchesEmptyState />
      )}
    </View>
  )
}

export default MatchesScreen
