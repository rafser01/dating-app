import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import { env } from '../config/env'

import rootReducer from './rootReducer'

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) => {
    return env.REDUX_LOGGING
      ? getDefaultMiddleware().concat(logger)
      : getDefaultMiddleware()
  },
})

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
export * from './user'

export default store
