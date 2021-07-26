import React from 'react'
import { FlatList, View } from 'react-native'
import ChatItem from '../../components/ChatItem/ChatItem'
import { Chat } from '../../models/chat.model'
import { MatchesProps } from './Matches.props'

const mockChats: Chat[] = [
  {
    id: '123qwe',
    firstName: 'Amanda',
    lastName: 'Shepherd',
    photo: 'https://media.resources.festicket.com/www/artists/alicia-keys.jpg',
    read: false,
    lastMessage: `How's your weekend going?`,
  },
  {
    id: '123aasd1',
    firstName: 'Charlotte',
    lastName: '',
    photo:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcB0jYNNpxhQD9JxRJ2HjMRR8-kzhVE3pr4w&usqp=CAU',
    read: true,
  },
  {
    id: '123dfg',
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
      <FlatList
        data={mockChats}
        renderItem={chat => (
          <ChatItem
            chat={chat.item}
            onSelected={() =>
              navigation.push('MESSAGES_NAVIGATOR', {
                chat,
              })
            }
          />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  )
}

export default MatchesScreen
