import React, { useState } from 'react'
import {
  SelectModeContainer,
  SelectModeSubtitle,
  SelectModeOptionContainer,
  SelectModeOption,
  SelectModeOptionTitle,
  SelectModeOptionText,
  SelectModeOptionCheck,
  SelectModeOptionCheckIcon,
  SelectModeOptionTexts,
} from './SelectMode.styled'
import { SelectModeProps } from './SelectMode.props'
import { SafeAreaView } from 'react-native-safe-area-context'
import { theme } from '../../theme'
import { MatchOption } from '../../types/api/match-option'
import { useEffect } from 'react'
import CheckIcon from '../../assets/icons/check-icon.png'

const SelectMode = ({
  showSubTitle = true,
  value,
  onChange,
}: SelectModeProps) => {
  const [mode, setMode] = useState<MatchOption | null | undefined>(value)
  const isFriends = mode === 'FRIENDS'
  const isDate = mode === 'DATE'

  useEffect(() => {
    if (value) setMode(value)
  }, [value])

  useEffect(() => {
    if (mode && onChange) onChange(mode)
  }, [mode])

  return (
    <SafeAreaView>
      <SelectModeContainer>
        {showSubTitle && (
          <SelectModeSubtitle color="paragraph" size={16}>
            {"You'll be able to switch modes later"}
          </SelectModeSubtitle>
        )}

        <SelectModeOptionContainer>
          <SelectModeOption checked={isDate} onPress={() => setMode('DATE')}>
            <SelectModeOptionTexts>
              <SelectModeOptionTitle testID="testIDDate" checked={isDate}>
                Date
              </SelectModeOptionTitle>
              <SelectModeOptionText checked={isDate}>
                Spark something special
              </SelectModeOptionText>
            </SelectModeOptionTexts>
            <SelectModeOptionCheck checked={isDate}>
              <SelectModeOptionCheckIcon
                source={CheckIcon}
                style={{
                  tintColor: isDate
                    ? theme.colors.primary
                    : theme.colors.transparent,
                }}
              />
            </SelectModeOptionCheck>
          </SelectModeOption>
          <SelectModeOption
            checked={isFriends}
            onPress={() => setMode('FRIENDS')}>
            <SelectModeOptionTexts>
              <SelectModeOptionTitle
                size={20}
                testID={'testIDFriends'}
                checked={isFriends}>
                Friends
              </SelectModeOptionTitle>
              <SelectModeOptionText checked={isFriends}>
                Make new friends at every stage of life
              </SelectModeOptionText>
            </SelectModeOptionTexts>
            <SelectModeOptionCheck checked={isFriends}>
              <SelectModeOptionCheckIcon
                source={CheckIcon}
                style={{
                  tintColor: isFriends
                    ? theme.colors.primary
                    : theme.colors.transparent,
                }}
              />
            </SelectModeOptionCheck>
          </SelectModeOption>
        </SelectModeOptionContainer>
      </SelectModeContainer>
    </SafeAreaView>
  )
}

export default SelectMode
