import SendBird from 'sendbird'
import { env } from '../config/env'

export const initializeSendbord = () => {
  return new SendBird({ appId: env.SB_APP_ID })
}
