import React, { useState } from 'react'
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

const SettingsScreen = () => {
  const [showModalEditProfile, setShowModalEditProfile] =
    useState<boolean>(false)

  const handleMode = () => null
  const handleEdit = () => setShowModalEditProfile(preValue => !preValue)
  const handleSetting = () => null

  return (
    <SettingsContainer>
      <SettingsContainerItem onPress={handleMode}>
        <Text size={22}>Mode</Text>
        <TouchableOpacity onPress={handleMode} style={{ flexDirection: 'row' }}>
          <Text size={18} style={{ color: '#ababab', fontWeight: 'bold' }}>
            {'Dating'}
          </Text>
          <SettingsContainerItemIcon
            source={ArrowRightIcon}
            style={{
              width: 20,
              height: 20,
              marginTop: 6,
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
    </SettingsContainer>
  )
}

export default SettingsScreen
