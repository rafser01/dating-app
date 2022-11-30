import AsyncStorage from '@react-native-async-storage/async-storage'
import Config from 'react-native-config'
// import SendBird from 'sendbird'
import SendBird, { LogLevel } from '@sendbird/chat'
import {
  GroupChannelModule,
  SendbirdGroupChat,
} from '@sendbird/chat/groupChannel'

export const initializeSendbird = () => {
  // return new SendBird({ appId: Config.SB_APP_ID, localCacheEnabled: true, useAsyncStorageStore: AsyncStorage })
  return SendBird.init({
    appId: Config.SB_APP_ID,
    localCacheEnabled: true,
    useAsyncStorageStore: AsyncStorage,
    modules: [new GroupChannelModule()],
    logLevel: LogLevel.NONE,
  }) as SendbirdGroupChat
}
