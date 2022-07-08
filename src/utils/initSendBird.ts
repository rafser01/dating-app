import Config from 'react-native-config'
import SendBird from 'sendbird'

export const initializeSendbord = () => {
  return new SendBird({ appId: Config.SB_APP_ID })
}
