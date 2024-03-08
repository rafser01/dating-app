import React, { FC, useEffect, useState } from 'react'
import { AirbnbRating } from 'react-native-ratings'

import {
  View,
  TouchableOpacity,
  TextInput,
  Platform,
  Linking,
  Keyboard,
} from 'react-native'
import InAppReview from 'react-native-in-app-review'
import { TFeedback } from './Feedback.props'

import { translate } from '../../i18n'
import { styles } from './Feedback.style'
import { captureException } from '../../utils/sentry'
import { ANDROID_FEEDBACK_LINK, IOS_FEEDBACK_LINK } from '../../constants'
import { useMutation } from 'react-query'
import { addFeedback } from '../../fetchers/feedbacks'
import { TFeedbackRequest } from '../../fetchers/types/feedbacks'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import { AppDispatch, RootState, getUserThunk } from '../../store'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { BottomPrompt } from '../Prompts/BottomPrompt'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { ampli } from '../../ampli'

export const Feedback: FC<TFeedback> = () => {
  const [rating, setRating] = useState<number>(0)
  const [isVisibleRating, setVisibleRating] = useState<boolean>(false)
  const [isVisibleFeedback, setFeedbackVisibility] = useState<boolean>(false)
  const [ratingVisibleType, setRatingVisibleType] = useState<
    'initial' | 'twoWeeks' | 'fourWeeks' | null
  >(null)

  const { conversations } = useSelector((state: RootState) => state.matches)
  const { user } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (!user?.has_responded_rating_prompt && conversations?.data?.length) {
      const numberOfConversations = conversations?.data?.length

      switch (numberOfConversations) {
        case 1:
          if (!user?.has_seen_rating_prompt_initial) {
            // tasks.current.push({
            //   type: 'RATING_PUP_UP',
            //   status: 'pending',
            //   payload: {
            //     sequence: 0,
            //   },
            // })
            showRatePopup(0)
          }
          break
        case 50:
          if (!user?.has_seen_rating_prompt_4_weeks) {
            // tasks.current.push({
            //   type: 'RATING_PUP_UP',
            //   status: 'pending',
            //   payload: {
            //     sequence: 1,
            //   },
            // })
            showRatePopup(1)
          }
          break
      }
    }
  }, [conversations?.data?.length])
  const showRatePopup = (sequence: number) => {
    if (sequence == 0) {
      setRatingVisibleType('initial')
    } else {
      setRatingVisibleType('fourWeeks') // update the variable to 50th match
    }
    setTimeout(() => {
      setVisibleRating(true)
      // tasks.current = tasks.current.map((item) => {
      //   return item
      // })
    }, 3000)
  }

  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateFeedback } = useMutation(
    (body: TFeedbackRequest) => addFeedback(body),
    {
      onError: (error) => {
        captureException(error as Error, '', '')
      },
      onSuccess: () => {
        mutateUpdateUserProfile({
          has_responded_rating_prompt: true,
        })
      },
    }
  )
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )
  const [feedback, setFeedback] = useState<string>('')
  const sendToFeedback = () => {
    if (Platform.OS === 'android') {
      Linking.openURL(ANDROID_FEEDBACK_LINK)
    } else {
      Linking.openURL(IOS_FEEDBACK_LINK)
    }
  }

  useEffect(() => {
    if (ratingVisibleType) {
      switch (ratingVisibleType) {
        case 'initial':
          return mutateUpdateUserProfile({
            has_seen_rating_prompt_initial: true,
          })
        case 'twoWeeks':
          return mutateUpdateUserProfile({
            has_seen_rating_prompt_2_weeks: true,
          })
        default:
          return mutateUpdateUserProfile({
            has_seen_rating_prompt_4_weeks: true,
          })
      }
    }
  }, [ratingVisibleType])

  useEffect(() => {
    setTimeout(() => {
      if (rating < 5 && rating > 0) {
        setFeedbackVisibility(true)
      } else if (rating == 5) {
        mutateFeedback({ rating, text: '' })
        ampli.userFeedbackSubmitted({
          rating,
        })
        setFeedbackVisibility(false)
        if (InAppReview.isAvailable()) {
          setFeedbackVisibility(false)
          setVisibleRating(false)
          InAppReview.RequestInAppReview()
            .then((response) => {
              if (!response) {
                sendToFeedback()
              }
            })
            .catch((error) => {
              captureException(error as Error, '', '')
              sendToFeedback()
            })
        } else {
          sendToFeedback()
        }
      }
    }, 2000)
  }, [rating])

  const getFeedbackComponent = () => {
    return (
      <Box alignItems="center">
        <TextInput
          multiline={true}
          placeholder={translate('common.feedback_input_placeholder')}
          style={styles.feedback_input}
          onChangeText={setFeedback}
          value={feedback}
          returnKeyType="done"
          onKeyPress={(event) => {
            if (event.nativeEvent.key?.toLowerCase() === 'enter') {
              Keyboard.dismiss()
            }
          }}
        />
        <View style={styles.divider}></View>
        <TouchableOpacity
          onPress={() => {
            mutateFeedback({ rating, text: feedback })
            setFeedbackVisibility(false)
            setVisibleRating(false)
            ampli.userFeedbackSubmitted({
              rating,
              feedback,
            })
          }}
          style={styles.not_now}>
          <RestyleText style={styles.not_now_text}>
            {translate('common.continue')}
          </RestyleText>
        </TouchableOpacity>
      </Box>
    )
  }
  return (
    <BottomPrompt
      title={translate('common.feedback')}
      isVisible={isVisibleRating}
      setPromptVisible={setVisibleRating}>
      <AirbnbRating
        defaultRating={0}
        onFinishRating={setRating}
        showRating={false}
        // starImage={StarImage}
      />
      {isVisibleFeedback ? (
        getFeedbackComponent()
      ) : (
        <>
          <View style={styles.sub_line}>
            <RestyleText style={styles.sub_line_text}>
              {translate('common.feedback_placeholder')}
            </RestyleText>
          </View>
        </>
      )}
    </BottomPrompt>
  )
}
