import { combineReducers } from '@reduxjs/toolkit'
import user from './user/User.slice'
import matches from './matches'
import common from './common'
import likes from './likes'
const rootReducer = combineReducers({
  auth: user,
  matches: matches,
  commonStore: common,
  likes: likes,
})

export type ReduxState = ReturnType<typeof rootReducer>
export default rootReducer
