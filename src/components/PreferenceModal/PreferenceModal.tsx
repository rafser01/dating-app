import React, { useEffect, useState } from 'react'

import { Portal } from 'react-native-paper'

import { PreferenceModalProps } from './PreferenceModal.props'
import {
  PREFERENCE_MODAL_MARGIN,
  ModalPreference,
  ModalPreferenceClose,
  ModalPreferenceCloseIcon,
  ModalPreferenceContentDivider,
  ModalPreferenceDivider,
  ModalPreferenceHeader,
  ModalPreferenceLabel,
  ModalPreferenceSliderContainer,
  ModalPreferenceSliderTitle,
  ModalPreferenceSubtitle,
  ModalPreferenceTitle,
} from './PreferenceModal.styled'
import { View } from 'react-native'
import { SCREEN_WIDTH } from '../../constants/layout'

import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'
import Slider from '@react-native-community/slider'
import RemoveIcon from '../../assets/icons/remove.png'
import { useTheme } from 'styled-components'
import { useAuthContext } from '../../contexts/auth'

const CustomLabelModal = ({
  oneMarkerLeftPosition,
  oneMarkerValue,
  twoMarkerLeftPosition,
  twoMarkerValue,
}: LabelProps) => {
  return (
    <View>
      <ModalPreferenceLabel left={oneMarkerLeftPosition}>
        {oneMarkerValue}
      </ModalPreferenceLabel>
      <ModalPreferenceLabel left={twoMarkerLeftPosition}>
        {twoMarkerValue}
      </ModalPreferenceLabel>
    </View>
  )
}

const PreferenceModal = ({ visible, onHandleModal }: PreferenceModalProps) => {
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([24, 28])
  const [maxDistance, setMaxDistance] = useState<number>(100)
  const [minDistance, setMinDistance] = useState<number>(0)
  const [distance, setDistance] = React.useState(50)
  const theme = useTheme()
  const { user } = useAuthContext()
  const left = (distance * (SCREEN_WIDTH - 60)) / 100 - 30
  const multiSliderValuesChange = (values: number[]) =>
    setMultiSliderValue(values)

  useEffect(() => {
    if (user && user.age) {
      setMultiSliderValue([user.age - 4, user.age + 4])
    }
  }, [user])

  return (
    <Portal>
      <ModalPreference
        visible={visible}
        onDismiss={onHandleModal}
        contentContainerStyle={{
          shadowColor: 'transparent',
        }}>
        <ModalPreferenceHeader>
          <ModalPreferenceTitle>Preferences</ModalPreferenceTitle>
          <ModalPreferenceClose onPress={onHandleModal}>
            <ModalPreferenceCloseIcon source={RemoveIcon} />
          </ModalPreferenceClose>
        </ModalPreferenceHeader>
        <ModalPreferenceDivider />

        <ModalPreferenceSubtitle>Age range</ModalPreferenceSubtitle>
        <ModalPreferenceContentDivider style={{ marginBottom: 25 }} />
        <MultiSlider
          values={[multiSliderValue[0], multiSliderValue[1]]}
          markerStyle={{
            backgroundColor: theme.colors.primary,
            borderColor: 'transparent',
          }}
          onValuesChange={multiSliderValuesChange}
          min={18}
          max={80}
          enableLabel={true}
          customLabel={CustomLabelModal}
          unselectedStyle={{
            borderWidth: 1.85,
          }}
          selectedStyle={{
            borderWidth: 1.85,
            borderColor: theme.colors.primary,
          }}
          containerStyle={{
            marginLeft: PREFERENCE_MODAL_MARGIN,
          }}
          sliderLength={SCREEN_WIDTH * 0.85}
        />

        <ModalPreferenceSubtitle>Distance</ModalPreferenceSubtitle>
        <ModalPreferenceContentDivider />
        <ModalPreferenceSliderContainer>
          <ModalPreferenceSliderTitle left={left}>
            {Math.floor(distance)} mi
          </ModalPreferenceSliderTitle>
          <Slider
            thumbTintColor={theme.colors.primary}
            minimumValue={minDistance}
            onValueChange={setDistance}
            value={distance}
            maximumValue={maxDistance}
            minimumTrackTintColor={theme.colors.primary}
            maximumTrackTintColor={theme.colors.font}
          />
        </ModalPreferenceSliderContainer>
      </ModalPreference>
    </Portal>
  )
}

export default PreferenceModal
