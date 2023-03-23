import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { Animated, StyleSheet, TouchableOpacity } from 'react-native'
import { TUser } from '../../../fetchers/users.types'
import { DiscoverPreference, ReportIcon } from '../../Discover/Discover.styled'
import { Title } from './Title'
import DotIcon from '../../../assets/icons/elipses.png'
import { SCREEN_WIDTH } from '../../../constants'

type Props = {
  friend: TUser
  openActionSheet: () => void
  hasStar: boolean
}

export const TitleBar: React.FC<Props> = forwardRef(
  ({ friend, openActionSheet, hasStar }, ref) => {
    const opacity = useRef(new Animated.Value(0)).current
    const [opacityAmount, setOpacityAmount] = useState(0)
    useEffect(() => {
      // open()
    }, [])
    useEffect(() => {
      opacity.addListener((event) => {
        setOpacityAmount(event.value)
      })
    }, [])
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
    console.log(openActionSheet)
    return (
      <Animated.View style={[styles.container]}>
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
    // paddingHorizontal: 20,
    width: "100%",
  },
  icon: { width: 18 },
  reportIcon: {alignSelf:'center', paddingRight: 15, }
})
