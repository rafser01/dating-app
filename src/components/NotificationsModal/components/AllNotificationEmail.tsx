import React, { useEffect } from 'react'
import { Image, StyleSheet, Switch } from 'react-native'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import DangerImgSrc from '../../../assets/images/Settings/DangerForNotificationModal.png'
import { translate } from '../../../i18n'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

/*
 * font size - iphone 11
 * title: 14 || desc: 13
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.55
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.51

type type = 'email' | 'notification'
type props = {
  title: string
  isEnabled: boolean
  onChange: (value: boolean, type: type) => void
  type: type
  isAlertMessageEnabled: boolean
}

const AllNotificationEmail: React.FC<props> = ({
  title,
  isEnabled,
  onChange,
  type,
  isAlertMessageEnabled,
}) => {
  const isVisibleDangerMessage = useSharedValue(0)
  const alertIconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(isVisibleDangerMessage.value, [0, 1], [0, 1]),
    transform: [
      {
        scale: interpolate(isVisibleDangerMessage.value, [0, 1], [0, 1]),
      },
    ],
  }))

  const alertMessageStyle = useAnimatedStyle(() => ({
    opacity: interpolate(isVisibleDangerMessage.value, [0, 1], [0, 1]),
    height: interpolate(
      isVisibleDangerMessage.value,
      [0, 1],
      [0, SCREEN_HEIGHT * 0.05]
    ),
    transform: [
      {
        scale: interpolate(isVisibleDangerMessage.value, [0, 1], [0, 1]),
      },
    ],
  }))

  useEffect(() => {
    if (!isAlertMessageEnabled) {
      isVisibleDangerMessage.value = withTiming(1, { duration: 200 })
    } else {
      isVisibleDangerMessage.value = withTiming(0, { duration: 200 })
    }
  }, [isAlertMessageEnabled])
  return (
    <Box style={styles.container}>
      <Box style={styles.titleWithSwitchContainer}>
        <Box flexDirection="row">
          <RestyleText style={styles.textStyle}>{title}</RestyleText>

          <Animated.View style={alertIconStyle}>
            <Image style={styles.imgStyle} source={DangerImgSrc} />
          </Animated.View>
        </Box>

        <Switch
          thumbColor={palette.white}
          trackColor={{
            true: palette.primary,
            false: palette.grey6,
          }}
          onValueChange={async (value: boolean) => {
            /* ***TODO:Implement mutate functionality*** */
            // await mutateUpdateUserProfile({
            //   push_enabled_new_messages: value,
            // })
            onChange(value, type)
          }}
          value={isEnabled}
        />
      </Box>

      <Animated.View style={alertMessageStyle}>
        <RestyleText style={styles.descStyle}>
          {translate('accountModal.ByHavingThisSetToOff')}
        </RestyleText>
      </Animated.View>

      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'ten'} />
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'xxxl'} />
    </Box>
  )
}
export default AllNotificationEmail

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  titleWithSwitchContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  imgStyle: {
    height: 18,
    width: 18,
    marginLeft: 5,
  },
  descStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: DESC_FONT_SIZE,
    width: '80%',
    color: palette.error,
  },
  textStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: TITLE_FONT_SIZE,
  },
})
