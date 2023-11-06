import React from 'react'
import { useState } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpHeightProps } from './SignUpHeightProps.props'

import { translate } from '../../i18n'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'

import { SignUpSingleAnswerVersion } from '../SignUpSingleAnswer'
import { StyleSheet } from 'react-native'

import { ampli } from '../../ampli'

import { Box } from '../../components/Box'
import { HeightPicker } from '../../components/WheelPicker'
import { AlwaysVisibleLabel } from '../../components/EditProfileComponents/AlwaysVisibleLabel'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { SCREEN_HEIGHT } from '../../constants'
import { MORE_INFO } from '../../components/ProgressBar/ProgressBar.type'
import { dynamicCSS } from '../../utils/styleUtils'
import { IS_IOS } from '../../constants/breakpoint'

const SignUpHeightScreen = ({ navigation }: SignUpHeightProps) => {
  const [disabled] = useState(false)
  const [selectedHeight, setSelectedHeight] = useState(65)
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_SINGLE_ANSWER_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { height: selectedHeight })
        ampli.fillHeight({ height: selectedHeight })
        addAuthBreadCrumbs('SIGN_UP_HEIGHT_SCREEN', 'click', 'Fill Height', {
          click: selectedHeight,
        })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_SINGLE_ANSWER_SCREEN',
          {
            version: SignUpSingleAnswerVersion.WORK,
            typeOfEdit: 'sign_up',
          }
        )
      },
    }
  )

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      height: selectedHeight,
    })
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupHowTallAreYou.howTallAreYou')}
        disabled={disabled || !selectedHeight}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <Box style={dynamicCSS('marginTop', IS_IOS ? 0 : 40)}>
          <HeightPicker
            selectedValue={null}
            onValueChange={setSelectedHeight}
          />
        </Box>
        <Box
          position="absolute"
          top={SCREEN_HEIGHT * 0.5}
          style={styles.alwaysOnVisible}>
          <AlwaysVisibleLabel />
        </Box>
      </SignUpTemplate>

      <ProgressBar step={MORE_INFO.HEIGHT} type="MORE_DETAILS" />
    </>
  )
}

const styles = StyleSheet.create({
  alwaysOnVisible: { width: '110%', flex: 1, paddingHorizontal: 20 },
})

export default SignUpHeightScreen
