import React from 'react'
import { View } from 'react-native'
import FastImage from 'react-native-fast-image'

import { Text } from '../../../../../components'
import { translate } from '../../../../../i18n'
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
          {translate('discover.thanksForHelping')}
        </Text>
        <FastImage
          style={styles.logoStyle}
          source={require('../../../../../assets/icons/new-logo.png')}
        />
      </View>
    )
  }
  return (
    <SurveyHeader>
      <SurveyHeaderMainText>
        {translate('discover.howDidYouHearAboutUs')}
      </SurveyHeaderMainText>
      <Text style={styles.headerSubtext}>
        {translate('discover.helpUsGrow')}
      </Text>
    </SurveyHeader>
  )
}
