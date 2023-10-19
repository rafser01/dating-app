import React, { useEffect, useState } from 'react'
import {
  KeyboardAvoidingView,
  KeyboardEvent,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import EvilIcons from 'react-native-vector-icons/EvilIcons'

import { Box } from '../../components/Box'
import { ReStyleTextInput, RestyleText } from '../../components/ReStyleText'

import { translate } from '../../i18n'

import { palette, typography } from '../../theme'
import { AddEmailScreenNavigationProp } from '../../navigation/Navigation.type'
import { ActivityIndicator, IconButton } from 'react-native-paper'
import Animated, {
  useAnimatedStyle,
  interpolateColor,
  withTiming,
  useSharedValue,
  Easing,
} from 'react-native-reanimated'
import { isIOS, validateEmail } from '../../utils/helper'
import { useDispatch } from 'react-redux'
import { AppDispatch, getUserThunk } from '../../store'
import { useMutation } from 'react-query'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'
import { setAdjustPan } from 'rn-android-keyboard-adjust'
type Props = {
  navigation: AddEmailScreenNavigationProp
  setShowTab: (v: boolean) => void
}

export const AddEmail: React.FC<Props> = ({ navigation, setShowTab }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [inputEmail, setInputEmail] = useState('')
  const score = useSharedValue(0)
  const bottomMargin = useSharedValue(10)

  const onKeyboardHide = () => {
    if (!isIOS()) {
      bottomMargin.value = withTiming(10, { duration: 500 })
    }
  }

  const onKeyBoardShow = (e: KeyboardEvent) => {
    if (!isIOS()) {
      bottomMargin.value = withTiming(
        Math.round(e.endCoordinates.height) + 10,
        { duration: 500 }
      )
    }
  }

  useKeyboardEvent({
    onKeyBoardDidHide: onKeyboardHide,
    onKeyboardDidShow: onKeyBoardShow,
  })
  const showTab = () => {
    if (!isIOS()) {
      setShowTab(true)
    }
  }

  useEffect(() => {
    if (inputEmail?.length > 5) {
      const isValid = validateEmail(inputEmail)
      if (isValid && score.value == 0) {
        score.value = withTiming(1, {
          duration: 500,
          easing: Easing.inOut(Easing.ease),
        })
      } else if (score.value == 1) {
        score.value = withTiming(0, {
          duration: 500,
          easing: Easing.inOut(Easing.ease),
        })
      }
    } else {
      if (score.value == 1) {
        score.value = withTiming(0, {
          duration: 500,
          easing: Easing.inOut(Easing.ease),
        })
      }
    }
  }, [inputEmail])
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        setLoading(false)
        dispatch(getUserThunk())
        navigation.navigate('DISCOVER_SCREEN')
        showTab()
      },
      onMutate: () => setLoading(true),
      onError: () => {
        setLoading(false)
        dispatch(getUserThunk())
        navigation.navigate('DISCOVER_SCREEN')
        showTab()
      },
    }
  )

  const nextButtonStyle = useAnimatedStyle(() => ({
    padding: 10,
    right: 20,
    bottom: bottomMargin.value,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: interpolateColor(
      score.value,
      [0, 1],
      [palette.grey7, palette.white]
    ),
  }))
  const AnimatedTouchableComponent =
    Animated.createAnimatedComponent(TouchableOpacity)
  useEffect(() => {
    if (Platform.OS == 'android') {
      setAdjustPan()
    }
  }, [])

  return (
    <Box backgroundColor={'primary'} flex={1}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS == 'ios' ? 'height' : 'padding'}>
        <TouchableOpacity
          style={styles.closeIconPressAble}
          onPress={() => {
            navigation.navigate('DISCOVER_SCREEN')
            showTab()
          }}>
          <EvilIcons
            style={styles.closeIcon}
            color={'white'}
            name="close"
            size={25}
          />
        </TouchableOpacity>
        <Box marginTop={'xl'}>
          <RestyleText
            fontSize={28}
            fontFamily={typography.timesBold}
            fontWeight="700"
            color="white">
            {translate('signupEmail.whatisYourEmailAddress')}
          </RestyleText>
        </Box>
        <Box>
          <RestyleText
            marginTop={'ten'}
            color="grey5"
            fontWeight="100"
            fontSize={13}
            fontFamily={'Poppins-Regular'}>
            {translate('signupEmail.weuseToRecoverAccount')}
          </RestyleText>
        </Box>
        <Box
          marginTop={'xl'}
          backgroundColor="white"
          borderRadius={8}
          height={40}
          justifyContent="center">
          <ReStyleTextInput
            autoCapitalize={'none'}
            onChangeText={setInputEmail}
            value={inputEmail}
            paddingHorizontal={'ten'}
            autoFocus
            placeholder={translate('settings.addYourEmailAddressHere')}
          />
        </Box>

        <AnimatedTouchableComponent
          onPress={() => mutateUpdateUserProfile({ email: inputEmail.trim() })}
          disabled={score.value == 0 ? true : false}
          style={nextButtonStyle}>
          {loading ? (
            <ActivityIndicator color={palette.primary} />
          ) : (
            <IconButton
              icon="chevron-right"
              color={palette.primary}
              size={38}
            />
          )}
        </AnimatedTouchableComponent>
      </KeyboardAvoidingView>
    </Box>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.primary,
    paddingHorizontal: 30,
    marginTop: '15%',
  },
  closeIconPressAble: { padding: 0, marginLeft: -20 },
  closeIcon: { padding: 0, margin: 0 },
})
