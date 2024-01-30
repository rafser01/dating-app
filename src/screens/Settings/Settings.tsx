import React, { useState, useEffect } from 'react'
import {
  View,
  Platform,
  TouchableOpacity,
  Image as RNImage,
  ImageBackground,
  StyleSheet,
} from 'react-native'

import {
  SettingsContainer,
  SettingsContainerItemIcon,
  styles,
  AVATAR_WIDTH,
} from './Settings.styled'

import AccountModal from '../../components/AccountModal'
import PreferenceIcon from '../../assets/icons/preference.png'
import EditIcon from '../../assets/icons/editPen.png'
import SettingsGearIcon from '../../assets/icons/settingsGear.png'
import { SettingsProps } from '.'
import WebViewModal from '../../components/WebViewModal'
import { Url } from '../../constants/urls'

import PreferenceModal from '../../components/PreferenceModal'

import { SettingsNavigator } from '../../navigation/Settings.navigator'
import Image from '../../components/Image'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../store'

import { translate } from '../../i18n'
import { getAvatarImage, getAvatarUrl } from '../../utils/media'
import { useDispatch } from 'react-redux'
import { setOpenEmailSettings } from '../../store/navigation'
import { RestyleText } from '../../components/ReStyleText'
import { Box } from '../../components/Box'
import { dynamicCSS, dynamicSpace } from '../../utils/styleUtils'
import { useIAP, withIAPContext } from 'react-native-iap'
import { ReStyleButtonContainer } from '../../components/ButtonContainer/ButtonContainer'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import Modal from 'react-native-modal'
import { palette, typography } from '../../theme'
/* font size - iPhone11
 * btn:13
 */
const BTN_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.535)

