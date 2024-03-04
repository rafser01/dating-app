import React, { useEffect, useRef, useState } from 'react'
// import { HowToReachSurveyModalProps } from './SurveyModal.props'
import Modal from 'react-native-modal'

import {
  KeyboardAvoidingView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'

import { AppDispatch, RootState } from '../../../../store'
import { useDispatch } from 'react-redux'
import { updateSubscriptionPromptOfYourLikesAtTop } from '../../../../store/user'

import { palette, typography } from '../../../../theme'

import { useSelector } from 'react-redux'
import { SurveyHeaderContainer } from '../DiscoverySurveyModal/components/SurveyHeader'
import { translate } from '../../../../i18n'
import { RestyleText } from '../../../../components/ReStyleText'
import { Box } from '../../../../components/Box'

import { dynamicCSS } from '../../../../utils/styleUtils'
import { useNavigation } from '@react-navigation/native'
import { differenceInCalendarDays } from 'date-fns'
import { SUBSCRIPTION_PROMPT_SHOWN_ON_RECOMMENDATION } from '../../../../constants/config'

export const YourLikesAtTop = () => {
  const { numberOfProfilesExplored, yourLikesAtTopPrompt, user } = useSelector(
    (state: RootState) => state.auth
  )
  const dispatch = useDispatch<AppDispatch>()
  const navigation = useNavigation()
  const [isVisible, setPromptVisible] = useState<boolean>(false)
  const showPrompt = () => {
    //type: '10th_recommendation' | 'weekly'
    // show prompt
    // save into Redux
    // if(type == '10th_recommendation'){
    setTimeout(() => {
      setPromptVisible(true)
      dispatch(updateSubscriptionPromptOfYourLikesAtTop())
    }, 4000)

    // }
  }
  useEffect(() => {
    if (!numberOfProfilesExplored) return
    // at 10th recommendation
    // once a week
    const isSubscribed = user?.subscription

    if (!isSubscribed) {
      if (!yourLikesAtTopPrompt) {
        if (
          numberOfProfilesExplored?.length >=
          SUBSCRIPTION_PROMPT_SHOWN_ON_RECOMMENDATION
        ) {
          showPrompt()
        }
      } else {
        const { hasShownAt10thRecommendation, lastShownAt } =
          yourLikesAtTopPrompt
        if (
          !hasShownAt10thRecommendation &&
          numberOfProfilesExplored?.length >=
            SUBSCRIPTION_PROMPT_SHOWN_ON_RECOMMENDATION
        ) {
          showPrompt()
          return
        } else if (lastShownAt?.length > 1) {
          const earlierDate = lastShownAt[lastShownAt.length - 1]
          const diff = differenceInCalendarDays(
            new Date().getTime(),
            earlierDate
          )
          if (diff > 6) {
            showPrompt()
          }
        }
      }
    }
  }, [numberOfProfilesExplored])

  const slideOutAnimation = useRef('slideOutDown')
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalStyle}
      animationInTiming={400}
      animationOutTiming={400}
      animationIn={'slideInUp'}
      onBackdropPress={() => setPromptVisible(false)}
      animationOut={slideOutAnimation.current}>
      <KeyboardAvoidingView behavior="position" enabled>
        <SurveyHeaderContainer
          titleContainerStyle={dynamicCSS('marginTop', -15)}
          title={translate('subscriptionPrompt.Your likes at the top')}
          closeAction={() => setPromptVisible(false)}
        />

        {
          <Box style={styles.elementContainer}>
            <RestyleText style={styles.description}>
              {translate(
                'subscriptionPrompt.Gather+ gives your likes priority and increases your chances of a match'
              )}
            </RestyleText>

            <Box style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={() => {
                  slideOutAnimation.current = 'slideOutUp'
                  setPromptVisible(false)
                  navigation.navigate('SUBSCRIPTION_SCREEN')
                }}
                style={styles.button}>
                <RestyleText style={styles.buttonText}>
                  {translate('common.Learn more')}
                </RestyleText>
              </TouchableOpacity>
            </Box>
          </Box>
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

  // previous
  elementContainer: {
    backgroundColor: palette.white,
    paddingHorizontal: 35,
    // paddingTop: 15,
  },
  description: { textAlign: 'center', fontSize: 13 },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 50,
    paddingTop: 30,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.primary,
    borderRadius: 30,
    paddingVertical: 13,
    paddingHorizontal: 20,
  },
  buttonText: {
    fontFamily: typography.poppins,
    fontSize: 12,
    color: palette.white,
    fontWeight: '500',
  },
})
