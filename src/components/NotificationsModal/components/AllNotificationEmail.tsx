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
import { IS_BIG_SCREEN, IS_IOS } from '../../../constants/breakpoint'
import ToggleSwitch from 'toggle-switch-react-native'

/*
 * font size - iphone 11
 * title: 14 || desc: 13
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.45 : 0.55)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.42 : 0.51)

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
        <Box flexDirection="row" alignItems="center">
          <RestyleText style={styles.textStyle}>{title || ''}</RestyleText>

          <Animated.View style={alertIconStyle}>
            <Image style={styles.imgStyle} source={DangerImgSrc} />
          </Animated.View>
        </Box>
        {IS_IOS ? (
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
        ) : (
          <ToggleSwitch
            trackOffStyle={styles.trackOffStyle}
            trackOnStyle={styles.trackOnStyle}
            thumbOffStyle={styles.thumbOffStyle}
            thumbOnStyle={styles.thumbOnStyle}
            animationSpeed={400}
            isOn={isEnabled}
            onColor={palette.primary}
            offColor={palette.grey10}
            size="large"
            onToggle={() => {
              onChange(!isEnabled, type)
            }}
          />
        )}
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
    height: IS_IOS ? 18 : 22,
    width: IS_IOS ? 18 : 22,
    marginLeft: 5,
    alignSelf: 'center',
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
  // =-=-= Toggler style for looklike iOS =-=-=
  trackOffStyle: { height: 41, borderRadius: 45 },
  trackOnStyle: { height: 41, borderRadius: 42 },
  thumbOffStyle: { height: 35, width: 35, borderRadius: 35 },
  thumbOnStyle: { height: 35, width: 35, borderRadius: 35, left: -3 },
})
