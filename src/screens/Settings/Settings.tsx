import React, { useState } from 'react'
import { Modal, View } from 'react-native'
import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerItemIcon,
} from './Settings.styled'
import Text from '../../components/Text'
import EditIcon from '../../assets/icons/edit.png'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import SettingsEditPofile from './components/SettingsEditPofile'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import SettingsMode from './components/SettingsMode'
import { useAuthContext } from '../../contexts/auth'
import { MatchOption } from '../../types/api/match-option'
import { SettingsProps } from '.'
import { useUserContext } from '../../contexts/user'

const SettingsScreen = ({ navigation }: SettingsProps) => {
  const { user } = useAuthContext()
  const { userLocation } = useUserContext()
  const [mode, setMode] = useState<MatchOption | null | undefined>(
    (user && user.match_mode) || null
  )
  const [editProfileModalOpen, setEditProfileModalOpen] =
    useState<boolean>(false)
  const [modeModalOpen, setModeModalOpen] = useState<boolean>(false)
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false)
  const toggleEditProfileModal = () => setEditProfileModalOpen(open => !open)
  const toggleModeModal = () => setModeModalOpen(open => !open)
  const toggleAccountModal = () => setAccountModalOpen(open => !open)

  const handleDoneMode = (updateMode: MatchOption) => {
    setMode(updateMode)
    toggleModeModal()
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
    <SettingsContainer>
      <SettingsContainerItem onPress={toggleModeModal}>
        <Text size={22}>Mode</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text size={18} style={{ color: '#ababab', fontWeight: 'bold' }}>
            {mode ? toCapitalizeFirstLetter(mode) : 'Select Mode'}
          </Text>
          <SettingsContainerItemIcon
            source={ArrowRightIcon}
            style={{
              width: 16,
              height: 16,
              marginTop: 7,
              tintColor: '#ababab',
            }}
          />
        </View>
      </SettingsContainerItem>
      <SettingsContainerItem onPress={toggleEditProfileModal}>
        <Text size={22}>Edit Profile</Text>
        <SettingsContainerItemIcon source={EditIcon} />
      </SettingsContainerItem>
      <SettingsContainerItem onPress={toggleAccountModal}>
        <Text size={22}>Account</Text>
        <SettingsContainerItemIcon source={SettingIcon} />
      </SettingsContainerItem>
      <SettingsContainerItem
        onPress={() =>
          navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'settings' })
        }>
        <Text size={22}>Location</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text size={18} style={{ color: '#ababab', fontWeight: 'bold' }}>
            {toCapitalizeFirstLetter(showLocationName())}
          </Text>
          <SettingsContainerItemIcon
            source={ArrowRightIcon}
            style={{
              width: 16,
              height: 16,
              marginTop: 7,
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
      <Modal animationType="slide" transparent={false} visible={modeModalOpen}>
        <SettingsMode
          value={mode}
          onDone={handleDoneMode}
          onCancel={toggleModeModal}
        />
      </Modal>
      <AccountModal
        visible={accountModalOpen}
        onRequestClose={() => setAccountModalOpen(false)}
      />
    </SettingsContainer>
  )
}

export default SettingsScreen
