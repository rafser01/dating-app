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

const SettingsScreen = () => {
  const { user, logout } = useAuthContext()
  const [mode, setMode] = useState<MatchOption | null | undefined>(
    (user && user.match_mode) || null
  )
  const [showModalEditProfile, setShowModalEditProfile] =
    useState<boolean>(false)
  const [showModalMode, setShowModalMode] = useState<boolean>(false)
  const [showModalAccount, setShowModalAccount] = useState<boolean>(false)

  const handleMode = () => setShowModalMode(preValue => !preValue)
  const handleEdit = () => setShowModalEditProfile(preValue => !preValue)
  const handleSetting = () => {
    setShowModalAccount(!showModalAccount)
  }

  const handleDoneMode = (updateMode: MatchOption) => {
    setMode(updateMode)
    handleMode()
  }

  const toCapitalizeFirstLetter = (mode: string): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  return (
    <SettingsContainer>
      <SettingsContainerItem onPress={handleMode}>
        <Text size={22}>Mode</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text size={18} style={{ color: '#ababab', fontWeight: 'bold' }}>
            {mode ? toCapitalizeFirstLetter(mode) : 'Select Mode'}
          </Text>
          <SettingsContainerItemIcon
            source={ArrowRightIcon}
            style={{
              width: 20,
              height: 20,
              marginTop: 5,
              tintColor: '#ababab',
            }}
          />
        </View>
      </SettingsContainerItem>
      <SettingsContainerItem onPress={handleEdit}>
        <Text size={22}>Edit Profile</Text>
        <SettingsContainerItemIcon source={EditIcon} />
      </SettingsContainerItem>
      <SettingsContainerItem onPress={handleSetting}>
        <Text size={22}>Account</Text>
        <SettingsContainerItemIcon source={SettingIcon} />
      </SettingsContainerItem>
      <SettingsContainerItem onPress={logout}>
        <Text size={22}>Logout</Text>
      </SettingsContainerItem>
      <Modal
        animationType="slide"
        transparent={false}
        visible={showModalEditProfile}>
        <SettingsEditPofile onDone={handleEdit} onCancel={handleEdit} />
      </Modal>
      <Modal animationType="slide" transparent={false} visible={showModalMode}>
        <SettingsMode
          value={mode}
          onDone={handleDoneMode}
          onCancel={handleMode}
        />
      </Modal>

      <AccountModal
        userNumber={(user && user.mobile_number) || ''}
        visible={showModalAccount}
        onRequestClose={() => setShowModalAccount(false)}
      />
    </SettingsContainer>
  )
}

export default SettingsScreen
