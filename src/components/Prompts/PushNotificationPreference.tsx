import React, { useEffect } from 'react'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { palette, typography } from '../../theme'
import { Image, StyleSheet, TouchableOpacity } from 'react-native'

import XIconSource from '../../assets/icons/x-icon.png'
import { translate } from '../../i18n'
import { SCREEN_WIDTH } from '../../constants'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useDispatch } from 'react-redux'
import {
  AppDispatch,
  updateSeenEnablePushNotificationPreferences,
} from '../../store'

type Props = {
  isVisible: boolean
  enableAction: () => void
  close: () => void
}

export const PushNotificationPreferencePrompt: React.FC<Props> = ({
  isVisible,
  enableAction,
  close,
}) => {
  const dispatch = useDispatch<AppDispatch>()

  const isExpanding = useSharedValue(0)
  const scaling = useSharedValue(0)

  useEffect(() => {
    if (isVisible) {
      scaling.value = withTiming(1, { duration: 1 }, () => {
        isExpanding.value = withTiming(1, { duration: 300 })
      })
    } else {
      isExpanding.value = withTiming(0, { duration: 300 }, () => {
        scaling.value = withTiming(0, { duration: 1 })
      })
    }
  }, [isVisible])

  const container = useAnimatedStyle(() => ({
    position: 'absolute',
    width: '100%',
    bottom: '10%',
    opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
    transform: [
      {
        translateY: interpolate(isExpanding.value, [0, 1], [0, -20]),
      },
      {
        scale: interpolate(scaling.value, [0, 1], [-0, 1]),
      },
    ],
    zIndex: interpolate(scaling.value, [0, 1], [-0, 2]),
  }))

  return (
    <Animated.View style={container}>
      <Box style={styles.subContainer}>
        <TouchableOpacity
          onPress={() => {
            close()
            dispatch(updateSeenEnablePushNotificationPreferences())
          }}
          style={styles.imageContainer}>
          <Image
            style={styles.closeIcon}
            resizeMode="contain"
            source={XIconSource}
          />
        </TouchableOpacity>
        <Box style={styles.contentContainer}>
          <Box style={styles.buttonGroup}>
            <TouchableOpacity
              onPress={() => {
                enableAction()
              }}
              style={styles.button}>
              <RestyleText style={styles.buttonLabel}>
                {translate('common.enable')}
              </RestyleText>
            </TouchableOpacity>
          </Box>
          <Box style={styles.textGroup}>
            <RestyleText style={styles.text}>
              {translate('notificationAlert.promptMessage')}
            </RestyleText>
          </Box>
        </Box>
      </Box>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  subContainer: {
    backgroundColor: palette.gradientBg,
    borderRadius: 10,
    marginHorizontal: 15,
  },
  imageContainer: { position: 'absolute', right: 15, top: 15 },
  closeIcon: { width: 10, height: 10, tintColor: palette.black },
  contentContainer: { marginTop: 25, paddingBottom: 25, flexDirection: 'row' },
  buttonGroup: { width: '32%', alignItems: 'center' },
  textGroup: { width: '64%', justifyContent: 'center' },
  button: {
    paddingVertical: 12,
    paddingHorizontal: '20%',
    backgroundColor: palette.white,
    borderRadius: 22,
  },
  buttonLabel: {
    fontFamily: typography['poppins-semibold'],
    fontSize: 15,
    color: palette.primary,
  },
  text: {
    fontFamily: typography['poppins-medium'],
    fontSize: SCREEN_WIDTH * 0.032,
  },
})
