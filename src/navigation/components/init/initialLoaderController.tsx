import React, { useEffect } from 'react'
import { MainContainer } from '../../../screens/Splash/Splash.styled'
import { GatherAnimationLogo } from '../../../screens/Splash/GatherAnimationLogo'
import { StyleSheet } from 'react-native'
import { Z_INDEX_DISCOVER_FULL_SCREEN_LOADER } from '../../../constants/animation'
import { SCREEN_HEIGHT } from '../../../constants'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { palette } from '../../../theme'
import { Box } from '../../../components/Box'
import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
export const InitialLoader = () => {
    const {initial_data_status, isImageLoading} = useSelector((state: RootState) => state.commonStore)
    const navigation = useNavigation()
    useEffect(() => {
        if(!initial_data_status.includes(0) || !initial_data_status.includes(1) || !isImageLoading){
            navigation.navigate('INITIAL_LOADER')
        }
    }, [initial_data_status?.length, isImageLoading])
    return  <></>
    
}