const SettingsScreen = ({ navigation, ...props }: SettingsProps) => {
  const { connected } = useIAP()
  const { to } = props.params
  const { user } = useSelector((state: RootState) => state.auth)
  const { openEmailSettings } = useSelector(
    (state: RootState) => state.navigationStore
  )
  const dispatch = useDispatch<AppDispatch>()
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false)
  const [showPreferencesModal, setShowPreferencesModal] =
    useState<boolean>(false)
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false)
  const [showAccountModal, setShowAccountModal] = useState<boolean>(false)
  const [showWhatWorksModal, setShowWhatWorksModal] = useState<boolean>(false)

  useEffect(() => {
    if (to && to.includes('account_modal')) {
      setTimeout(() => {
        setShowAccountModal(true)
      }, 500)
    }
  }, [to])

  useEffect(() => {
    if (openEmailSettings) {
      setShowAccountModal(true)
      dispatch(setOpenEmailSettings(false))
    }
  }, [openEmailSettings])

  useEffect(() => {
    dispatch(getUserThunk())
  }, [navigation.isFocused])

  const avatarImage = getAvatarImage(user)
  /*
   * UI Fix: Settings screen hero bg "gather+" g are edge lay in bottom
   */
  return (
    <SettingsContainer>
      {/* =-=-=-= user info =-=-= */}
      <Box
        justifyContent="space-between"
        flexDirection="row"
        alignItems="center">
        <Box flexDirection="row" alignItems="center">
          {avatarImage && (
            <ReStyleButtonContainer onPress={() => setShowProfileModal(true)}>
              <Image
                url={getAvatarUrl(avatarImage, AVATAR_WIDTH)}
                style={styles.imageStyle}
                loaderStyle={styles.imageLoaderStyle}
              />
            </ReStyleButtonContainer>
          )}
          <Box
            width={SCREEN_WIDTH * 0.45}
            paddingLeft={'ten'}
            marginVertical={'medium'}>
            <RestyleText
              style={[
                dynamicCSS('marginBottom', 3),
                dynamicCSS('marginTop', 1),
                styles.fontWeightForAndroidHeader,
              ]}
              fontFamily="poppins"
              fontSize={IS_BIG_SCREEN ? 26 : 28}
              lineHeight={32}
              ellipsizeMode="tail"
              numberOfLines={1}
              color="black">
              {user?.first_name}
            </RestyleText>
            <RestyleText
              style={styles.fontWeightForAndroidSub}
              fontSize={IS_BIG_SCREEN ? 14 : 13}
              lineHeight={15}
              color="black">
              {connected &&
              (!user?.subscription || user?.subscription?.from_award)
                ? translate('common.gatherMember')
                : translate('settings.getherSubscriber')}
            </RestyleText>
          </Box>
        </Box>

        <Box flexDirection="row" alignItems="center">
          <ReStyleButtonContainer onPress={() => setShowProfileModal(true)}>
            <SettingsContainerItemIcon source={EditIcon} />
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            padding={'ten'}
            onPress={() => setShowPreferencesModal(true)}>
            <SettingsContainerItemIcon source={PreferenceIcon} />
          </ReStyleButtonContainer>
          <ReStyleButtonContainer onPress={() => setShowAccountModal(true)}>
            <SettingsContainerItemIcon source={SettingsGearIcon} />
          </ReStyleButtonContainer>
        </Box>
      </Box>
      {/* =-=-=-= hero bg =-=-=-= */}
      <ImageBackground
        source={require('../../assets/images/settingsHeader.png')}
        style={styles.headerBgImgStyle}>
        <Box style={styles.bgOverlay} />
        <RNImage
          style={[
            dynamicCSS('height', SCREEN_HEIGHT * 0.05),
            dynamicCSS('width', SCREEN_WIDTH * 0.35),
          ]}
          source={require('../../assets/images/gatherPlusBW.png')}
        />
        <RestyleText
          fontFamily="poppins-semibold"
          fontSize={IS_BIG_SCREEN ? 15 : 14}
          textAlign="center"
          color="white"
          style={[
            dynamicCSS('width', '70%'),
            styles.fontWeightForAndroidHeader,
          ]}>
          {user?.subscription?.is_subscribed
            ? translate('settings.hereWhatCome')
            : translate('settings.getSeenSooner')}
        </RestyleText>
        {connected &&
        (!user?.subscription || user?.subscription?.from_award) ? (
          <ReStyleButtonContainer
            style={RNstyles.checkItButtonStyle}
            onPress={() => navigation.navigate('SUBSCRIPTION_SCREEN')}>
            <RestyleText
              fontFamily={typography['poppins-medium']}
              style={RNstyles.btnTextStyle}>
              {translate('settings.Upgrade')}
            </RestyleText>
          </ReStyleButtonContainer>
        ) : (
          <ReStyleButtonContainer
            style={RNstyles.checkItButtonStyle}
            onPress={() => navigation.navigate('SUBSCRIPTION_SCREEN')}>
            <RestyleText
              fontFamily={typography['poppins-medium']}
              style={RNstyles.btnTextStyle}>
              {translate('settings.checkItOut')}
            </RestyleText>
          </ReStyleButtonContainer>
        )}
      </ImageBackground>
      {/* =-=-=-= Boost and Superlikes container =-=-=-=- */}
      <Box>
        {/* ---= Boost =--- */}
        {/* <FullWidthButton
          title={translate('settings.boost')}
          subTitle={translate('upgradePremium.2xAsLikely')}
          imgSrc={require('../../assets/icons/boost.png')}
          bg={'green1'}
        /> */}
        {/* ---= superLikes=---- */}
        {/* <FullWidthButton
          title={translate('settings.superLikes')}
          subTitle={translate('upgradePremium.2xAsLikely')}
          imgSrc={require('../../assets/icons/superLikes.png')}
          counter = {1}
          bg={'light_purple1'}
        /> */}
      </Box>

      {/* =-=-=-= what works start =-=-=-= */}
      <Box
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center">
        <ReStyleButtonContainer onPress={() => setShowWhatWorksModal(true)}>
          <Box
            p={'ten'}
            borderRadius={10}
            justifyContent="center"
            height={SCREEN_HEIGHT * 0.075}
            width={SCREEN_WIDTH * 0.44}
            borderColor="grey6"
            borderWidth={1}
            mt={'small'}
            mr={'tiny'}>
            <Box flexDirection="row" alignItems="center">
              <Box
                alignItems="center"
                justifyContent="center"
                height={40}
                width={40}
                borderRadius={25}
                bg="grey12">
                <RNImage
                  source={require('../../assets/icons/lampInSettings.png')}
                  style={[dynamicCSS('height', 30), dynamicCSS('width', 30)]}
                />
              </Box>
              <RestyleText
                style={styles.fontWeightForAndroidHeader}
                fontSize={IS_BIG_SCREEN ? 15 : 14}
                marginLeft={'large'}>
                {translate('settings.whatWorks')}
              </RestyleText>
            </Box>
          </Box>
        </ReStyleButtonContainer>

        <ReStyleButtonContainer onPress={() => setShowHelpModal(true)}>
          <Box
            p={'ten'}
            borderRadius={10}
            justifyContent="center"
            height={SCREEN_HEIGHT * 0.075}
            width={SCREEN_WIDTH * 0.44}
            borderColor="grey6"
            borderWidth={1}
            mt={'small'}
            ml={'tiny'}>
            <Box flexDirection="row" alignItems="center">
              <Box
                alignItems="center"
                justifyContent="center"
                height={40}
                width={40}
                borderRadius={25}
                bg="grey12">
                <RNImage
                  source={require('../../assets/icons/question.png')}
                  style={[dynamicCSS('height', 30), dynamicCSS('width', 30)]}
                />
              </Box>
              <RestyleText
                style={styles.fontWeightForAndroidHeader}
                fontFamily="poppins-semibold"
                fontSize={IS_BIG_SCREEN ? 15 : 14}
                marginLeft={'large'}>
                {translate('settings.HelpCenter')}
              </RestyleText>
            </Box>
          </Box>
        </ReStyleButtonContainer>
      </Box>
      <Modal
        animationType="slide"
        transparent={false}
        visible={showProfileModal}
        presentationStyle="fullScreen"
        style={styles.modal}>
        <>
          <View style={styles.modalHeader}>
            <View style={dynamicSpace(0.33).flex} />
            <View style={styles.modalFirstName}>
              <RestyleText
                fontSize={Platform.OS === 'ios' ? 21 : 20}
                textAlign="center"
                fontWeight={Platform.OS === 'ios' ? 'bold' : '100'}
                fontFamily={typography['poppins-semibold']}
                color="black">
                {user?.first_name}
              </RestyleText>
            </View>
            <TouchableOpacity
              style={styles.doneAction}
              hitSlop={{ top: 15, left: 15, bottom: 15, right: 15 }}
              onPress={() => setShowProfileModal(false)}>
              <Box alignSelf="center">
                <RestyleText
                  fontFamily="Poppins-Medium"
                  fontWeight="600"
                  fontSize={15}
                  color="primary">
                  {translate('common.done')}
                </RestyleText>
              </Box>
            </TouchableOpacity>
          </View>
        </>
        {/* ::: Edit View ::: */}
        <SettingsNavigator />
      </Modal>

      <AccountModal
        visible={showAccountModal}
        expandEmailSettings={!!openEmailSettings}
        onRequestClose={() => {
          setShowAccountModal(false)
        }}
      />
      <WebViewModal
        uri={Url.HELP_URL}
        visible={showHelpModal}
        onRequestClose={() => {
          setShowHelpModal(false)
        }}
      />
      <WebViewModal
        uri={Url.SUPPORT_URL}
        visible={showWhatWorksModal}
        onRequestClose={() => {
          setShowWhatWorksModal(false)
        }}
      />
      {showPreferencesModal && (
        <PreferenceModal
          visible={showPreferencesModal}
          onRequestClose={() => {
            setShowPreferencesModal(false)
          }}
        />
      )}
    </SettingsContainer>
  )
}

export default withIAPContext(SettingsScreen)

const RNstyles = StyleSheet.create({
  checkItButtonStyle: {
    paddingHorizontal: 21,
    paddingVertical: 11,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.white,
    borderRadius: 30,
  },
  btnTextStyle: {
    color: palette.black,
    fontSize: BTN_FONT_SIZE,
  },
})
