import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQueryClient } from 'react-query'
import { View, StyleSheet } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider'

import { Switch } from 'react-native'
import { useSelector } from 'react-redux'

import { updateUserPreference } from '../../fetchers/users'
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
import { AppDispatch, getUserPreferenceThunk, RootState } from '../../store'
import { IS_IOS } from '../../constants/breakpoint'

import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDebounce } from 'use-debounce'
import { STEPS } from '../../constants/staticValue'

import { useDispatch } from 'react-redux'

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
  const { user, defaultDistancePointer, defaultAgeRange, preference } =
    useSelector((state: RootState) => state?.auth)

  const dispatch = useDispatch<AppDispatch>()
  const [multiSliderValue, setMultiSliderValue] =
    useState<number[]>(defaultAgeRange)
  const minAge = 18
  const maxAge = 100
  const [distance, setDistance] = useState(STEPS[defaultDistancePointer])
  const [distancePointer] = useState(defaultDistancePointer)

  const [distance_value] = useDebounce(distance, 500)
  const [multipleSliderLazyValue] = useDebounce(multiSliderValue, 500)

  const [selectDistance, setSelectDistance] = useState<boolean>(
    preference?.see_people_slightly_further_away || false
  )

  const [selectAge, setSelectAge] = useState<boolean>(
    preference?.see_people_two_years_side || false
  )

  const { mutate: mutateUpdateUserPreference } = useMutation(
    (body: TUserPreference) => updateUserPreference(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserRecommendations'])
        dispatch(getUserPreferenceThunk())
        ampli.widenPreferences({ location: user?.location })
        setModalChange(false)
      },
    }
  )

  const handleMultiSliderValuesChange = (values: number[]) =>
    setMultiSliderValue(values)

  const handleCloseModal = async () => {
    setModalChange(false)
    onRequestClose()
  }

  useEffect(() => {
    if (modalChange) {
      mutateUpdateUserPreference({
        max_distance: distance_value,
        min_age: multipleSliderLazyValue[0],
        max_age: multipleSliderLazyValue[1],
      })
    }
  }, [distance_value, multipleSliderLazyValue[0], multipleSliderLazyValue[1]])
  useEffect(() => {
    dispatch(getUserPreferenceThunk())
  }, [])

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
              <View style={styles.textGroup}>
                <Text size={13} style={styles.textAlign}>
                  {translate('preferenceModal.twoYearsEitherSide')}
                </Text>
              </View>
              <View style={styles.toggleGroup}>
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
                setDistance(STEPS[value])
              }}
              step={1}
              value={distancePointer}
              minimumValue={0}
              maximumValue={STEPS.length - 1}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.disabled}
              style={styles.sliderStyle}
            />
            <View
              style={{
                ...styles.peopleAwayContainer,
                backgroundColor: theme.colors.white,
              }}>
              <View style={styles.textGroup}>
                <Text size={13} style={styles.textAlignLeft}>
                  {translate('preferenceModal.seePeopleAway')}
                </Text>
              </View>
              <View style={styles.toggleGroup}>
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
  textGroup: { flex: 0.9 },
  toggleGroup: { flex: 0.1, paddingHorizontal: 10 },
})
