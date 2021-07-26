import React, { useState } from 'react'
import { IconButton } from 'react-native-paper'
import {
  SelectModeContainer,
  SelectModeSubtitle,
  SelectModeOptionContainer,
  SelectModeOption,
  SelectModeOptionTitle,
  SelectModeOptionText,
  SelectModeOptionCheck,
  SelectModeOptionTexts,
} from './SelectMode.styled'
import { SelectModeProps } from './SelectMode.props'
import { SafeAreaView } from 'react-native-safe-area-context'
import { theme } from '../../theme'
import { MatchOption } from '../../types/api/match-option'
import { useEffect } from 'react'

const SelectMode = ({
  showSubTitle = true,
  value,
  onChange,
}: SelectModeProps) => {
  const [mode, setMode] = useState<MatchOption | null | undefined>(value)
  const isFriends = mode === 'FRIENDS'
  const isDate = mode === 'DATE'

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
              <SelectModeOptionTitle checked={isDate}>
                Date
              </SelectModeOptionTitle>
              <SelectModeOptionText checked={isDate}>
                Spark something special
              </SelectModeOptionText>
            </SelectModeOptionTexts>
            <SelectModeOptionCheck checked={isDate}>
              <IconButton
                icon="check"
                color={isDate ? theme.colors.primary : 'transparent'}
                size={20}
              />
            </SelectModeOptionCheck>
          </SelectModeOption>
          <SelectModeOption
            checked={isFriends}
            onPress={() => setMode('FRIENDS')}>
            <SelectModeOptionTexts>
              <SelectModeOptionTitle size={20} checked={isFriends}>
                Friends
              </SelectModeOptionTitle>
              <SelectModeOptionText checked={isFriends}>
                Make new friends at every stage of life
              </SelectModeOptionText>
            </SelectModeOptionTexts>
            <SelectModeOptionCheck checked={isFriends}>
              <IconButton
                icon="check"
                color={isFriends ? theme.colors.primary : 'transparent'}
                size={20}
              />
            </SelectModeOptionCheck>
          </SelectModeOption>
        </SelectModeOptionContainer>
      </SelectModeContainer>
    </SafeAreaView>
  )
}

export default SelectMode
