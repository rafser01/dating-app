import { axios } from '../axios'
import { ConversationResponse } from './conversation.types'

class ConversationService {
  private url = '/conversations'

  getConversations = async (): Promise<ConversationResponse> => {
    const res = await axios.get(this.url)
    return res.data
  }
}

export default new ConversationService()
