import React, { useState } from 'react'
import { SafeAreaView, View, TouchableOpacity, ScrollView } from 'react-native'
import styled from 'styled-components/native'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import useOnceCall from '../../../hooks/use-one-call/use-one-call'
import { getMe, updateUserProfile } from '../../../fetchers/users'
import {
  TUserUpdateRequest,
  TUser,
  TMatchOption,
} from '../../../fetchers/users.types'
import Text from '../../../components/Text'
import ArrowLeftIcon from '../../../assets/icons/arrow-left.png'
import { Divider } from 'react-native-paper'
import SelectMode from '../../../components/SelectMode'
import { MatchOption } from '../../../types/api/match-option'
import { theme } from '../../../theme'
import messageHandler from '../../../utils/message-handler'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'
import { AMPLITUDE_CHANGE_MODE } from '../../../constants/amplitude'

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
  onCancel: () => void
  onSuccess: () => void
}

const SettingsMode = ({ onCancel, onSuccess }: SettingsModeProps) => {
  const queryClient = useQueryClient()
  const [selectedMode, setSelectMode] = useState<TMatchOption | null>(null)

  const { data: user, isLoading: loadingUser } = useQuery<TUser, Error>(
    ['Me'],
    () => getMe()
  )

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: () => {
      queryClient.invalidateQueries(['Me'])
      Amplitude.logEventWithPropertiesAsync(AMPLITUDE_CHANGE_MODE, {
        location: user?.location,
        mode: user?.match_mode,
      })
      onSuccess()
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      messageHandler.danger(JSON.stringify(err.response.data), false)
    },
  })

  useOnceCall(async () => {
    if (user?.match_mode) {
      setSelectMode(user?.match_mode)
    }
  }, !!user?.match_mode)

  const handleChangeMode = (mode: MatchOption) => {
    setSelectMode(mode)
  }

  const handleDone = async () => {
    await mutateUpdateUserProfile({ match_mode: selectedMode })
  }

  const toCapitalizeFirstLetter = (mode: MatchOption): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  return (
    <SafeAreaView>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          width: SCREEN_WIDTH,
          height: SCREEN_HEIGHT,
          flexDirection: 'column',
          padding: 10,
        }}>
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

        <SettingsModeContent
          style={{
            height: SCREEN_HEIGHT * 0.72,
            justifyContent: 'space-between',
          }}>
          <View>
            <Text
              size={30}
              align="center"
              color="primary"
              weight="bold"
              style={{ marginTop: 20 }}>
              What kind of connection are you looking for ?
            </Text>

            <Text
              size={16}
              align="center"
              color="bold"
              style={{ marginTop: 25 }}>
              {
                "Choose a mode depending on what you're looking for. You can switch this at any time."
              }
            </Text>
            <SelectMode
              value={selectedMode}
              showSubTitle={false}
              onChange={handleChangeMode}
            />
          </View>

          <View
            style={{
              position: 'relative',
              alignSelf: 'center',
              alignItems: 'center',
              marginTop: IS_BIG_SCREEN
                ? SCREEN_HEIGHT * 0.07
                : SCREEN_HEIGHT * 0.035,
            }}>
            <SettingsModeButton
              onPress={handleDone}
              disabled={loadingUser || loadingUpdateUserProfile}>
              <Text
                size={20}
                align="center"
                color="white"
                weight="bold">{`Continue with ${
                (selectedMode && toCapitalizeFirstLetter(selectedMode)) || ''
              }`}</Text>
            </SettingsModeButton>
          </View>
        </SettingsModeContent>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsMode
