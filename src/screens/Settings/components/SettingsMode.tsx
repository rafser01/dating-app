import React, { useState } from 'react'
import { SafeAreaView, View, Image, TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import Text from '../../../components/Text'
import ArrowLeftIcon from '../../../assets/icons/arrow-left.png'
import { Divider } from 'react-native-paper'
import SelectMode from '../../../components/SelectMode'
import { MatchOption } from '../../../types/api/match-option'
import { theme } from '../../../theme'
import { useUserContext } from '../../../contexts/user'
import messageHandler from '../../../utils/message-handler'
import { SCREEN_HEIGHT } from '../../../constants/layout'
import { useAuthContext } from '../../../contexts/auth'

const SettingsModeHeader = styled.View`
  position: relative;
  padding: 15px 5px;
  margin-top: 5px;
`

const SettingsModeIcon = styled.Image`
  width: 20px;
  height: 20px;
  top: 3px;
  left: 10px;
  position: absolute;
`

const SettingsModeContent = styled.View`
  padding: 0px 20px;
`
const SettingsModeButton = styled.TouchableOpacity`
  background-color: ${theme.colors.primary}
  border-radius: 50px;
  padding: 10px 10px;
  width: 250px;
`
interface SettingsModeProps {
  value?: MatchOption | null | undefined
  onCancel: () => void
  onDone: (mode: MatchOption) => void
}

const SettingsMode = ({ value, onCancel, onDone }: SettingsModeProps) => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { getMe } = useAuthContext()
  const [selectedMode, setSelectMode] = useState<
    MatchOption | null | undefined
  >(value)

  const handleChangeMode = (mode: MatchOption) => {
    setSelectMode(mode)
  }

  const handleDone = () => {
    updateUserProfile({
      match_mode: selectedMode,
    })
      .then(async () => {
        getMe()
        if (selectedMode) onDone(selectedMode)
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  const toCapitalizeFirstLetter = (mode: MatchOption): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  return (
    <SafeAreaView>
      <SettingsModeHeader>
        <TouchableOpacity onPress={onCancel}>
          <SettingsModeIcon
            source={ArrowLeftIcon}
            style={{
              tintColor: '#ababab',
            }}
          />
          <Text align="center" color="bold" font="system" size={22}>
            Choose mode
          </Text>
        </TouchableOpacity>
      </SettingsModeHeader>
      <Divider />

      <SettingsModeContent>
        <Text
          size={30}
          align="center"
          color="primary"
          weight="bold"
          style={{ marginTop: 20 }}>
          What kind of connection are you looking for ?
        </Text>

        <Text size={16} align="center" color="bold" style={{ marginTop: 25 }}>
          {
            "Choose a mode depending on what you're looking for. You can switch this at any time."
          }
        </Text>
        <SelectMode
          value={selectedMode}
          showSubTitle={false}
          onChange={handleChangeMode}
        />
      </SettingsModeContent>

      <View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          alignItems: 'center',
          top: SCREEN_HEIGHT - 100,
        }}>
        <SettingsModeButton onPress={handleDone} disabled={loadingUpdateUser}>
          <Text
            size={20}
            align="center"
            color="white"
            weight="bold">{`Continue with ${
            (selectedMode && toCapitalizeFirstLetter(selectedMode)) || ''
          }`}</Text>
        </SettingsModeButton>
      </View>
    </SafeAreaView>
  )
}

export default SettingsMode
