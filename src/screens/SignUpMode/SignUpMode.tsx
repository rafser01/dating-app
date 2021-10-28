import React from 'react'
import { useState } from 'react'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { useUserContext } from '../../contexts/user'
import { MatchOption } from '../../types/api/match-option'
import messageHandler from '../../utils/message-handler'
import SelectMode from '../../components/SelectMode'

const SignUpModeScreen = () => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setIsLoggedIn, setInCompletedSession } = useAuthContext()
  const [option, setOption] = useState<MatchOption>()

  const handleLogin = () => {
    updateUserProfile({
      match_mode: option,
      pending_signup_step: undefined,
    })
      .then(async () => {
        setInCompletedSession(null)
        setIsLoggedIn(true)
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
    <SignUpTemplate
      title="Pick a mode"
      loading={loadingUpdateUser}
      disabled={option === undefined}
      onNextPress={handleLogin}>
      <SelectMode onChange={setOption} />
    </SignUpTemplate>
  )
}

export default SignUpModeScreen
