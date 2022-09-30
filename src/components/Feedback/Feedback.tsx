import React, { FC, useEffect, useState } from 'react'
import { AirbnbRating } from 'react-native-ratings'
import Modal from 'react-native-modal'
import { View, TouchableOpacity, TextInput } from 'react-native'
import { TFeedback } from './Feedback.props'
import Text from '../Text'
import { translate } from '../../i18n'
import { styles } from './Feedback.style'

export const Feedback: FC<TFeedback> = ({ isVisible }) => {
  const [rating, setRating] = useState<number>(0)
  const [isVisibleFeedback, setFeedbackVisibility] = useState<boolean>(false)
  const [feedback, setFeedback] = useState<string>('')
  useEffect(() => {
    setTimeout(() => {
      if (rating < 5 && rating > 0) {
        setFeedbackVisibility(true)
      } else {
        setFeedbackVisibility(false)
      }
    }, 2000)
  }, [rating])

  const getFeedbackComponent = () => {
    return (
      <>
        <TextInput
          multiline={true}
          placeholder={translate('common.feedback_input_placeholder')}
          style={styles.feedback_input}
          onChangeText={setFeedback}
          value={feedback}
        />
        <View style={styles.divider}></View>
        <TouchableOpacity style={styles.not_now}>
          <Text style={styles.not_now_text}>
            {translate('common.continue')}
          </Text>
        </TouchableOpacity>
      </>
    )
  }
  return (
    <Modal style={styles.modal} visible={isVisible}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.header_text}>{translate('common.feedback')}</Text>
        </View>
        <AirbnbRating
          defaultRating={0}
          onFinishRating={setRating}
          showRating={false}
        />
        {isVisibleFeedback ? (
          getFeedbackComponent()
        ) : (
          <>
            <View style={styles.sub_line}>
              <Text align="center" style={styles.sub_line_text}>
                {translate('common.feedback_placeholder')}
              </Text>
            </View>

            <View style={styles.divider}></View>
            <TouchableOpacity style={styles.not_now}>
              <Text style={styles.not_now_text}>
                {translate('common.not_now')}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </Modal>
  )
}
