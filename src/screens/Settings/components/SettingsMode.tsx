import React, { useState } from 'react'
import { SafeAreaView, View, TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import { useMutation, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import useOnceCall from '../../../hooks/use-one-call/use-one-call'
import { updateUserProfile } from '../../../fetchers/users'
import { TUserUpdateRequest, TMatchOption } from '../../../fetchers/users.types'
import Text from '../../../components/Text'
import ArrowLeftIcon from '../../../assets/icons/arrow-left.png'
import { Divider } from 'react-native-paper'
import SelectMode from '../../../components/SelectMode'
import { MatchOption } from '../../../types/api/match-option'
import { theme } from '../../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'
import { AMPLITUDE_CHANGE_MODE } from '../../../constants/amplitude'
import { translate } from '../../../i18n'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../../store'
import { useDispatch } from 'react-redux'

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
  height: ${SCREEN_HEIGHT * 0.72}px;
  justify-content: space-between;
`
const SettingsModeButton = styled.TouchableOpacity`
  background-color: ${theme.colors.primary}
  border-radius: 50px;
  padding: 10px 10px;
  width: 250px;
`

const SettingsModeScrollView = styled.ScrollView`
  width: ${SCREEN_WIDTH}px;
  height: ${SCREEN_HEIGHT}px;
  padding: 10px;
  flex-direction: column;
`
const SettingsModeButtonContainer = styled.View`
  position: relative;
  align-items: center;
  align-self: center;
  margin-top: ${IS_BIG_SCREEN ? SCREEN_HEIGHT * 0.07 : SCREEN_HEIGHT * 0.035}px;
`
const SettingsModeConnectText = styled(Text)`
  margin-top: 20px;
`
const SettingsModeModeText = styled(Text)`
  margin-top: 25px;
`
interface SettingsModeProps {
  onCancel: () => void
  onSuccess: () => void
}

const SettingsMode = ({ onCancel, onSuccess }: SettingsModeProps) => {
  const queryClient = useQueryClient()
  const [selectedMode, setSelectMode] = useState<TMatchOption | null>(null)

  const { user, isUserFetchLoading: loadingUser } = useSelector(
    (state: RootState) => state.auth
  )

  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: () => {
      dispatch(getUserThunk())
      queryClient.invalidateQueries(['UserRecommendations'])
      Amplitude.setUserPropertiesAsync({ mode: selectedMode })
      Amplitude.logEventWithPropertiesAsync(AMPLITUDE_CHANGE_MODE, {
        location: user?.location,
        mode: selectedMode,
      })
      onSuccess()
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
      <SettingsModeScrollView showsVerticalScrollIndicator={false}>
        <SettingsModeHeader>
          <TouchableOpacity onPress={onCancel}>
            <SettingsModeIcon
              source={ArrowLeftIcon}
              style={{
                tintColor: theme.colors.silverChalice,
              }}
            />
            <Text align="center" color="bold" font="system" size={22}>
              {translate('settings.chooseMode')}
            </Text>
          </TouchableOpacity>
        </SettingsModeHeader>

        <Divider />

        <SettingsModeContent>
          <View>
            <SettingsModeConnectText
              size={20}
              align="center"
              color="primary"
              weight="bold"
              numberOfLines={2}>
              {translate('settings.whatKindOfConnection')}
            </SettingsModeConnectText>

            <SettingsModeModeText size={16} align="center" color="bold">
              {translate('settings.chooseModeDependingOnYourPreferences')}
            </SettingsModeModeText>
            <SelectMode
              value={selectedMode}
              showSubTitle={false}
              onChange={handleChangeMode}
            />
          </View>

          <SettingsModeButtonContainer>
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
          </SettingsModeButtonContainer>
        </SettingsModeContent>
      </SettingsModeScrollView>
    </SafeAreaView>
  )
}

export default SettingsMode
