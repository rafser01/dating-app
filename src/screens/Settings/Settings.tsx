import React, { useState, useEffect } from 'react'
import {
  Modal,
  View,
  Platform,
  TouchableOpacity,
  Image as RNImage,
  ImageBackground,
} from 'react-native'

import {
  SettingsContainer,
  SettingsContainerItemIcon,
  SubscribeContainer,
  styles,
  AVATAR_WIDTH,
} from './Settings.styled'
import Text from '../../components/Text'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import EditIcon from '../../assets/icons/editPen.png'
import { SettingsProps } from '.'
import WebViewModal from '../../components/WebViewModal'
import { Url } from '../../constants/urls'
import { palette } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'

import { SettingsNavigator } from '../../navigation/Settings.navigator'
import Image from '../../components/Image'
import { Subscription } from './SubscriptionModal'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../store'

import { translate } from '../../i18n'
import { getAvatarImage, getAvatarUrl } from '../../utils/media'
import { useDispatch } from 'react-redux'
import { setOpenEmailSettings } from '../../store/navigation'
import { EmptySectionContainer } from '../../components/EmptySection/EmptySection.styled'
import { RestyleText } from '../../components/ReStyleText'
import { Box } from '../../components/Box'
import { dynamicCSS, dynamicSpace } from '../../utils/styleUtils'
import { useIAP, withIAPContext } from 'react-native-iap'
import { ReStyleButtonContainer } from '../../components/ButtonContainer/ButtonContainer'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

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
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)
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
          <Box paddingLeft={'ten'} marginVertical={'medium'}>
            <RestyleText
              style={[
                dynamicCSS('marginBottom', 5),
                styles.fontWeightForAndroid,
              ]}
              fontFamily="poppins-semibold"
              fontSize={25}
              color="black">
              {user?.first_name}
            </RestyleText>
            <RestyleText
              style={styles.fontWeightForAndroid}
              fontFamily="poppins-semibold"
              fontSize={13}
              color="black">
              {translate('common.gatherMember')}
            </RestyleText>
          </Box>
        </Box>

        <Box flexDirection="row" alignItems="center">
          <ReStyleButtonContainer
            padding={'small'}
            onPress={() => setShowProfileModal(true)}>
            <SettingsContainerItemIcon source={EditIcon} />
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            padding={'small'}
            onPress={() => setShowPreferencesModal(true)}>
            <SettingsContainerItemIcon source={PreferenceIcon} />
          </ReStyleButtonContainer>
          <ReStyleButtonContainer
            padding={'small'}
            onPress={() => setShowAccountModal(true)}>
            <SettingsContainerItemIcon source={SettingIcon} />
          </ReStyleButtonContainer>
        </Box>
      </Box>
      {/* =-=-=-= hero bg =-=-=-= */}
      <ImageBackground
        source={require('../../assets/images/settingsHeader.png')}
        style={styles.headerBgImgStyle}>
        <RNImage
          style={[
            dynamicCSS('height', SCREEN_HEIGHT * 0.04),
            dynamicCSS('width', SCREEN_WIDTH * 0.35),
          ]}
          source={require('../../assets/images/gatherPlusBW.png')}
        />
        <RestyleText
          fontFamily="poppins-semibold"
          fontSize={14}
          textAlign="center"
          color="white"
          style={[dynamicCSS('width', '70%'), styles.fontWeightForAndroid]}>
          {translate('settings.getSeenSooner')}
        </RestyleText>
        {connected &&
        (!user?.subscription || user?.subscription?.from_award) ? (
          <SubscribeContainer
            onPress={() => setIsSubscriptionVisible(!isSubscriptionVisible)}>
            <RestyleText
              style={styles.fontWeightForAndroid}
              fontFamily="poppins-semibold"
              color="black"
              fontSize={IS_BIG_SCREEN ? 13 : 14}>
              {translate('settings.Upgrade')}
            </RestyleText>
          </SubscribeContainer>
        ) : (
          <EmptySectionContainer />
        )}
      </ImageBackground>
      {/* =-=-=-= Boost and Superlikes container =-=-=-=- */}
      <Box>
        {/* ---= Boost =--- */}
        <ReStyleButtonContainer>
          <Box
            p={'ten'}
            borderRadius={10}
            justifyContent="center"
            height={SCREEN_HEIGHT * 0.075}
            width={'100%'}
            borderColor="grey6"
            borderWidth={1}
            marginVertical={'small'}
            mr={'tiny'}>
            <Box flexDirection="row" alignItems="center">
              <Box
                alignItems="center"
                justifyContent="center"
                height={40}
                width={40}
                borderRadius={25}
                bg="green1">
                <RNImage
                  source={require('../../assets/icons/boost.png')}
                  style={[dynamicCSS('height', 28), dynamicCSS('width', 28)]}
                />
              </Box>
              <Box>
                <RestyleText
                  style={styles.fontWeightForAndroid}
                  fontFamily="poppins-semibold"
                  fontSize={IS_BIG_SCREEN ? 16 : 15}
                  marginLeft={'large'}>
                  {translate('settings.boost')}
                </RestyleText>
                <RestyleText
                  fontFamily="poppins"
                  fontSize={IS_BIG_SCREEN ? 14 : 13}
                  marginLeft={'large'}
                  color="black3"
                  marginTop={'two'}>
                  {translate('upgradePremium.2xAsLikely')}
                </RestyleText>
              </Box>
            </Box>
          </Box>
        </ReStyleButtonContainer>
        {/* ---= superLikes=---- */}
        <ReStyleButtonContainer>
          <Box
            p={'ten'}
            borderRadius={10}
            justifyContent="center"
            height={SCREEN_HEIGHT * 0.075}
            width={'100%'}
            borderColor="grey6"
            borderWidth={1}
            marginVertical={'small'}
            mr={'tiny'}>
            <Box flexDirection="row" alignItems="center">
              <Box
                alignItems="center"
                justifyContent="center"
                height={40}
                width={40}
                borderRadius={25}
                bg="light_purple1">
                <RNImage
                  source={require('../../assets/icons/superLikes.png')}
                  style={[dynamicCSS('height', 24), dynamicCSS('width', 24)]}
                />
                {/* =-=-= Boost counter =-=-= */}
                <Box
                  position="absolute"
                  top={-5}
                  right={-5}
                  height={18}
                  width={18}
                  borderRadius={10}
                  bg="primary"
                  alignItems="center"
                  justifyContent="center"
                  borderColor="white"
                  borderWidth={1}>
                  <RestyleText
                    fontFamily="poppins-semibold"
                    fontSize={8}
                    color="white">
                    1
                  </RestyleText>
                </Box>
              </Box>
              <Box flexDirection="column">
                <RestyleText
                  style={styles.fontWeightForAndroid}
                  fontFamily="poppins-semibold"
                  fontSize={IS_BIG_SCREEN ? 16 : 15}
                  marginLeft={'large'}>
                  {translate('settings.superLikes')}
                </RestyleText>
                <RestyleText
                  fontFamily="poppins"
                  fontSize={13}
                  marginLeft={'large'}
                  color="black3"
                  marginTop={'two'}>
                  {translate('upgradePremium.2xAsLikely')}
                </RestyleText>
              </Box>
            </Box>
          </Box>
        </ReStyleButtonContainer>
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
                style={styles.fontWeightForAndroid}
                fontFamily="poppins-semibold"
                fontSize={IS_BIG_SCREEN ? 16 : 15}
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
                style={styles.fontWeightForAndroid}
                fontFamily="poppins-semibold"
                fontSize={IS_BIG_SCREEN ? 16 : 15}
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
        visible={showProfileModal}>
        <>
          <View style={styles.modalHeader}>
            <View style={dynamicSpace(0.33).flex} />
            <View style={styles.modalFirstName}>
              <Text
                size={Platform.OS === 'ios' ? 22 : 20}
                align="center"
                weight="bold"
                font="alata"
                color={palette.black}>
                {user?.first_name}
              </Text>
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
      {isSubscriptionVisible && (
        <Subscription
          close={() => setIsSubscriptionVisible(false)}
          isSubscriptionVisible={isSubscriptionVisible}
        />
      )}
    </SettingsContainer>
  )
}

export default withIAPContext(SettingsScreen)
