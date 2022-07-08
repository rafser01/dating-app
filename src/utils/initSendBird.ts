import SendBird from 'sendbird'
import Config from 'react-native-config'

export const initializeSendbird = () => {
  return new SendBird({ appId: Config?.SB_APP_ID })
}
