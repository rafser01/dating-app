import { Conversation } from '../../models/conversation.model'
import { axios } from '../axios'

class ConversationService {
  getConversations = async (): Promise<Conversation[]> => {
    const res = await axios.get('/conversations')
    return res.data.data
  }
}

export default new ConversationService()
