import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpGenderProps } from './SignUpGender.props'

import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { onboardingProgress } from '../../service/helper'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { palette, typography } from '../../theme'
import { RestyleText } from '../../components/ReStyleText'
import { Box } from '../../components/Box'
import { ReStylePressAble } from '../../components/Pressable/ReStylePressable'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { Divider } from '../../components'
import { EditProfileCheckboxVisibility } from '../../components/EditProfileComponents/EditProfileCheckboxVisibility'
import { SCREEN_HEIGHT } from '../../constants'
import { dynamicCSS } from '../../utils/styleUtils'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled] = useState(false)
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>()
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_GENDER_SCREEN', false)
  )
  const [checked, onCheckBoxChange] = useState<boolean>(true)
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_HEIGHT_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { gender: selectedGender })

        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_HEIGHT_SCREEN'
        )
      },
    }
  )

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      gender: selectedGender,
    })
    addAuthBreadCrumbs('SIGN_UP_GENDER_SCREEN', 'click', 'NEXT')
  }

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_GENDER_SCREEN', selectedGender))
  }, [selectedGender])

  return (
    <>
      <SignUpTemplate
        title={translate('signupGender.whatIsYourGender')}
        disabled={disabled || !selectedGender}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <Box marginTop={'xxl'} marginHorizontal={'ten'}>
          <RestyleText
            fontFamily={typography['poppins']}
            color="grey8"
            fontSize={14}>
            {translate('signupGender.gatherUserAreMatchedBasedOnTheseTwoSexes')}
          </RestyleText>
          <Box
            style={dynamicCSS('marginTop', '16%')}
            paddingLeft={'five'}
            paddingRight={'xl'}>
            <TouchableOpacity
              onPress={() => {
                setSelectedGender('MALE')
                ampli.pickGender({ gender: 'MALE' })
                addAuthBreadCrumbs(
                  'SIGN_UP_GENDER_SCREEN',
                  'click',
                  'Pick Gender',
                  { click: 'MALE' }
                )
              }}
              style={styles.radioButtonContainer}>
              <RestyleText
                fontSize={16}
                fontFamily={typography['poppins-medium']}>
                {translate('signupGender.man')}
              </RestyleText>
              <ReStylePressAble
                onPress={() => {
                  setSelectedGender('MALE')
                  ampli.pickGender({ gender: 'MALE' })
                  addAuthBreadCrumbs(
                    'SIGN_UP_GENDER_SCREEN',
                    'click',
                    'Pick Gender',
                    { click: 'MALE' }
                  )
                }}
                style={
                  selectedGender === 'MALE'
                    ? styles.radioSelected
                    : styles.radioUnselect
                }
              />
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              onPress={() => {
                setSelectedGender('FEMALE')
                ampli.pickGender({ gender: 'FEMALE' })
                addAuthBreadCrumbs(
                  'SIGN_UP_GENDER_SCREEN',
                  'click',
                  'Pick Gender',
                  { click: 'FEMALE' }
                )
              }}
              style={styles.radioButtonContainer}>
              <RestyleText
                fontSize={16}
                fontFamily={typography['poppins-medium']}>
                {translate('signupGender.women')}
              </RestyleText>
              <ReStylePressAble
                style={
                  selectedGender === 'FEMALE'
                    ? styles.radioSelected
                    : styles.radioUnselect
                }
              />
            </TouchableOpacity>
          </Box>
        </Box>

        <Box
          marginHorizontal={'ten'}
          position="absolute"
          bottom={SCREEN_HEIGHT * 0.2}
          paddingLeft={'ten'}>
          <EditProfileCheckboxVisibility
            onPress={() => onCheckBoxChange(!checked)}
            checked={checked}
          />
        </Box>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpGenderScreen

const styles = StyleSheet.create({
  radioUnselect: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: palette.grey6,
    marginVertical: 14,
    marginRight: -3,
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginVertical: 14,
    marginRight: -3,
    borderColor: palette.primary,
    borderWidth: 7,
  },
  radioButtonContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 5,
  },
})
