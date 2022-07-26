import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { Alert, View } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'
import * as Amplitude from 'expo-analytics-amplitude'
import { Switch } from 'react-native'
import { useSelector } from 'react-redux'

import { updateUserPreference, getUserPreference } from '../../fetchers/users'
import { TUserPreference } from '../../fetchers/users.types'
import { PreferenceModalProps } from './PreferenceModal.props'
import {
  ModalPreference,
  ModalPreferenceCloseIcon,
  ModalPreferenceHeader,
  ModalPreferenceLabel,
  ModalPreferenceContainerSubtitle,
  SliderSectionGroup,
} from './PreferenceModal.styled'

import { SCREEN_WIDTH } from '../../constants/layout'

import { AMPLITUDE_WIDEN_PREFERENCES } from '../../constants/amplitude'
import Text from '../Text'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Margin from '../Margin'
import { RootState } from '../../store'
import { IS_IOS } from '../../constants/breakpoint'
import { MAX_DISTANCE } from '../../constants'

const MILES_INCREMENT = 10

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
  const { top } = useSafeAreaInsets()

  const [modalChange, setModalChange] = useState<boolean>(false)
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([24, 28])
  const minAge = 18
  const maxAge = 100
  const [distance, setDistance] = useState(100)
  const [userPreference, setUserPreference] = useState<TUserPreference | null>(
    null
  )
  const { user } = useSelector((state: RootState) => state?.auth)

  const { data: preference, refetch: refetchPreference } = useQuery<
    TUserPreference,
    Error
  >(['UserPreference'], () => getUserPreference())
  const [selectDistance, setSelectDistance] = useState<boolean>(
    userPreference?.see_people_slightly_further_away || false
  )

  const [selectAge, setSelectAge] = useState<boolean>(
    userPreference?.see_people_two_years_side || false
  )

  const updatePreferences = () => {
    refetchPreference().then((response) => {
      setUserPreference(response.data as TUserPreference)
    })
  }
  useEffect(() => {
    if (preference) {
      setUserPreference(preference)
    }
  }, [preference])

  const {
    mutate: mutateUpdateUserPreference,
    isLoading: isUpdateUserPreferenceLoading,
  } = useMutation((body: TUserPreference) => updateUserPreference(body), {
    onSuccess: () => {
      queryClient.invalidateQueries(['UserPreference'])
      queryClient.invalidateQueries(['UserRecommendations'])
      Amplitude.logEventWithPropertiesAsync(AMPLITUDE_WIDEN_PREFERENCES, {
        location: user?.location,
      })
    },
  })

  useEffect(() => {
    if (!isUpdateUserPreferenceLoading) {
      updatePreferences()
    }
  }, [isUpdateUserPreferenceLoading])

  useEffect(() => {
    if (userPreference?.min_age && userPreference?.max_age) {
      setMultiSliderValue([userPreference?.min_age, userPreference?.max_age])
    }
    if (userPreference?.max_distance) {
      setDistance(userPreference?.max_distance)
    }
    if (userPreference) {
      if (userPreference?.see_people_slightly_further_away) {
        setSelectDistance(true)
      } else {
        setSelectDistance(false)
      }
      if (userPreference?.see_people_two_years_side) {
        setSelectAge(true)
      } else {
        setSelectAge(false)
      }
    }
  }, [
    userPreference?.max_age,
    userPreference?.max_distance,
    userPreference?.min_age,
    userPreference?.see_people_slightly_further_away,
    userPreference?.see_people_two_years_side,
  ])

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

        <ModalPreferenceContainerSubtitle
          style={{ backgroundColor: theme.colors.white }}>
          <Text
            size={16}
            color="gray"
            style={{ paddingVertical: 15, marginLeft: 25 }}>
            Age
          </Text>
          <SliderSectionGroup>
            <Text
              size={16}
              style={{ textAlign: 'left', width: '100%', paddingBottom: 10 }}>
              Between {multiSliderValue[0]} and {multiSliderValue[1]}
            </Text>
            <MultiSlider
              values={[multiSliderValue[0], multiSliderValue[1]]}
              markerStyle={{
                backgroundColor: theme.colors.primary,
                borderColor: theme.colors.transparent,
              }}
              onValuesChange={(values: number[]) => {
                setModalChange(true)
                handleMultiSliderValuesChange(values)
              }}
              min={minAge}
              max={maxAge}
              customLabel={CustomLabelModal}
              unselectedStyle={{
                borderWidth: IS_IOS ? 1.85 : 1,
                borderColor: theme.colors.disabled,
              }}
              selectedStyle={{
                borderWidth: IS_IOS ? 1.85 : 1,
                borderColor: theme.colors.primary,
              }}
              sliderLength={SCREEN_WIDTH * 0.8}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                backgroundColor: theme.colors.white,
                alignItems: 'center',
              }}>
              <Text size={14} style={{ textAlign: 'left' }}>
                See people 2 years either side if I run out
              </Text>
              <Switch
                thumbColor={selectAge ? 'white' : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#D3D3D3' }}
                onValueChange={async (value: boolean) => {
                  mutateUpdateUserPreference({
                    see_people_two_years_side: value,
                  })
                  setSelectAge(value)
                }}
                value={selectAge}
              />
            </View>
          </SliderSectionGroup>
        </ModalPreferenceContainerSubtitle>

        <ModalPreferenceContainerSubtitle>
          <Text
            size={16}
            color="gray"
            style={{ paddingVertical: 15, marginLeft: 25 }}>
            Distance
          </Text>
          <SliderSectionGroup>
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
              step={MILES_INCREMENT}
              value={distance}
              minimumValue={MILES_INCREMENT}
              maximumValue={MAX_DISTANCE}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.disabled}
              style={{ width: '100%' }}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                backgroundColor: theme.colors.white,
                alignItems: 'center',
              }}>
              <Text size={14} style={{ textAlign: 'left' }}>
                See people slightly further away if I run out
              </Text>
              <Switch
                thumbColor={selectDistance ? 'white' : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#D3D3D3' }}
                onValueChange={async (value: boolean) => {
                  mutateUpdateUserPreference({
                    see_people_slightly_further_away: value,
                  })
                  setSelectDistance(value)
                }}
                value={selectDistance}
              />
            </View>
          </SliderSectionGroup>
        </ModalPreferenceContainerSubtitle>
      </ModalPreference>
    </Portal>
  )
}

export default PreferenceModal
