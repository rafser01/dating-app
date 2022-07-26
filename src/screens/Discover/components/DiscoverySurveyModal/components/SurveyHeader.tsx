import React from 'react'
import { View, Image } from 'react-native'
import { Text } from '../../../../../components'
import {
  styles,
  SurveyHeader,
  SurveyHeaderMainText,
} from '../SurveyModal.styled'
interface Props {
  isThankYou: boolean
}

export const SurveyHeaderContainer: React.FC<Props> = ({ isThankYou }) => {
  if (isThankYou) {
    return (
      <View style={styles.surveryHeaderContainer}>
        <Text style={styles.thankyouText}>
          Thanks for helping grow the flock
        </Text>
        <Image
          style={styles.logoStyle}
          source={require('../../../../../assets/icons/new-logo.png')}
        />
      </View>
    )
  }
  return (
    <SurveyHeader>
      <SurveyHeaderMainText>
        How did you hear about Gather?
      </SurveyHeaderMainText>
      <Text style={styles.headerSubtext}>
        Help us grow the Flock by telling us which of these was most responsible
        for you joining Gather.
      </Text>
    </SurveyHeader>
  )
}
