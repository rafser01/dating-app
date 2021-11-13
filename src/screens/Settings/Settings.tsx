import React, { useState, useEffect } from 'react'
import { Modal, View, TouchableOpacity } from 'react-native'
import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerUserItem,
  SettingsContainerItemIcon,
  SettingsUserContainer,
  SettingsUserImageContainer,
  SettingsUserNameContainer,
} from './Settings.styled'
import Text from '../../components/Text'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import SettingsEditPofile from './components/SettingsEditPofile'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PenIcon from '../../assets/icons/pen.png'
import HandIcon from '../../assets/icons/hand-wave.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import SettingsMode from './components/SettingsMode'
import { useAuthContext } from '../../contexts/auth'
import { MatchOption } from '../../types/api/match-option'
import { SettingsProps } from '.'
import { useUserContext } from '../../contexts/user'
import WebViewModal from '../../components/WebViewModal'
import { HELP_URL } from '../../constants/urls'
import { typography } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'
import { useUserImageContext, useUserImages } from '../../contexts/user-image'
import { ScrollView } from 'react-native-gesture-handler'
import { SCREEN_WIDTH } from '../../constants/layout'
import SettingsPremium from './components/SettingsPremium'

const SettingsScreen = ({ navigation }: SettingsProps) => {
  const { user } = useAuthContext()
  const { userLocation } = useUserContext()
  const { getUserImages } = useUserImageContext()
  const userImages = useUserImages(user?.id)
  const { userPreference, showPreferenceModal, setShowModal } = useUserContext()
  const [mode, setMode] = useState<MatchOption | null | undefined>(
    (user && user.match_mode) || null
  )

  const [showHelpForm, setShowHelpForm] = useState(false)
  const [userImage, setUserImage] = useState(userImages[0]?.url)

  const [editProfileModalOpen, setEditProfileModalOpen] =
    useState<boolean>(false)
  const [modeModalOpen, setModeModalOpen] = useState<boolean>(false)
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false)
  const [premiumModal, setPremiumModal] = useState<boolean>(false)
  const toggleEditProfileModal = () => setEditProfileModalOpen(open => !open)
  const toggleModeModal = () => setModeModalOpen(open => !open)
  const toggleAccountModal = () => setAccountModalOpen(open => !open)
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [plan, setPlan] = useState<string | null>('')

  useEffect(() => {
    if (userImages.length === 0) {
      getUserImages(user?.id)
    } else if (userImages.length > 0) {
      setUserImage(userImages[0]?.url)
    }
  }, [])

  useEffect(() => {
    if (user && user.premium) {
      setIsPremium(true)
    }
  }, [user])

  const handleDoneMode = (updateMode: MatchOption) => {
    setMode(updateMode)
    toggleModeModal()
  }

  const togglePremiumModal = () => {
    setPremiumModal(!premiumModal)
    setPlan('')
  }

  const handlePremium = () => {
    if (plan === '1 MONTH') {
      const price = 24.99
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === '3 MONTH') {
      const price = 59.97
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === '6 MONTH') {
      const price = 77.94
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === 'LIFETIME') {
      const price = 119.99
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
  }

  const toCapitalizeFirstLetter = (mode: string): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  const showLocationName = () => {
    let placeName = ''
    if (user && user.location) {
      placeName = user.location
    }
    if (userLocation) {
      placeName = userLocation
    }
    return placeName
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={toggleEditProfileModal}>
          <SettingsUserContainer>
            {userImage && (
              <SettingsUserImageContainer source={{ uri: userImage }} />
            )}
          </SettingsUserContainer>
          <SettingsUserNameContainer onPress={toggleEditProfileModal}>
            <SettingsContainerItemIcon
              source={PenIcon}
              style={{
                width: 16,
                height: 16,
              }}
            />
            <Text
              align="center"
              size={18}
              style={{
                fontFamily: `${typography.nats}`,
                width: 35,
                lineHeight: 25,
                marginBottom: 0,
              }}>
              {user?.first_name}
            </Text>
          </SettingsUserNameContainer>
        </SettingsContainerUserItem>
        {!isPremium && (
          <TouchableOpacity
            onPress={togglePremiumModal}
            style={{
              backgroundColor: '#842BD7',
              borderRadius: 25,
              height: 50,
              width: SCREEN_WIDTH * 0.5,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              marginVertical: 10,
            }}>
            <Text
              size={22}
              style={{ color: 'white', fontFamily: `${typography.nats}` }}>
              Upgrade to Premium
            </Text>
          </TouchableOpacity>
        )}
        <SettingsContainerItem onPress={toggleModeModal}>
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
                color: '#ababab',
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {mode ? toCapitalizeFirstLetter(mode) : 'Select Mode'}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: '#ababab',
              }}
            />
          </View>
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Preferences
          </Text>
          <SettingsContainerItemIcon source={PreferenceIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={toggleAccountModal}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Account
          </Text>
          <SettingsContainerItemIcon source={SettingIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowHelpForm(true)}>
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
                color: '#ababab',
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {toCapitalizeFirstLetter(showLocationName())}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: '#ababab',
              }}
            />
          </View>
        </SettingsContainerItem>

        <Modal
          animationType="slide"
          transparent={false}
          visible={editProfileModalOpen}>
          <SettingsEditPofile
            onDone={toggleEditProfileModal}
            onCancel={toggleEditProfileModal}
          />
        </Modal>
        <Modal
          animationType="slide"
          transparent={false}
          visible={modeModalOpen}>
          <SettingsMode
            value={mode}
            onDone={handleDoneMode}
            onCancel={toggleModeModal}
          />
        </Modal>
        <Modal animationType="slide" transparent={true} visible={premiumModal}>
          <SettingsPremium
            onCancel={togglePremiumModal}
            onSubscribe={handlePremium}
            setPlan={setPlan}
          />
        </Modal>

        <AccountModal
          visible={accountModalOpen}
          onRequestClose={() => setAccountModalOpen(false)}
        />
        <WebViewModal
          uri={HELP_URL}
          visible={showHelpForm}
          onRequestClose={() => {
            setShowHelpForm(false)
          }}
        />
        <PreferenceModal
          userPreference={userPreference}
          visible={showPreferenceModal}
          onHandleModal={() => {
            setShowModal(!showPreferenceModal)
          }}
        />
      </SettingsContainer>
    </ScrollView>
  )
}

export default SettingsScreen
