import React, { useEffect, useState } from 'react'
import { Divider, Portal } from 'react-native-paper'
import { useMutation, useQueryClient } from 'react-query'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Slider from '@react-native-community/slider'
import { useTheme } from 'styled-components'
import MultiSlider from '@ptomasroos/react-native-multi-slider'
import { MaterialIndicator as Indicator } from 'react-native-indicators'
import { useSelector } from 'react-redux'

import { updateUserPreference } from '../../fetchers/users'
import { TUserPreference } from '../../fetchers/users.types'
import { PreferenceModalProps } from './PreferenceModal.props'
import { SCREEN_WIDTH } from '../../constants/layout'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Margin from '../Margin'
import { AppDispatch, getUserPreferenceThunk, RootState } from '../../store'
import { IS_IOS } from '../../constants/breakpoint'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDebounce } from 'use-debounce'
import { STEPS } from '../../constants/staticValue'
import { useDispatch } from 'react-redux'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import FastImage from 'react-native-fast-image'
import XIcon from '../../assets/icons/CloseOrX.png'
import { palette, typography } from '../../theme'
import Modal from 'react-native-modal'

const HIT_SLOP = { bottom: 20, left: 20, right: 10, top: 20 }

const PreferenceModal = ({ visible, onRequestClose: close }: PreferenceModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const { top } = useSafeAreaInsets()
  const [shouldLoading, setLoadingState] = useState<boolean>(false)
  const [modalChange, setModalChange] = useState<boolean>(false)
  const { user, defaultDistancePointer, defaultAgeRange } =
    useSelector((state: RootState) => state?.auth)

  const dispatch = useDispatch<AppDispatch>()
  const [multiSliderValue, setMultiSliderValue] =
    useState<number[]>(defaultAgeRange)
  const MIN_AGE = 18
  const MAX_AGE = 100
  const [distance, setDistance] = useState(STEPS[defaultDistancePointer])
  const [distancePointer] = useState(defaultDistancePointer)

  const [distance_value] = useDebounce(distance, 500)
  const [multipleSliderLazyValue] = useDebounce(multiSliderValue, 500)
  const onRequestClose = () => {
    if(isLoading){
      setLoadingState(true)
      return
    }
    close()
  }
  /* eslint-disable @typescript-eslint/no-unused-vars */
  // remove after refactor
  // const [selectDistance, setSelectDistance] = useState<boolean>(
  //   preference?.see_people_slightly_further_away || false
  // )
  

  const { mutate: mutateUpdateUserPreference, isLoading } = useMutation(
    (body: TUserPreference) => updateUserPreference(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['UserRecommendations'] })
        dispatch(getUserPreferenceThunk())
        ampli.widenPreferences({ location: user?.location })
        setModalChange(false)
      },
    }
  )
  useEffect(() => {
    if(!isLoading && shouldLoading){
      setLoadingState(false)
      close()
    }
  }, [isLoading])

  const handleMultiSliderValuesChange = (values: number[]) =>
    setMultiSliderValue(values)

  // const handleCloseModal = async () => {
  //   setModalChange(false)
  //   onRequestClose()
  // }

  useEffect(() => {
    if (modalChange) {
      mutateUpdateUserPreference({
        max_distance: distance_value,
        min_age: multipleSliderLazyValue[0],
        max_age: multipleSliderLazyValue[1],
      })
    }
  }, [distance_value, multipleSliderLazyValue[0], multipleSliderLazyValue[1]])



  return (
    <Portal>
      <Modal
        style={styles.modalPreferenceStyle}
        visible={visible}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        {/* =-=-= Modal Header :: text = Settings =-=-= */}
        {
          shouldLoading ? <Box style={[StyleSheet.absoluteFill, styles.loader]}>
          <Indicator color={palette.grey5} size={40} />
          </Box> : null
        }
        <Box
          flexDirection="row"
          alignItems="flex-end"
          justifyContent="center"
          style={styles.modalHeader}>
          <RestyleText
            fontFamily={typography['poppins-semibold']}
            fontSize={21}
            paddingVertical={'small'}>
            {translate('preferenceModal.datingPreferences')}
          </RestyleText>
          {/* <AccountModalCloseIcon onPress={onRequestClose} />
           */}
          <TouchableOpacity
            onPress={onRequestClose}
            hitSlop={HIT_SLOP}
            style={styles.closeIcon}>
            <FastImage source={XIcon} style={styles.closeImage} />
          </TouchableOpacity>
        </Box>
        <Divider />
        {/* =-=-= slider Saction =-=-= */}
        <Box marginTop={'thirty'} marginHorizontal={'xl'}>
          <RestyleText
            fontFamily={typography['poppins-semibold']}
            style={styles.ageTextStyle}>
            {translate('preferenceModal.ageRange')}
          </RestyleText>
          <Divider style={{ width: SCREEN_WIDTH }} />
          <Box style={styles.sliderSactionGrp}>
            <RestyleText style={styles.betweenText}>
              Between {multiSliderValue[0]} and {multiSliderValue[1]}
            </RestyleText>
            <MultiSlider
              values={[multiSliderValue[0], multiSliderValue[1]]}
              markerStyle={styles.markerStyle}
              onValuesChange={(values: number[]) => {
                const [minValue, maxValue] = values
                if (maxValue - minValue < 3) {
                  if (minValue === multiSliderValue[0]) {
                    values[1] = minValue + 3
                  } else {
                    values[0] = maxValue - 3
                  }
                }
                setModalChange(true)
                handleMultiSliderValuesChange(values)
              }}
              min={MIN_AGE}
              max={MAX_AGE}
              unselectedStyle={{
                ...styles.unselectedStyle,
                borderColor: theme.colors.disabled,
              }}
              selectedStyle={{
                ...styles.selectedStyle,
                borderColor: theme.colors.primary,
              }}
              sliderLength={SCREEN_WIDTH * 0.825}
              // style={{width:'100%'}}
            />
          </Box>
        </Box>
        <Box marginTop={'thirty'} marginHorizontal={'xl'}>
          <RestyleText
            fontFamily={typography['poppins-semibold']}
            style={styles.ageTextStyle}>
            {translate('preferenceModal.maximumDistance')}
          </RestyleText>
          <Divider style={{ width: SCREEN_WIDTH }} />
          <Box style={styles.sliderSactionGrp}>
            <RestyleText style={styles.betweenText}>
              {translate('preferenceModal.upToMilesAway', {
                distance: Math.floor(distance),
              })}
            </RestyleText>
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
          </Box>
        </Box>
      </Modal>
    </Portal>
  )
}

export default PreferenceModal

const styles = StyleSheet.create({
  modalPreferenceStyle: {
    height: '100%',
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    margin: 0,
  },
  ageTextStyle: {
    paddingVertical: 10,
    fontSize: 15,
    color: palette.grey4,
  },
  betweenText: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    fontFamily: typography['poppins-medium'],
    fontSize: 14,
  },
  unselectedStyle: {
    borderWidth: IS_IOS ? 1.85 : 1,
  },
  selectedStyle: {
    borderWidth: IS_IOS ? 1.85 : 1,
  },
  sliderStyle: { width: '100%' },
  closeIcon: {
    position: 'absolute',
    right: 20,
    top: 22,
  },
  closeImage: { width: 12, height: 12 },
  modalHeader: {
    borderBottomWidth: 1,
    borderBottomColor: palette.divider,
  },
  sliderSactionGrp: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  markerStyle: {
    backgroundColor: palette.primary,
    borderColor: palette.transparent,
    height: 25,
    width: 25,
  },
  loader: {justifyContent: 'center', alignItems: 'center'}
})
