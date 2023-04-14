import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Animated, StyleSheet, TouchableOpacity } from 'react-native'
import { TUser } from '../../../fetchers/users.types'
import { ReportIcon } from '../../Discover/Discover.styled'
import { Title } from './Title'
import DotIcon from '../../../assets/icons/elipses.png'

type Props = {
  friend: TUser
  openActionSheet: () => void
  hasStar: boolean
}

export const TitleBar: React.FC<Props> = forwardRef(
  ({ friend, openActionSheet, hasStar }, ref) => {
    const opacity = useRef(new Animated.Value(0)).current

    const open = () => {
      opacity.setValue(0)
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start()
    }
    useImperativeHandle(ref, () => ({
      onClose: () => {
        opacity.setValue(0.7)
        Animated.timing(opacity, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }).start()
      },
      open() {
        open()
      },
    }))
    return (
      <Animated.View style={styles.container}>
        <Title friend={friend} hasStar={hasStar} />
        {openActionSheet && (
          <TouchableOpacity style={styles.reportIcon} onPress={openActionSheet}>
            <ReportIcon style={styles.icon} source={DotIcon} />
          </TouchableOpacity>
        )}
      </Animated.View>
    )
  }
)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  icon: { width: 18 },
  reportIcon: { alignSelf: 'center', paddingHorizontal: 5 },
})
