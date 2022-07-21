import React, { useState, useMemo, useEffect } from 'react'
import { Modal, View, Platform } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import Constants from 'expo-constants'
import DeviceInfo from 'react-native-device-info'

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
import { useRouteContext } from '../../contexts/route'
import { getVersion } from '../../utils/version'
import { Subscription } from './SubscriptionModal'
import { Color } from '../../theme/color'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import useSubscription from '../../hooks/use-subscription'

const SettingsScreen = ({ navigation, ...props }: SettingsProps) => {
  const { to } = props.params
  const { user } = useSelector((state: RootState) => state.auth)
  const { openEmailSettings, setOpenEmailSettings } = useRouteContext()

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

  const { rniapInitialized } = useSubscription({})

  console.log({ DeviceInfo, Constants })

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={() => setShowProfileModal(true)}>
          <SettingsUserContainer>
            {user?.avatar_url && (
              <Image
                url={user?.avatar_url}
                style={{
                  borderWidth: 5,
                  borderColor: theme.colors.white,
                  width: 170,
                  height: 170,
                  borderRadius: 85,
                  alignSelf: 'center',
                }}
                loaderStyle={{
                  marginLeft: 80,
                  color: theme.colors.white,
                }}
              />
            )}
          </SettingsUserContainer>
          <SettingsUserNameContainer onPress={() => setShowProfileModal(true)}>
            <SettingsContainerItemIcon
              source={PenIcon}
              style={{
                width: 30,
                height: 30,
              }}
            />
            <Text
              align="center"
              size={20}
              style={{
                fontFamily: `${typography.nats}`,
                width: '100%',
                lineHeight: 32,
                marginBottom: 16,
              }}>
              {user?.first_name}
            </Text>
          </SettingsUserNameContainer>
        </SettingsContainerUserItem>

        {rniapInitialized && !user?.subscription ? (
          <SubscribeContainer
            onPress={() => setIsSubscriptionVisible(!isSubscriptionVisible)}>
            <SubscribeText>Upgrade to premium</SubscribeText>
          </SubscribeContainer>
        ) : null}

        <SettingsContainerItem onPress={() => setShowModeModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Mode
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              size={18}
              style={{
                color: theme.colors.silverChalice,
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {user?.match_mode
                ? toCapitalizeFirstLetter(user?.match_mode)
                : 'Select Mode'}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: theme.colors.silverChalice,
              }}
            />
          </View>
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowPreferencesModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Preferences
          </Text>
          <SettingsContainerItemIcon source={PreferenceIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowAccountModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Account TEST
          </Text>
          <SettingsContainerItemIcon source={SettingIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowHelpModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Help
          </Text>
          <SettingsContainerItemIcon
            source={HandIcon}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </SettingsContainerItem>
        <SettingsContainerItem
          onPress={() =>
            navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'settings' })
          }>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Location
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              size={18}
              style={{
                color: theme.colors.silverChalice,
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {user?.location || ''}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: theme.colors.silverChalice,
              }}
            />
          </View>
        </SettingsContainerItem>
        <SettingsContainerItem>
          <VersionText>
            {`Version: ${version} ${
              `TEST`
              // Constants?.manifest?.slug == 'gather' ? 'production' : 'staging'
              // DeviceInfo.getBundleId().includes('staging') ? 'staging' : 'prod'
            }`}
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
                Gather
              </Text>
              <HeaderButton
                style={{ position: 'absolute', top: 5, left: 20 }}
                onPress={() => setShowProfileModal(false)}>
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
          visible={showAccountModal || !!openEmailSettings}
          expandEmailSettings={!!openEmailSettings}
          onRequestClose={() => {
            setShowAccountModal(false)
            setOpenEmailSettings(false)
          }}
        />
        <WebViewModal
          uri={Url.HELP_URL}
          visible={showHelpModal}
          onRequestClose={() => {
            setShowHelpModal(false)
          }}
        />
        <PreferenceModal
          visible={showPreferencesModal}
          onRequestClose={() => {
            setShowPreferencesModal(false)
          }}
        />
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
