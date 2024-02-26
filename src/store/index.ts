import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import Config from 'react-native-config'
import { persistStore, persistReducer, createTransform } from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage'
import _ from 'lodash'
import rootReducer from './rootReducer'
import { MESSAGE_QUERY_LIMIT } from '../constants'
import { SendbirdIncomingMessage } from '../contexts/senbird'
const messageTransform = createTransform(
  (inboundState, key) => {
    if (key === 'matches') {
      const matches: { [key: string]: unknown } = {} // Define matches with an index signature
      const transformedMessages: {
        [key: string]: [value: SendbirdIncomingMessage[]]
      } = {}
      Object.keys(inboundState).forEach((messageKey) => {
        if (messageKey == 'messages') {
          const messages = inboundState[messageKey]
          Object.keys(messages).forEach((mKey) => {
            const sortedMessages = _.orderBy(messages[mKey], ['date'], ['desc'])
            transformedMessages[mKey] = sortedMessages.slice(
              0,
              MESSAGE_QUERY_LIMIT
            )
          })

          matches['messages'] = transformedMessages
        } else {
          matches[messageKey] = inboundState[messageKey]
        }
      })
      return matches
    }
    return inboundState
  },
  // No transformation on rehydration
  null
  // Define a custom state reconciler if needed
)
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // Add Redux reducers to be whitelisted here
  whitelist: ['auth', 'matches', 'likes'], // mathes and  auth will be persisted
  transforms: [messageTransform],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) => {
    const customizedMiddleWare = getDefaultMiddleware({
      serializableCheck: false,
    })
    return Config.REDUX_LOGGING === 'true'
      ? customizedMiddleWare.concat(logger)
      : customizedMiddleWare
  },
})

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
export * from './user'

export default store
export const persistor = persistStore(store)
