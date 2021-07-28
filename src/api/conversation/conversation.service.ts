import { Conversation } from '../../models/conversation.model'
import { axios } from '../axios'

class ConversationService {
  url = 'conversations'
  getConversations = async (): Promise<Conversation[]> => {
    const res = await axios.get(this.url)
    return res.data.data
  }
}

export default new ConversationService()
