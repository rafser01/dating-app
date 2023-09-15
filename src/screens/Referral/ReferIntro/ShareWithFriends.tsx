import React, { useEffect } from 'react'
import { Box } from '../../../components/Box'
import { ImageBackground, StyleSheet } from 'react-native'
import HelpYourFriendsFullScreenUri from '../../../assets/images/HelpYourFriendsFullScreen.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import { dynamicCSS } from '../../../utils/styleUtils'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { typography } from '../../../theme'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { TReferNavigation } from '../../../navigation/Referral.navigation'
import branch from 'react-native-branch'
import { AppDispatch, updateReferralShareScreenSeen } from '../../../store'
import { useDispatch } from 'react-redux'

type Props = {
  navigation: NativeStackNavigationProp<TReferNavigation>
}
export const ShareWithFriends: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>()
  const share = async () => {
    const shareOptions = {
      messageHeader: translate('refer.wantToDate'),
      messageBody: translate('refer.wantToDate'),
    }
    const linkProperties = {
      feature: 'sharing',
      channel: 'chicago_dc',
    }

    const controlParams = {
      $desktop_url: 'http://example.com/home', // TODO: Update desktop url
      $ios_url: 'http://example.com/ios', // TODO: Update ios url
      $android_url: 'http://example.com/ios', // TODO: Update android url
    }
    const buo = await branch.createBranchUniversalObject('content/test', {
      // TODO: This is the unique identifier for content that will help Branch dedupe across many instances of the same thing. Suitable options: a website with pathing, or a database with identifiers for entities
      title: translate('refer.wantToDate'),
      contentDescription: translate('refer.wantToDate'),
    })
    // eslint-disable-next-line
    const { channel, completed, error } = await buo.showShareSheet(
      // TODO: save in amplitude the status of completed, channel or error
      {
        messageHeader: translate('refer.wantToDate'),
        messageBody: translate('refer.wantToDate'),
        emailSubject: 'Get one free month of Gather'
      },
      linkProperties,
      controlParams
    )

    // DEMO
    if(completed){
      navigation.navigate('Expire30DayTrial')
    }
  }

  useEffect(() => {
    dispatch(updateReferralShareScreenSeen())
  }, [])
  return (
    <Box backgroundColor="black">
      <ImageBackground
        style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
        source={HelpYourFriendsFullScreenUri}>
        <Box style={styles.container}>
          <Box justifyContent="center" alignItems="center">
            <RestyleText
              fontFamily={typography.nats}
              fontSize={24}
              color="white">
              {translate('refer.doYouHaveFriendsIn', {
                places: 'DC or Chicago',
              })}
            </RestyleText>
          </Box>
          <Box style={dynamicCSS('marginTop', 5)}>
            <RestyleText
              fontWeight="500"
              letterSpacing={0.8}
              fontSize={18}
              textAlign="justify"
              color="white">
              {translate('refer.giveThemOneMonthSubscription')}
            </RestyleText>
          </Box>
          <ReStyleButtonContainer
            onPress={share}
            backgroundColor="white"
            marginHorizontal={'xxxl'}
            paddingHorizontal={'xl'}
            style={styles.helpButtonContainer}>
            <RestyleText fontSize={22}>
              {translate('refer.helpMyFriends')}
            </RestyleText>
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            style={styles.laterButtonContainer}
            onPress={() => navigation.goBack()}>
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
  container: { marginTop: SCREEN_HEIGHT * 0.51, paddingHorizontal: 25 },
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
