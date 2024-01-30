import React, { useEffect, useState } from 'react'
import { HowToReachSurveyModalProps } from './SurveyModal.props'
import Modal from 'react-native-modal'
import { SurveyHeaderContainer } from './components/SurveyHeader'
import { KeyboardAvoidingView, StyleSheet } from 'react-native'

import { SurveyContainer } from '../../../Survey/Survey.styled'
import { FlatList } from 'react-native-gesture-handler'
import { SurveyCheckbox } from '../../../../types/survey-checkbox'
import { SurveyElement } from './components/SurveyElement'
import { HOW_TO_REACH_SURVEY_LIST } from './Survey.constant'
import { AppDispatch } from '../../../../store'
import { useDispatch } from 'react-redux'
import {
  getUserThunk,
  updateHowToReachSurveySeenSequence,
} from '../../../../store/user'
import { translate } from '../../../../i18n'
import { useMutation } from 'react-query'
import { updateUserProfile } from '../../../../fetchers/users'
import { TUserUpdateRequest } from '../../../../fetchers/users.types'
import { captureException } from '../../../../utils/sentry'
import { ampli } from '../../../../ampli'
import { ReStyleButtonContainer } from '../../../../components/ButtonContainer/ButtonContainer'
import { RestyleText } from '../../../../components/ReStyleText'
import { palette, typography } from '../../../../theme'
import { Box } from '../../../../components/Box'

import { dynamicCSS } from '../../../../utils/styleUtils'
import { SCREEN_WIDTH } from '../../../../constants'

const FONT_SIZE = SCREEN_WIDTH * 0.067 * 0.58

export const HowToReachSurveyModal: React.FC<HowToReachSurveyModalProps> = ({
  isVisible,

  setSurveyVisible,
}) => {
  const [surveyList, setSurveyList] = useState(HOW_TO_REACH_SURVEY_LIST)
  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: async () => {
        dispatch(getUserThunk())

        setSurveyVisible(false)
        dispatch(updateHowToReachSurveySeenSequence(true))
      },
      onError: (error) => {
        captureException(error as Error, '', '')

        setSurveyVisible(false)
      },
    }
  )

  useEffect(() => {
    if (isVisible) {
      dispatch(updateHowToReachSurveySeenSequence(false))
    }
  }, [isVisible])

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
    try {
      const item = surveyList.filter((item) => item.checked)[0]
      logAmplitude(surveyList.filter((item) => item.checked)[0].title)
      mutateUpdateUserProfile({
        has_seen_survey: true,
        heard_about_us: item.key as string,
      })
    } catch (error) {
      // capture into sentry
      captureException(error as Error, '', '')
    }
  }

  const logAmplitude = async () => {
    ampli.surveyResponse({
      media: surveyList.filter((item) => item.checked)[0].title || '',
    })
  }

  const isDisabled = () => {
    return surveyList.filter((item) => item.checked).length == 0
  }
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalStyle}
      animationInTiming={400}
      animationOutTiming={400}
      animationIn={'slideInUp'}
      onBackdropPress={() => setSurveyVisible(false)}
      animationOut={'slideOutDown'}>
      <KeyboardAvoidingView behavior="position" enabled>
        {/** Header */}
        <SurveyHeaderContainer closeAction={() => setSurveyVisible(false)} />
        {/** Body */}
        {
          <SurveyContainer style={styles.elementContainer}>
            <FlatList
              data={surveyList || []}
              renderItem={({ item, index }) => {
                return (
                  <SurveyElement
                    title={item?.title}
                    checked={item?.checked}
                    handleCheck={handleCheck}
                    key={index}
                    item={item}
                  />
                )
              }}
              keyExtractor={(item) => item.id}
              ListFooterComponent={
                <Box
                  alignItems="center"
                  style={dynamicCSS('marginBottom', '5%')}>
                  <ReStyleButtonContainer
                    backgroundColor={isDisabled() ? 'grey6' : 'primary'}
                    style={styles.submitButtonContainer}
                    disabled={isDisabled()}
                    onPress={onSubmitHandler}>
                    <RestyleText
                      fontFamily={typography['poppins-semibold']}
                      color={!isDisabled() ? 'white' : 'primary'}
                      style={styles.buttonFont}>
                      {translate('common.submit')}
                    </RestyleText>
                  </ReStyleButtonContainer>
                </Box>
              }
            />
          </SurveyContainer>
        }
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  submitButtonContainer: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 35,
    paddingVertical: 12,
    borderRadius: 30,
  },
  buttonFont: {
    fontSize: FONT_SIZE,
  },
  // previous
  elementContainer: {
    backgroundColor: palette.white,
    paddingTop: 20,
  },
})
