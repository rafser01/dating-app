import React from 'react'
import { TouchableOpacity } from 'react-native'
import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerItemIcon,
} from './Settings.styled'
// import { SettingsProps } from './Settings.props'
import Text from '../../components/Text'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import EditIcon from '../../assets/icons/edit.png'
import SettingIcon from '../../assets/icons/settings.png'

const SettingsScreen = () => {
  const handleMode = () => null
  const handleEdit = () => null
  const handleSetting = () => null

  return (
    <SettingsContainer>
      {/* <SettingsContainerItem>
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
              marginTop: 8,
              tintColor: '#ababab',
            }}
          />
        </TouchableOpacity>
      </SettingsContainerItem> */}
      <SettingsContainerItem>
        <Text size={22}>Edit Profile</Text>
        <TouchableOpacity onPress={handleEdit}>
          <SettingsContainerItemIcon source={EditIcon} />
        </TouchableOpacity>
      </SettingsContainerItem>
      {/* <SettingsContainerItem>
        <Text size={22}>Account</Text>
        <TouchableOpacity onPress={handleSetting}>
          <SettingsContainerItemIcon source={SettingIcon} />
        </TouchableOpacity>
      </SettingsContainerItem> */}
    </SettingsContainer>
  )
}

export default SettingsScreen
