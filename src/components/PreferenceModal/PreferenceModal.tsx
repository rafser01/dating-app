import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { Alert, View } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'
import * as Amplitude from 'expo-analytics-amplitude'
import { Switch } from 'react-native'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import {
  getMe,
  updateUserPreference,
  getUserPreference,
  updateUserProfile,
} from '../../fetchers/users'
import {
  TUserPreference,
  TUser,
  TUserUpdateRequest,
} from '../../fetchers/users.types'
import { PreferenceModalProps } from './PreferenceModal.props'
import {
  ModalPreference,
  ModalPreferenceCloseIcon,
  ModalPreferenceHeader,
  ModalPreferenceLabel,
  ModalPreferenceContainerSubtitle,
} from './PreferenceModal.styled'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

import messageHandler from '../../utils/message-handler'
import { AMPLITUDE_WIDEN_PREFERENCES } from '../../constants/amplitude'
import Text from '../Text'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Margin from '../Margin'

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
  onRequestClose,
  userRecommendation,
}: PreferenceModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const [modalChange, setModalChange] = useState<boolean>(false)
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([24, 28])
  const minAge = 18
  const maxAge = 100
  const [distance, setDistance] = useState(100)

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

  useEffect(() => {
    const autoExpandPreference = async () => {
      if (!userRecommendation) {
        if (userPreference && user?.auto_expand_preference) {
          console.log('auto expanding user preference')
          const { max_age, max_distance, min_age } = userPreference
          let decreased_min_age
          let increased_max_age
          let increased_distance

          if (min_age) {
            const new_min_age = min_age >= 20 ? min_age - 2 : min_age
            decreased_min_age = new_min_age
          }
          if (max_age) {
            const new_max_age = max_age < 99 ? max_age + 2 : 100
            increased_max_age = new_max_age
          }
          if (max_distance) {
            const new_distance = max_distance < 96 ? max_distance + 5 : 100
            increased_distance = new_distance
          }

          if (increased_max_age && decreased_min_age && increased_distance) {
            if (increased_max_age <= 100 && decreased_min_age >= 18) {
              setMultiSliderValue([decreased_min_age, increased_max_age])
              setDistance(increased_distance)
              await mutateUpdateUserPreference({
                max_distance: increased_distance,
                min_age: decreased_min_age,
                max_age: increased_max_age,
              })
            }
          }
        }
      }
    }
    autoExpandPreference()
  }, [user, userRecommendation, userPreference])

  const { top } = useSafeAreaInsets()
  const [enableAutoExpand, setEnableAutoExpand] = useState<boolean>(false)

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  return (
    <Portal>
      <ModalPreference
        style={{ height: '100%' }}
        visible={visible}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        <ModalPreferenceHeader>
          <ModalPreferenceCloseIcon onPress={handleCloseModal} />
          <Text size={20} style={{ paddingVertical: 15 }}>
            Preferences
          </Text>
        </ModalPreferenceHeader>
        <Divider />

        <ModalPreferenceContainerSubtitle style={{ backgroundColor: 'white' }}>
          <Text
            size={16}
            color="gray"
            style={{ paddingVertical: 15, marginLeft: 25 }}>
            Age
          </Text>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 20,
              height: SCREEN_HEIGHT * 0.17,
              padding: 20,
              justifyContent: 'flex-start',
              alignItems: 'center',
              marginHorizontal: 15,
              borderWidth: 2,
              borderColor: '#cdcdcd',
              marginBottom: 15,
            }}>
            <Text
              size={16}
              style={{ textAlign: 'left', width: '100%', paddingBottom: 10 }}>
              Between {multiSliderValue[0]} and {multiSliderValue[1]}
            </Text>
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
              customLabel={CustomLabelModal}
              unselectedStyle={{
                borderWidth: 1.85,
                borderColor: theme.colors.disabled,
              }}
              selectedStyle={{
                borderWidth: 1.85,
                borderColor: theme.colors.primary,
              }}
              sliderLength={SCREEN_WIDTH * 0.8}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                backgroundColor: 'white',
                alignItems: 'center',
              }}>
              <Text size={14} style={{ textAlign: 'left' }}>
                See people 2 years either side if I run out
              </Text>
              <Switch
                thumbColor={enableAutoExpand ? 'white' : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#D3D3D3' }}
                onValueChange={async (value: boolean) => {
                  await mutateUpdateUserProfile({
                    auto_expand_preference: value,
                  })
                  setEnableAutoExpand(value)
                }}
                value={enableAutoExpand}
              />
            </View>
          </View>
        </ModalPreferenceContainerSubtitle>

        <ModalPreferenceContainerSubtitle>
          <Text
            size={16}
            color="gray"
            style={{ paddingVertical: 15, marginLeft: 25 }}>
            Distance
          </Text>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 20,
              height: SCREEN_HEIGHT * 0.17,
              padding: 20,
              justifyContent: 'flex-start',
              alignItems: 'center',
              marginHorizontal: 15,
              borderWidth: 2,
              borderColor: '#cdcdcd',
              marginBottom: 15,
            }}>
            <Text
              size={16}
              style={{ textAlign: 'left', width: '100%', paddingBottom: 10 }}>
              Up to {Math.floor(distance)} miles away
            </Text>
            <Slider
              thumbTintColor={theme.colors.primary}
              onValueChange={(value: number) => {
                setModalChange(true)
                setDistance(value)
              }}
              step={5}
              value={distance}
              minimumValue={1}
              maximumValue={100}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.disabled}
              style={{ width: '100%' }}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                backgroundColor: 'white',
                alignItems: 'center',
              }}>
              <Text size={14} style={{ textAlign: 'left' }}>
                See people slightly further away if I run out
              </Text>
              <Switch
                thumbColor={enableAutoExpand ? 'white' : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#D3D3D3' }}
                onValueChange={async (value: boolean) => {
                  await mutateUpdateUserProfile({
                    auto_expand_preference: value,
                  })
                  setEnableAutoExpand(value)
                }}
                value={enableAutoExpand}
              />
            </View>
          </View>
        </ModalPreferenceContainerSubtitle>
      </ModalPreference>
    </Portal>
  )
}

export default PreferenceModal
