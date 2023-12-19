import { combineReducers } from '@reduxjs/toolkit'
import user from './user/User.slice'
import matches from './matches'
import common from './common'
import likes from './likes'
import navigation from './navigation'
import SignupSlice from './signup/Signup.slice'
import KeyboardSlice from './common/keyboard/Keyboard.slice'
const rootReducer = combineReducers({
  auth: user,
  matches: matches,
  commonStore: common,
  likes: likes,
  signupStore: SignupSlice,
  navigationStore: navigation,
  keyboardSlice: KeyboardSlice,
})

export type ReduxState = ReturnType<typeof rootReducer>
export default rootReducer
