import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import Config from 'react-native-config'
import { persistStore, persistReducer } from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage'

import rootReducer from './rootReducer'

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // Add Redux reducers to be whitelisted here
  whitelist: ['auth', 'matches', 'likes'], // mathes and  auth will be persisted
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
