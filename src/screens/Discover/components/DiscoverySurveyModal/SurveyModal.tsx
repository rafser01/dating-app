import React, { useState } from 'react'
import { HowToReachSurveyModalProps } from './SurveyModal.props'
import Modal from 'react-native-modal'
import { styles } from './SurveyModal.styled'
import { SurveyHeaderContainer } from './components/SurveyHeader'
import { logEventWithPropertiesAsync } from 'expo-analytics-amplitude'
import { KeyboardAvoidingView } from 'react-native'

import {
  SurveyButton,
  SurveyButtonContainer,
  SurveyContainer,
} from '../../../Survey/Survey.styled'
import { FlatList } from 'react-native-gesture-handler'
import { SurveyCheckbox } from '../../../../types/survey-checkbox'
import { SurveyElement } from './components/SurveyElement'
import { HOW_TO_REACH_SURVEY_LIST } from './Survey.constant'
import { Color } from '../../../../theme/color'
import { Text } from '../../../../components'
import { AppDispatch } from '../../../../store'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../../../store/user'
import { AMPLITUDE_HOW_DID_YOU_HEAR_SURVEY } from '../../../../constants/amplitude'
import { translate } from '../../../../i18n'
import { useMutation } from 'react-query'
import { updateUserProfile } from '../../../../fetchers/users'
import { TUserUpdateRequest } from '../../../../fetchers/users.types'
import { captureException } from '../../../../utils/sentry'

export const HowToReachSurveyModal: React.FC<HowToReachSurveyModalProps> = ({
  isVisible,
  isThankYou,
  setSurveyVisible,
  setIsThankYou,
}) => {
  const [surveyList, setSurveyList] = useState(HOW_TO_REACH_SURVEY_LIST)
  const [otherValue, setOtherValue] = useState<string | null>(null)
  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: async () => {
        dispatch(getUserThunk()) // update user in redux store;
        setTimeout(() => {
          setSurveyVisible(false)
        }, 3500)
      },
      onError: (error) => {
        captureException(error as Error, '', '')
        setTimeout(() => {
          setSurveyVisible(false)
        }, 3500)
      },
    }
  )

  const handleCheck = (checkbox: SurveyCheckbox) => {
    const list = [...surveyList]
    const index = list.findIndex(({ id }) => id === checkbox.id)
    list[index] = { ...list[index], checked: checkbox.checked }
    list.forEach((item, i) => {
      if (i != index) {
        list[i].checked = false
      }
    })
    setSurveyList(list)
  }

  const onSubmitHandler = async () => {
    setIsThankYou(true)

    await logAmplitude(surveyList.filter((item) => item.checked)[0].title)
    mutateUpdateUserProfile({ has_seen_survey: true })
  }
  const getValue = (title: string) => {
    switch (title) {
      case surveyList[0].title:
        return 'Ad'
      case surveyList[1].title:
        return 'Banner'
      case surveyList[2].title:
        return surveyList[2].title
      case surveyList[3].title:
        return 'Email'
      case surveyList[4].title:
        return 'Word of Mouth'
      case surveyList[5].title:
        return otherValue
      case 'skip':
        return 'Skip'
    }
  }

  const logAmplitude = async (value: string) => {
    await logEventWithPropertiesAsync(AMPLITUDE_HOW_DID_YOU_HEAR_SURVEY, {
      media: getValue(value),
    })
  }

  const onSkipHandler = async () => {
    await logAmplitude('skip')
    mutateUpdateUserProfile({ has_seen_survey: true })
    setSurveyVisible(false)
  }

  const isDisabled = () => {
    if (
      surveyList.filter((item) => item.checked).length > 0 &&
      surveyList.filter((item) => item.checked)[0].id == '6'
    ) {
      if (otherValue?.length) {
        return false
      } else {
        return true
      }
    }
    return surveyList.filter((item) => item.checked).length == 0
  }
  return (
    <Modal
      isVisible={isVisible}
      style={styles.container}
      animationIn={'slideInUp'}
      onBackdropPress={() => isThankYou && setSurveyVisible(false)}
      animationOut={'slideOutDown'}>
      <KeyboardAvoidingView behavior="position" enabled>
        {/** Header */}
        <SurveyHeaderContainer isThankYou={isThankYou} />
        {/** Body */}
        {!isThankYou && (
          <SurveyContainer style={styles.elementContainer}>
            <FlatList
              data={surveyList || []}
              renderItem={({ item, index }) => {
                return (
                  <SurveyElement
                    title={item.title}
                    checked={item.checked}
                    inputOther={otherValue}
                    onChangeOther={setOtherValue}
                    handleCheck={handleCheck}
                    key={index}
                    item={item}
                  />
                )
              }}
              keyExtractor={(item) => item.id}
              ListFooterComponent={
                <>
                  <SurveyButtonContainer>
                    <SurveyButton
                      disabled={isDisabled()}
                      color={isDisabled() ? Color.DISABLED_COLOR : Color.PURPLE}
                      text={translate('common.submit')}
                      onPress={onSubmitHandler}
                    />
                    <Text onPress={onSkipHandler} style={styles.skipText}>
                      {translate('common.skip')}
                    </Text>
                  </SurveyButtonContainer>
                </>
              }
            />
          </SurveyContainer>
        )}
      </KeyboardAvoidingView>
    </Modal>
  )
}
