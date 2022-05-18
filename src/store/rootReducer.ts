import { combineReducers } from '@reduxjs/toolkit'
import user from './user'

const rootReducer = combineReducers({
  auth: user,
  //   data: all api data
})

export type ReduxState = ReturnType<typeof rootReducer>
export default rootReducer
