import { Prompt } from '../../models/prompt.model'
import { axios } from '../axios'

class PromptService {
  url = 'prompts'

  getPrompts = async (): Promise<Prompt[]> => {
    const { data } = await axios.get(this.url)
    return data.data
  }
}

export default new PromptService()
