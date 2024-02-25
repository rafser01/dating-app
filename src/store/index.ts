import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import Config from 'react-native-config'
import { persistStore, persistReducer, createTransform } from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage'
import _ from 'lodash'
import rootReducer from './rootReducer'
import { MESSAGE_QUERY_LIMIT } from '../constants'

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // Add Redux reducers to be whitelisted here
  whitelist: ['auth', 'matches', 'likes'], // mathes and  auth will be persisted
  
}
const messageTransform = createTransform(
  // Transform state on its way to being serialized and persisted.
  (inboundState, key) => {
    // Apply transformation only to the messages part of the state
    if (key === 'messages') {
      const transformedMessages = {};
      Object.keys(inboundState).forEach((messageKey) => {
        // Ensure messages are sorted by date, assuming each message has a `date` property
        const sortedMessages = _.orderBy(inboundState[messageKey], ['date'], ['desc']);
        // Keep only the latest 30 messages
        transformedMessages[messageKey] = sortedMessages.slice(0, MESSAGE_QUERY_LIMIT);
      });
      return transformedMessages;
    }
    return inboundState;
  },
  // No transformation on rehydration
  null,
  // Define a custom state reconciler if needed
);
const persistedReducer = persistReducer({
  key: 'root',
  storage: AsyncStorage,
  // Add Redux reducers to be whitelisted here
  whitelist: ['auth', 'matches', 'likes'], // mathes and  auth will be persisted
  transforms: [
    messageTransform
  ]
}, rootReducer)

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
