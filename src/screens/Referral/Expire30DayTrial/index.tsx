import React from 'react'
import { Box } from '../../../components/Box'
import { ImageBackground, StyleSheet } from 'react-native'
import Expire_30_day_trail from '../../../assets/images/Expire_30_day_trail.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { typography } from '../../../theme'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { TReferNavigation } from '../../../navigation/Referral.navigation'

type Props = {
  navigation: NativeStackNavigationProp<TReferNavigation>
}
export const Expire30DayTrial: React.FC<Props> = ({ navigation }) => {
  return (
    <Box backgroundColor="black">
      <ImageBackground
        style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
        source={Expire_30_day_trail}>
        <Box style={styles.container}>
          <ReStyleButtonContainer
            backgroundColor="white"
            marginHorizontal={'xxxl'}
            paddingHorizontal={'xxl'}
            style={styles.helpButtonContainer}>
            <RestyleText fontSize={22}>
              {translate('refer.upgrade_now')}
            </RestyleText>
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            style={styles.laterButtonContainer}
            onPress={() => {
              // navigation.goBack()
              navigation.navigate('REFERRAL_RESPONSE', {type: 'success'})
            }}>
            <RestyleText
              fontFamily={typography.nats}
              color="white"
              fontSize={24}>
              {translate('refer.maybe_later')}
            </RestyleText>
          </ReStyleButtonContainer>
        </Box>
      </ImageBackground>
    </Box>
  )
}

const styles = StyleSheet.create({
  container: { marginTop: SCREEN_HEIGHT * 0.78, paddingHorizontal: 25 },
  helpButtonContainer: {
    borderRadius: 25,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  laterButtonContainer: {
    borderRadius: 25,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
