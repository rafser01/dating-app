import React from 'react'
import { useState } from 'react'
import Text from '../../components/Text'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { TouchableOpacity, StyleSheet, View } from 'react-native'
import { logger } from '../../utils/logger'
import { SignUpOTPProps } from './SignUpOTP.props'
import { palette } from '../../theme'
import { useActionSheet } from '@expo/react-native-action-sheet'
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field'
import messageHandler from '../../utils/message-handler'
import ShieldIcon from '../../assets/icons/ShieldIcon.png'
import { SCREEN_HEIGHT } from '../../constants/layout'
import { useUserContext } from '../../contexts/user'

const CELL_COUNT = 6

const SignUpOTPScreen = ({ route, navigation }: SignUpOTPProps) => {
  const { showActionSheetWithOptions } = useActionSheet()
  // const { phone, requestId } = route?.params
  // const { setInCompletedSession } = useAuthContext()
  const { userProfileCompleted, updateUserProfile } = useUserContext()
  const { phone, requestId } = route.params
  const [code, setCode] = useState('')
  const [requestIdCode, setRequestIdCode] = useState<string>(requestId)
  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT })
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  })
  const {
    setIsLoggedIn,
    setInCompletedSession,
    user,
    createOTP,
    registerUserOrLogin,
    loadingOTP,
    loadingLogIn,
  } = useAuthContext()

  const handleGetCode = () => {
    createOTP(phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, ''))
      .then(res => {
        logger.info('OTP', res.otp)
        setRequestIdCode(res.request_id)
      })
      .catch(err => {
        messageHandler.danger(err.message, false)
      })
  }

  // const handleConfirmOTP = () => {
  //   registerUserOrLogin({
  //     requestId: requestIdCode,
  //     otp: code,
  //   })
  //     .then(async () => {
  //       if (route.params.login) {
  //         setInCompletedSession(null)
  //         setIsLoggedIn(true)
  //       } else {
  //         setInCompletedSession('SIGN_UP_EMAIL_SCREEN')
  //         navigation.navigate('SIGN_UP_EMAIL_SCREEN')
  //       }
  //     })
  //     .catch(err => {
  //       messageHandler.danger(err.message, false)

  const handleConfirmOTP = async () => {
    if (code) {
      await registerUserOrLogin({
        requestId: requestIdCode,
        otp: code,
      })
        .then(async () => {
          if (route.params.login) {
            console.log(`user`, user)
            if (!user) {
              setInCompletedSession('SIGN_UP_NAME_SCREEN')
              navigation.navigate('SIGN_UP_NAME_SCREEN')
              return
            }
            if (user && user.profile_completed === false) {
              if (!userProfileCompleted) {
                if (user && user.pending_signup_step) {
                  setInCompletedSession(user.pending_signup_step)
                  navigation.navigate(user.pending_signup_step)
                  return
                } else {
                  await updateUserProfile({
                    pending_signup_step: 'SIGN_UP_NAME_SCREEN',
                  })
                  setInCompletedSession('SIGN_UP_NAME_SCREEN')
                  navigation.navigate('SIGN_UP_NAME_SCREEN')
                  return
                }
              } else {
                setInCompletedSession(null)
                setIsLoggedIn(true)
                return
              }
            } else {
              setInCompletedSession(null)
              setIsLoggedIn(true)
              return
            }
          } else {
            setInCompletedSession('SIGN_UP_NAME_SCREEN')
            navigation.navigate('SIGN_UP_NAME_SCREEN')
          }
        })
        .catch(err => {
          messageHandler.danger(err.message, false)
        })
    }
  }

  const handleNavigateEditNumber = () => {
    setRequestIdCode('')
    setCode('')
    navigation.navigate('SIGN_UP_PHONE_NUMBER_SCREEN')
  }

  const handleShowActionSheetWithOptions = () => {
    const options = ['Send Again', 'Edit Number', 'Cancel']
    const destructiveButtonIndex = 0
    const cancelButtonIndex = 2

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      buttonIndex => {
        switch (buttonIndex) {
          case 0:
            handleGetCode()
            break
          case 1:
            handleNavigateEditNumber()
            break
          default:
            break
        }
      }
    )
  }

  return (
    <>
      <SignUpTemplate
        icon={ShieldIcon}
        title="Enter your verification code"
        disabled={code.length < 6}
        loading={loadingOTP || loadingLogIn}
        onNextPress={handleConfirmOTP}>
        <Text color="paragraph">
          Sent to {phone.replace(/\(|\)/g, '').replace('-', ' ')}
          <Text color="primary" onPress={() => navigation.goBack()}>
            {' '}
            Edit
          </Text>
        </Text>
        <CodeField
          ref={ref}
          {...props}
          value={code}
          autoFocus={true}
          onChangeText={setCode}
          cellCount={CELL_COUNT}
          rootStyle={styles.inputRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          onEndEditing={handleConfirmOTP}
          renderCell={({ index, symbol, isFocused }) => (
            <View
              key={index}
              style={[
                styles.inputCell,
                isFocused && styles.inputCellHighLighted,
              ]}>
              <Text
                size={26}
                weight="400"
                align="center"
                onLayout={getCellOnLayoutHandler(index)}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
        <TouchableOpacity onPress={handleShowActionSheetWithOptions}>
          <Text color="primary">Didn&#39;t get a code?</Text>
        </TouchableOpacity>
      </SignUpTemplate>
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 8,
          backgroundColor: '#000',
          position: 'absolute',
          marginTop: SCREEN_HEIGHT * 0.135,
          marginLeft: 20,
        }}></View>
    </>
  )
}

const styles = StyleSheet.create({
  inputRoot: {
    marginVertical: 30,
  },
  inputCell: {
    fontSize: 40,
    width: 45,
    height: 45,
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    paddingBottom: 10,
    // backgroundColor: 'blue'
  },
  inputCellHighLighted: {
    borderBottomColor: palette.primary,
  },
})

export default SignUpOTPScreen
