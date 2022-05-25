import { combineReducers } from '@reduxjs/toolkit'
import user from './user'
import matches from './matches'
const rootReducer = combineReducers({
  auth: user,
  matches: matches,
})

export type ReduxState = ReturnType<typeof rootReducer>
export default rootReducer
