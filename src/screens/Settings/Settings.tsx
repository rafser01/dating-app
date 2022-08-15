import React, { useState, useMemo, useEffect } from 'react'
import { Modal, View, Platform, StyleSheet } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerUserItem,
  SettingsContainerItemIcon,
  SettingsUserContainer,
  SettingsUserNameContainer,
  Header,
  HeaderButton,
  IconButton,
  VersionText,
  SubscribeContainer,
  SubscribeText,
} from './Settings.styled'
import Text from '../../components/Text'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PenIcon from '../../assets/icons/pen.png'
import HandIcon from '../../assets/icons/hand-wave.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import SettingsMode from './components/SettingsMode'
import { SettingsProps } from '.'
import WebViewModal from '../../components/WebViewModal'
import { Url } from '../../constants/urls'
import { theme, typography } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'
import app from '../../../app.json'

import { SettingsNavigator } from '../../navigation/Settings.navigator'
import LeftIcon from '../../assets/icons/left-icon.png'
import Image from '../../components/Image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getVersion } from '../../utils/version'
import { Subscription } from './SubscriptionModal'
import { Color } from '../../theme/color'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import useSubscription from '../../hooks/use-subscription'
import Config from 'react-native-config'
import { translate } from '../../i18n'

const SettingsScreen = ({ navigation, ...props }: SettingsProps) => {
  const { to, openEmailSettings } = props.params
  const { user } = useSelector((state: RootState) => state.auth)

  const [showProfileModal, setShowProfileModal] = useState<boolean>(false)
  const [showModeModal, setShowModeModal] = useState<boolean>(false)
  const [showPreferencesModal, setShowPreferencesModal] =
    useState<boolean>(false)
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false)
  const [showAccountModal, setShowAccountModal] = useState<boolean>(false)
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)
  const toCapitalizeFirstLetter = (mode: string): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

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
    }
  }, [openEmailSettings])

  const { rniapInitialized } = useSubscription({})

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={() => setShowProfileModal(true)}>
          <SettingsUserContainer>
            {user?.avatar_url && (
              <Image
                url={user?.avatar_url}
                style={styles.imageStyle}
                loaderStyle={styles.imageLoaderStyle}
              />
            )}
          </SettingsUserContainer>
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

        {rniapInitialized && !user?.subscription ? (
          <SubscribeContainer
            onPress={() => setIsSubscriptionVisible(!isSubscriptionVisible)}>
            <SubscribeText>
              {translate('settings.upgradeToPremium')}
            </SubscribeText>
          </SubscribeContainer>
        ) : null}

        <SettingsContainerItem onPress={() => setShowModeModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            {translate('settings.mode')}
          </Text>
          <View style={styles.rowCenter}>
            <Text size={18} style={styles.modeTextStyle}>
              {user?.match_mode
                ? toCapitalizeFirstLetter(user?.match_mode)
                : translate('settings.selectMode')}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={styles.arrowRightIcon}
            />
          </View>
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
        <SettingsContainerItem
          onPress={() =>
            navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'settings' })
          }>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            {translate('settings.location')}
          </Text>
          <View style={styles.rowCenter}>
            <Text size={18} style={styles.locationText}>
              {user?.location || ''}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={styles.arrowRightIcon}
            />
          </View>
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
          <SafeAreaView>
            <Header>
              <Text
                size={Platform.OS === 'ios' ? 22 : 20}
                align="center"
                weight="bold"
                font="alata"
                color={Color.PURPLE}>
                {translate('common.gather')}
              </Text>
              <HeaderButton onPress={() => setShowProfileModal(false)}>
                <IconButton source={LeftIcon} />
              </HeaderButton>
            </Header>
          </SafeAreaView>
          <SettingsNavigator />
        </Modal>

        <Modal
          animationType="slide"
          transparent={false}
          visible={showModeModal}>
          <SettingsMode
            onSuccess={() => setShowModeModal(false)}
            onCancel={() => setShowModeModal(false)}
          />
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

export default SettingsScreen

const styles = StyleSheet.create({
  imageStyle: {
    borderWidth: 5,
    borderColor: theme.colors.white,
    width: 170,
    height: 170,
    borderRadius: 85,
    alignSelf: 'center',
  },
  imageLoaderStyle: {
    marginLeft: 80,
    color: theme.colors.white,
  },
  iconStyle: {
    width: 30,
    height: 30,
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationText: {
    color: theme.colors.silverChalice,
    fontWeight: 'bold',
    fontFamily: typography.nats,
  },
  arrowRightIcon: {
    width: 16,
    height: 16,
    tintColor: theme.colors.silverChalice,
  },
  firstName: {
    fontFamily: typography.nats,
    width: '100%',
    lineHeight: 32,
    marginBottom: 16,
  },
  modeTextStyle: {
    color: theme.colors.silverChalice,
    fontWeight: 'bold',
    fontFamily: `${typography.nats}`,
  },
})
