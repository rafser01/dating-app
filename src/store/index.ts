import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import Config from 'react-native-config'

import rootReducer from './rootReducer'

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) => {
    return Config.REDUX_LOGGING === 'true'
      ? getDefaultMiddleware().concat(logger)
      : getDefaultMiddleware()
  },
})

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
export * from './user'

export default store
