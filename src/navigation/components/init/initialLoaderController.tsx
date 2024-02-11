import React, { useEffect } from 'react'

import { useSelector } from 'react-redux'
import { RootState } from '../../../store'

import { useNavigation } from '@react-navigation/native'
export const InitialLoader = () => {
  const { initial_data_status, isImageLoading } = useSelector(
    (state: RootState) => state.commonStore
  )
  const navigation = useNavigation()
  useEffect(() => {
    if (
      !initial_data_status.includes(0) ||
      !initial_data_status.includes(1) ||
      !isImageLoading
    ) {
      navigation.navigate('INITIAL_LOADER')
    }
  }, [initial_data_status?.length, isImageLoading])
  return <></>
}
