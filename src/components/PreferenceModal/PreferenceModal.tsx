import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { Alert, View, StyleSheet } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'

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

import Text from '../Text'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Margin from '../Margin'
import { RootState } from '../../store'
import { IS_IOS } from '../../constants/breakpoint'

import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDebounce } from 'use-debounce'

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
  const defaultAgeRange = [24, 28],
    defaultDistancePointer = 0
  const [multiSliderValue, setMultiSliderValue] =
    useState<number[]>(defaultAgeRange)
  const minAge = 18
  const maxAge = 100
  const [distance, setDistance] = useState(100)
  const [distancePointer, setDistancePointer] = useState(defaultDistancePointer)
  const [userPreference, setUserPreference] = useState<TUserPreference | null>(
    null
  )
  const [distance_value] = useDebounce(distance, 500)
  const [multipleSliderLazyValue] = useDebounce(multiSliderValue, 500)
  const { user } = useSelector((state: RootState) => state?.auth)

  const { data: preference } = useQuery<TUserPreference, Error>(
    ['UserPreference'],
    () => getUserPreference()
  )
  const [selectDistance, setSelectDistance] = useState<boolean>(
    userPreference?.see_people_slightly_further_away || false
  )

  const [selectAge, setSelectAge] = useState<boolean>(
    userPreference?.see_people_two_years_side || false
  )

  useEffect(() => {
    if (preference) {
      if (preference?.max_distance) {
        const goal = preference?.max_distance
        const closest = steps.reduce(function (prev, curr) {
          return Math.abs(curr - goal) < Math.abs(prev - goal) ? curr : prev
        })
        setDistancePointer(steps.indexOf(closest))
        setDistance(preference?.max_distance)
      }
      setUserPreference(preference)
    }
  }, [preference])

  const { mutate: mutateUpdateUserPreference } = useMutation(
    (body: TUserPreference) => updateUserPreference(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserRecommendations'])
        ampli.widenPreferences({ location: user?.location })
        setModalChange(false)
      },
    }
  )

  useEffect(() => {
    if (userPreference?.min_age && userPreference?.max_age) {
      setMultiSliderValue([userPreference?.min_age, userPreference?.max_age])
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
    setModalChange(false)
    onRequestClose()
    return
    if (modalChange) {
      modifyPreferenceConfirmation()
    } else {
      setModalChange(false)
      onRequestClose()
    }
  }

  const modifyPreferenceConfirmation = () =>
    Alert.alert(
      translate('preferenceModal.confirmation'),
      translate('preferenceModal.doYouWantToSave'),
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
            mutateUpdateUserPreference({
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
    if (modalChange) {
      mutateUpdateUserPreference({
        max_distance: distance_value,
        min_age: multipleSliderLazyValue[0],
        max_age: multipleSliderLazyValue[1],
      })
    }
  }, [distance_value, multipleSliderLazyValue[0], multipleSliderLazyValue[1]])
  const steps = [25, 50, 75, 100, 150, 200, 250, 500, 750, 1000]

  return (
    <Portal>
      <ModalPreference
        style={styles.modalPreferenceStyle}
        visible={visible}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        <ModalPreferenceHeader>
          <ModalPreferenceCloseIcon onPress={handleCloseModal} />
          <Text size={20} style={styles.preferenceText}>
            {translate('preferenceModal.preferences')}
          </Text>
        </ModalPreferenceHeader>
        <Divider />

        <ModalPreferenceContainerSubtitle
          style={{ backgroundColor: theme.colors.white }}>
          <Text size={16} color="gray" style={styles.ageStyle}>
            {translate('preferenceModal.age')}
          </Text>
          <SliderSectionGroup>
            <Text size={16} style={styles.betweenText}>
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
                ...styles.unselectedStyle,
                borderColor: theme.colors.disabled,
              }}
              selectedStyle={{
                ...styles.selectedStyle,
                borderColor: theme.colors.primary,
              }}
              sliderLength={SCREEN_WIDTH * 0.73}
            />
            <View
              style={{
                backgroundColor: theme.colors.white,
                ...styles.switchContainerStyle,
              }}>
              <Text size={14} style={styles.textAlign}>
                {translate('preferenceModal.twoYearsEitherSide')}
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
          <Text size={16} color="gray" style={styles.distanceText}>
            {translate('preferenceModal.distance')}
          </Text>
          <SliderSectionGroup>
            <Text size={16} style={styles.milesText}>
              {translate('preferenceModal.upToMilesAway', {
                distance: Math.floor(distance),
              })}
            </Text>
            <Slider
              thumbTintColor={theme.colors.primary}
              onValueChange={(value: number) => {
                setModalChange(true)
                setDistance(steps[value])
              }}
              step={1}
              value={distancePointer}
              minimumValue={0}
              maximumValue={steps.length - 1}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.disabled}
              style={styles.sliderStyle}
            />
            <View
              style={{
                ...styles.peopleAwayContainer,
                backgroundColor: theme.colors.white,
              }}>
              <Text size={14} style={styles.textAlignLeft}>
                {translate('preferenceModal.seePeopleAway')}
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

const styles = StyleSheet.create({
  modalPreferenceStyle: { height: '100%' },
  preferenceText: { paddingVertical: 15 },
  ageStyle: { paddingVertical: 15, marginLeft: 25 },
  betweenText: { textAlign: 'left', width: '100%', paddingBottom: 10 },
  unselectedStyle: {
    borderWidth: IS_IOS ? 1.85 : 1,
  },
  selectedStyle: {
    borderWidth: IS_IOS ? 1.85 : 1,
  },
  switchContainerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  textAlign: { textAlign: 'left' },
  distanceText: { paddingVertical: 15, marginLeft: 25 },
  milesText: { textAlign: 'left', width: '100%', paddingBottom: 10 },
  sliderStyle: { width: '100%' },
  peopleAwayContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  textAlignLeft: { textAlign: 'left' },
})
