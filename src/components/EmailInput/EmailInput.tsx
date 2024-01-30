import React, { useEffect, useMemo, useRef, useState } from 'react'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import AntDesign from 'react-native-vector-icons/AntDesign'

import { Box } from '../Box'
import { ReStyleTextInput, RestyleText } from '../ReStyleText'
import { translate } from '../../i18n'
import { SCREEN_WIDTH } from '../../constants'
import { dynamicCSS } from '../../utils/styleUtils'
import { useDebounce } from 'use-debounce'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { AppDispatch, getUserThunk } from '../../store'
import { validateEmail } from '../../utils/helper'
import { Platform, StyleSheet } from 'react-native'
import { typography } from '../../theme'
import { ReStylePressAble } from '../Pressable/ReStylePressable'
import { DynamicDivider } from '../Divider'
type Props = {
  defaultEmail?: string
}

export const EmailInput: React.FC<Props> = ({ defaultEmail = '' }) => {
  const translateY = useSharedValue(-20)
  const zIndexOfError = useSharedValue(-100)
  const emailErrorOpacity = useSharedValue(0)
  const emailErrorAnimation = useAnimatedStyle(() => ({
    paddingLeft: 5,
    transform: [
      {
        translateY: translateY.value,
      },
    ],
    opacity: emailErrorOpacity.value,
    zIndex: zIndexOfError.value,
  }))

  const iconViewOpacity = useSharedValue(1)
  const iconViewAnimation = useAnimatedStyle(() => ({
    opacity: iconViewOpacity.value,
  }))
  const dispatch = useDispatch<AppDispatch>()
  const [inputEmail, setInputEmail] = useState(defaultEmail)
  const [debounced_email] = useDebounce(inputEmail, 1000)
  const [isEditAble, setEditAble] = useState<boolean>(false)
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )
  const emailInputRef = useRef()

  useMemo(() => {
    if (inputEmail?.length && iconViewOpacity.value != 0) {
      iconViewOpacity.value = withTiming(0, { duration: 500 })
    } else if (inputEmail?.length == 0 && iconViewOpacity.value == 0) {
      iconViewOpacity.value = withTiming(1, { duration: 500 })
      emailErrorOpacity.value = withTiming(0, { duration: 500 })
    }
    if (inputEmail?.length > 5) {
      const isValid = validateEmail(inputEmail)
      if (!isValid) {
        zIndexOfError.value = withTiming(0, { duration: 500 })
        translateY.value = withTiming(-1, { duration: 500 })
        emailErrorOpacity.value = withTiming(1, { duration: 500 })
      } else {
        emailErrorOpacity.value = withTiming(0, { duration: 500 })
      }
    }
  }, [inputEmail])

  useEffect(() => {
    if (validateEmail(debounced_email)) {
      mutateUpdateUserProfile({
        email: debounced_email,
      })
    }
  }, [debounced_email])
  useEffect(() => {
    if (isEditAble) {
      emailInputRef?.current?.focus()
    }
  }, [isEditAble])

  return (
    <Box
      justifyContent="space-between"
      alignItems="center"
      flexDirection="row"
      height={60}
      style={dynamicCSS('paddingVertical', 16)}>
      <Box justifyContent="flex-start">
        <Box
          width={SCREEN_WIDTH * 0.9}
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center">
          <ReStyleTextInput
            ref={emailInputRef}
            editable={isEditAble}
            autoCapitalize="none"
            onChangeText={setInputEmail}
            value={inputEmail}
            autoFocus={false}
            maxWidth={SCREEN_WIDTH * 0.7}
            placeholder={translate('settings.addYourEmailAddressHere')}
            style={styles.discriptionStyle}
          />
          <ReStylePressAble>
            <RestyleText
              onPress={() => {
                setEditAble(!isEditAble)
              }}
              fontSize={15}
              fontFamily={typography['poppins-semibold']}
              color="primary">
              Edit
            </RestyleText>
          </ReStylePressAble>
        </Box>

        <Animated.View style={emailErrorAnimation}>
          <RestyleText color="error">
            {translate('settings.invalidEmailAddress')}
          </RestyleText>
        </Animated.View>
        <DynamicDivider expandRight={true} />
      </Box>
      <Animated.View style={iconViewAnimation}>
        {Platform.OS == 'ios' ? (
          <EvilIcons name="exclamation" size={30} color={'red'} />
        ) : (
          <AntDesign
            style={dynamicCSS('marginBottom', 2)}
            name="exclamationcircleo"
            size={25}
            color={'red'}
          />
        )}
      </Animated.View>
    </Box>
  )
}
const styles = StyleSheet.create({
  discriptionStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: 15,
  },
})
