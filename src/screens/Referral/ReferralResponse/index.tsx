import React, { useEffect } from 'react'
import { Image, StyleSheet } from 'react-native'

import { Box } from '../../../components/Box'
import { RestyleText } from '../../../components/ReStyleText'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { TReferNavigation } from '../../../navigation/Referral.navigation'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { useRoute } from '@react-navigation/native'
import { translate } from '../../../i18n'
import ReferralSuccess from '../../../assets/images/refer_success.png'
import ReferralFail from '../../../assets/images/refer_failer.png'
import { typography } from '../../../theme'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState, updateAwards } from '../../../store'
import { useDispatch } from 'react-redux'

type Props = {
  navigation: NativeStackNavigationProp<TReferNavigation>
}
export const ReferralResponse: React.FC<Props> = ({ navigation }) => {
  const route = useRoute()
  const { type }: { type: 'success' | 'fail' } = route.params
  const { awards } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    if (awards == 'premium1' || awards == 'premium1_failed') {
      dispatch(updateAwards(null))
    }
  }, [awards])
  const getHeader = () => {
    return (
      <Box justifyContent="center" alignItems="center">
        <Box justifyContent="center" alignItems="center">
          <RestyleText
            fontSize={36}
            fontFamily={typography.sourceSerif4}
            fontWeight="800">
            {type == 'success'
              ? translate('refer.promotionApplied')
              : translate('refer.promotionNot')}
          </RestyleText>
          <RestyleText
            fontSize={36}
            fontFamily={typography.sourceSerif4}
            fontWeight="800">
            {type == 'success'
              ? `${translate('refer.successfully')}${translate(
                  'common.exclamatory_sign'
                )}`
              : translate('refer.applied')}
          </RestyleText>
        </Box>
        <Box marginHorizontal={'xxl'} marginTop={'xxl'}>
          <RestyleText
            textAlign="center"
            fontWeight="400"
            color="deepGray"
            fontSize={type == 'success' ? 18 : 17}
            fontFamily={'Poppins'}>
            {type == 'success'
              ? translate('refer.weHopeYouEnjoyYourFreeOneMonthGatherPremium')
              : translate('refer.EitherYouAreNotANewUserOrAreNotInChicagoOrDC')}
          </RestyleText>
        </Box>
      </Box>
    )
  }

  return (
    <Box paddingHorizontal={'large'}>
      <Box height={SCREEN_HEIGHT * 0.2}></Box>
      {getHeader()}
      <Box justifyContent="center" alignItems="center">
        <Image
          style={type == 'success' ? styles.success_image : styles.fail_image}
          source={type == 'success' ? ReferralSuccess : ReferralFail}
        />
      </Box>

      <ReStyleButtonContainer
        onPress={() => navigation.goBack()}
        backgroundColor="primary"
        style={styles.continueButton}>
        <RestyleText fontSize={18} color="white">
          {translate('common.continue').toUpperCase()}
        </RestyleText>
      </ReStyleButtonContainer>
    </Box>
  )
}

const styles = StyleSheet.create({
  success_image: { width: 360, height: 360 },
  fail_image: { width: 320, height: 320 },
  continueButton: {
    width: SCREEN_WIDTH * 0.8,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: SCREEN_HEIGHT - SCREEN_HEIGHT * 0.12,
    height: 40,
    borderRadius: 20,
  },
})
