import React, { useState, useMemo, useEffect } from 'react'
import { Modal, View, Platform, TouchableOpacity } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerUserItem,
  SettingsContainerItemIcon,
  SettingsUserNameContainer,
  VersionText,
  SubscribeContainer,
  SubscribeText,
  styles,
  AVATAR_WIDTH,
} from './Settings.styled'
import Text from '../../components/Text'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PenIcon from '../../assets/icons/pen.png'
import HandIcon from '../../assets/icons/hand-wave.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import EditIcon from '../../assets/icons/editPen.png'
import { SettingsProps } from '.'
import WebViewModal from '../../components/WebViewModal'
import { Url } from '../../constants/urls'
import { palette, typography } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'
import app from '../../../app.json'

import { SettingsNavigator } from '../../navigation/Settings.navigator'
import Image from '../../components/Image'
import { getVersion } from '../../utils/version'
import { Subscription } from './SubscriptionModal'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../store'

import Config from 'react-native-config'
import { translate } from '../../i18n'
import { getAvatarImage, getAvatarUrl } from '../../utils/media'
import { useDispatch } from 'react-redux'
import { setOpenEmailSettings } from '../../store/navigation'
import { EmptySectionContainer } from '../../components/EmptySection/EmptySection.styled'
import { RestyleText } from '../../components/ReStyleText'
import { Box } from '../../components/Box'
import { dynamicSpace } from '../../utils/styleUtils'
import { useIAP, withIAPContext } from 'react-native-iap'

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

  const version = useMemo(() => {
    const version = getVersion()
    return version
  }, [app])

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
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={() => setShowProfileModal(true)}>
          <View style={styles.userContainer}>
            {avatarImage && (
              <Image
                url={getAvatarUrl(avatarImage, AVATAR_WIDTH)}
                style={styles.imageStyle}
                loaderStyle={styles.imageLoaderStyle}
              />
            )}
          </View>
          <SettingsUserNameContainer onPress={() => setShowProfileModal(true)}>
            <SettingsContainerItemIcon
              source={PenIcon}
              style={styles.iconStyle}
            />
            <Text align="center" size={20} style={styles.firstName}>
              {user?.first_name}
            </Text>
          </SettingsUserNameContainer>
        </SettingsContainerUserItem>

        {connected &&
        (!user?.subscription || user?.subscription?.from_award) ? (
          <SubscribeContainer
            onPress={() => setIsSubscriptionVisible(!isSubscriptionVisible)}>
            <SubscribeText>
              {translate('settings.upgradeToPremium')}
            </SubscribeText>
          </SubscribeContainer>
        ) : (
          <EmptySectionContainer />
        )}
        <SettingsContainerItem onPress={() => setShowProfileModal(true)}>
          <Text size={22} style={styles.locationLabel}>
            {translate('settings.editProfile')}
          </Text>
          <SettingsContainerItemIcon source={EditIcon} />
        </SettingsContainerItem>

        <SettingsContainerItem onPress={() => setShowPreferencesModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            {translate('settings.preferences')}
          </Text>
          <SettingsContainerItemIcon source={PreferenceIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowAccountModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            {translate('settings.account')}
          </Text>
          <SettingsContainerItemIcon source={SettingIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowHelpModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            {translate('settings.help')}
          </Text>
          <SettingsContainerItemIcon
            source={HandIcon}
            style={styles.iconStyle}
          />
        </SettingsContainerItem>
        <SettingsContainerItem>
          <VersionText>
            {`Version: ${version} ${Config.TARGET_NAME}`}
          </VersionText>
        </SettingsContainerItem>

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
    </ScrollView>
  )
}

export default withIAPContext(SettingsScreen)
