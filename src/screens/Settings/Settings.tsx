import React, { useState, useEffect } from 'react'
import { Modal } from 'react-native'
import { TouchableOpacity } from 'react-native'
import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerItemIcon,
} from './Settings.styled'
import Text from '../../components/Text'
import EditIcon from '../../assets/icons/edit.png'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import SettingsEditPofile from './components/SettingsEditPofile'
import SettingIcon from '../../assets/icons/settings.png'
import SettingsMode from './components/SettingsMode'
import { useAuthContext } from '../../contexts/auth'
import { MatchOption } from '../../types/api/match-option'

const SettingsScreen = () => {
  const { user } = useAuthContext()
  const [mode, setMode] = useState<MatchOption | null | undefined>(
    (user && user.match_mode) || null
  )
  const [showModalEditProfile, setShowModalEditProfile] =
    useState<boolean>(false)
  const [showModalMode, setShowModalMode] = useState<boolean>(false)

  const handleMode = () => setShowModalMode(preValue => !preValue)
  const handleEdit = () => setShowModalEditProfile(preValue => !preValue)
  const handleSetting = () => null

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
        <TouchableOpacity onPress={handleMode} style={{ flexDirection: 'row' }}>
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
        </TouchableOpacity>
      </SettingsContainerItem>
      <SettingsContainerItem onPress={handleEdit}>
        <Text size={22}>Edit Profile</Text>
        <TouchableOpacity onPress={handleEdit}>
          <SettingsContainerItemIcon source={EditIcon} />
        </TouchableOpacity>
      </SettingsContainerItem>
      <SettingsContainerItem onPress={handleSetting}>
        <Text size={22}>Account</Text>
        <TouchableOpacity onPress={handleSetting}>
          <SettingsContainerItemIcon source={SettingIcon} />
        </TouchableOpacity>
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
    </SettingsContainer>
  )
}

export default SettingsScreen
