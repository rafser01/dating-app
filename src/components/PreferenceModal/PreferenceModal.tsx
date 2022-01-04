import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { PreferenceModalProps } from './PreferenceModal.props'
import {
  PREFERENCE_MODAL_MARGIN,
  ModalPreference,
  ModalPreferenceCloseIcon,
  ModalPreferenceContentDivider,
  ModalPreferenceHeader,
  ModalPreferenceLabel,
  ModalPreferenceSliderContainer,
  ModalPreferenceSliderTitle,
  ModalPreferenceContainerSubtitle,
  ModalPreferenceSubtitle,
  ModalPreferenceTitle,
} from './PreferenceModal.styled'
import { Alert, View } from 'react-native'
import { SCREEN_WIDTH } from '../../constants/layout'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import { useUserContext } from '../../contexts/user/user.context'
import { useAuthContext } from '../../contexts/auth'
import { useRecommendationContext } from '../../contexts/recommendation'

const CustomLabelModal = ({
  oneMarkerLeftPosition,
  oneMarkerValue,
  twoMarkerLeftPosition,
  twoMarkerValue,
}: LabelProps) => {
  return (
    <View>
      <ModalPreferenceLabel left={oneMarkerLeftPosition - 40}>
        {oneMarkerValue}
      </ModalPreferenceLabel>
      <ModalPreferenceLabel left={twoMarkerLeftPosition - 40}>
        {twoMarkerValue}
      </ModalPreferenceLabel>
    </View>
  )
}

const PreferenceModal = ({
  visible,
  userPreference,
  onHandleModal,
}: PreferenceModalProps) => {
  const theme = useTheme()
  const { updateUserPreference } = useUserContext()
  const [modalChange, setModalChange] = useState<boolean>(false)
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([24, 28])
  const [minAge, setMinAge] = useState<number>(18)
  const [maxAge, setMaxAge] = useState<number>(100)
  const [distance, setDistance] = useState(25)

  const { user } = useAuthContext()
  const left = (distance * (SCREEN_WIDTH - 60)) / 100 - 15
  const { getUserRecommendations } = useRecommendationContext()

  useEffect(() => {
    if (user && user.age) {
      setMultiSliderValue([user.age - 4, user.age + 4])
    }
  }, [user])

  const handleMultiSliderValuesChange = (values: number[]) =>
    setMultiSliderValue(values)

  const handleCloseModal = async () => {
    if (modalChange) {
      modifyPreferenceConfirmation()
    } else {
      setModalChange(false)
      onHandleModal()
    }
  }

  const modifyPreferenceConfirmation = () =>
    Alert.alert(
      'Confirmation',
      'Do you want to save your settings?',
      [
        {
          text: 'Cancel',
          onPress: () => {
            const { max_age, max_distance, min_age } = userPreference
            setModalChange(false)
            onHandleModal()
            setMultiSliderValue([min_age, max_age])
            setMaxAge(maxAge)
            setMinAge(minAge)
            setDistance(max_distance)
          },
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: async () => {
            await updateUserPreference({
              max_distance: distance,
              min_age: multiSliderValue[0],
              max_age: multiSliderValue[1],
            }).then(async () => {
              await getUserRecommendations()
            })
            setModalChange(false)
            onHandleModal()
          },
        },
      ],
      { cancelable: false }
    )

  useEffect(() => {
    if (userPreference) {
      const { max_age, max_distance, min_age } = userPreference
      setMultiSliderValue([min_age, max_age])
      setMaxAge(maxAge)
      setMinAge(minAge)
      setDistance(max_distance)
    }
  }, [userPreference])

  return (
    <Portal>
      <ModalPreference
        style={{ height: '100%' }}
        visible={visible}
        onDismiss={onHandleModal}
        contentContainerStyle={{
          shadowColor: 'transparent',
        }}>
        <ModalPreferenceHeader>
          <ModalPreferenceTitle>Preferences</ModalPreferenceTitle>
          <ModalPreferenceCloseIcon onPress={handleCloseModal} />
        </ModalPreferenceHeader>
        <Divider />

        <ModalPreferenceContainerSubtitle>
          <ModalPreferenceSubtitle>Age range</ModalPreferenceSubtitle>
          <ModalPreferenceContentDivider
            style={{ marginBottom: 25, height: 2 }}
          />

          <MultiSlider
            values={[multiSliderValue[0], multiSliderValue[1]]}
            markerStyle={{
              backgroundColor: theme.colors.primary,
              borderColor: 'transparent',
            }}
            onValuesChange={(values: number[]) => {
              setModalChange(true)
              handleMultiSliderValuesChange(values)
            }}
            min={minAge}
            max={maxAge}
            enableLabel={true}
            customLabel={CustomLabelModal}
            unselectedStyle={{
              borderWidth: 1.85,
            }}
            selectedStyle={{
              borderWidth: 1.85,
              borderColor: theme.colors.primary,
            }}
            sliderLength={SCREEN_WIDTH * 0.9}
          />
        </ModalPreferenceContainerSubtitle>
        <ModalPreferenceContainerSubtitle>
          <ModalPreferenceSubtitle>Distance</ModalPreferenceSubtitle>
          <ModalPreferenceContentDivider style={{ height: 2 }} />

          <ModalPreferenceSliderContainer>
            <ModalPreferenceSliderTitle left={left}>
              {Math.floor(distance)} mi
            </ModalPreferenceSliderTitle>
            <Slider
              thumbTintColor={theme.colors.primary}
              minimumValue={1}
              onValueChange={(value: number) => {
                setModalChange(true)
                setDistance(value)
              }}
              step={1}
              value={distance}
              maximumValue={100}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.font}
            />
          </ModalPreferenceSliderContainer>
        </ModalPreferenceContainerSubtitle>
      </ModalPreference>
    </Portal>
  )
}

export default PreferenceModal
