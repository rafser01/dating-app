import { Prompt } from '../../models/prompt.model'
import { logger } from '../../utils/logger'
import { axios } from '../axios'

class PromptService {
  url = 'prompts'

  getPrompts = async (): Promise<Prompt[]> => {
    const { data } = await axios.get(this.url)
    logger.info('Prompts: ', data)
    return data.data
  }
}

export default new PromptService()
