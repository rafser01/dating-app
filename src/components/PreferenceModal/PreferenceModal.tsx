import React, { useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { Alert, View } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'
import * as Amplitude from 'expo-analytics-amplitude'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import {
  getMe,
  updateUserPreference,
  getUserPreference,
} from '../../fetchers/users'
import { TUserPreference, TUser } from '../../fetchers/users.types'
import { PreferenceModalProps } from './PreferenceModal.props'
import {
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

import { SCREEN_WIDTH } from '../../constants/layout'

import messageHandler from '../../utils/message-handler'
import { AMPLITUDE_WIDEN_PREFERENCES } from '../../constants/amplitude'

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

const PreferenceModal = ({ visible, onRequestClose }: PreferenceModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const [modalChange, setModalChange] = useState<boolean>(false)
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([24, 28])
  const minAge = 18
  const maxAge = 100
  const [distance, setDistance] = useState(100)

  const left = (distance * (SCREEN_WIDTH - 60)) / 100 - 15

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userPreference } = useQuery<TUserPreference, Error>(
    ['UserPreference'],
    () => getUserPreference()
  )

  const { mutate: mutateUpdateUserPreference } = useMutation(
    (body: TUserPreference) => updateUserPreference(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserPreference'])
        queryClient.invalidateQueries(['UserRecommendations'])
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_WIDEN_PREFERENCES, {
          location: user?.location,
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useOnceCall(async () => {
    if (user && user.age) {
      setMultiSliderValue([user.age - 4, user.age + 4])
    }
  }, !!user && !userPreference)

  useOnceCall(() => {
    if (userPreference) {
      const { max_age, max_distance, min_age } = userPreference
      if (min_age && max_age) {
        setMultiSliderValue([min_age, max_age])
      }
      if (max_distance) {
        setDistance(max_distance)
      }
    }
  }, !!userPreference)

  const handleMultiSliderValuesChange = (values: number[]) =>
    setMultiSliderValue(values)

  const handleCloseModal = async () => {
    if (modalChange) {
      modifyPreferenceConfirmation()
    } else {
      setModalChange(false)
      onRequestClose()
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
            setModalChange(false)
            onRequestClose()
            if (userPreference) {
              const { max_age, max_distance, min_age } = userPreference
              if (min_age && max_age) {
                setMultiSliderValue([min_age, max_age])
              }
              if (max_distance) {
                setDistance(max_distance)
              }
            }
          },
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: async () => {
            await mutateUpdateUserPreference({
              max_distance: distance,
              min_age: multiSliderValue[0],
              max_age: multiSliderValue[1],
            })
            setModalChange(false)
            onRequestClose()
          },
        },
      ],
      { cancelable: false }
    )

  return (
    <Portal>
      <ModalPreference
        style={{ height: '100%' }}
        visible={visible}
        onDismiss={onRequestClose}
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
              step={10}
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
