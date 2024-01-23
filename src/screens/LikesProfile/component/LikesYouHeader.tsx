import React, {  memo,  } from 'react'
import { IconButton } from 'react-native-paper'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
 
} from 'react-native-reanimated'
import {
 
  Z_INDEX_HEADER,
} from '../../../constants/animation'
import { StyleSheet, NativeModules, Platform } from 'react-native'
import { palette, typography } from '../../../theme'
import { Box } from '../../../components/Box'
import { RestyleText } from '../../../components/ReStyleText'

 const Header =
  ({ navigation, name }) => {
     
    const opacity = useSharedValue(1)
    const zIndex = useSharedValue(0)
    const container = useAnimatedStyle(() => ({
      opacity: opacity.value,
      zIndex: interpolate(zIndex.value, [0, 1], [0, Z_INDEX_HEADER]),
    }))
 
    return (
      <>
        <Animated.View
          style={[styles.container, container]}
      
          >
            <Box  style={styles.width33}><IconButton
            icon="chevron-left"
            size={28}
            onPress={() => navigation.goBack()}
            style={styles.backIcon}
          /></Box>
            <Box  style={styles.nameGroup}>
            <RestyleText style={styles.name}>{name}</RestyleText>
            </Box>
          
          <Box  style={styles.width33}></Box>

        </Animated.View>
      </>
    )
  }
export const LikesYouHeader = memo(Header, (preProps, newProps) => {
  return preProps.name == newProps.name
})

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'absolute',
    backgroundColor: palette.white,
    marginTop:
      Platform.OS == 'ios'
        ? NativeModules?.StatusBarManager?.HEIGHT - 15
        : NativeModules?.StatusBarManager?.HEIGHT,
    justifyContent: 'space-between',
    flexDirection: 'row'
  },
  backIcon: { width: 60 },
  nameGroup: {width: '33.33%', justifyContent: 'center', alignItems: 'center'},
  width33: {width: '33.33%'},
  name: {fontSize: 20,
    fontFamily: typography['poppins-semibold']}
})
