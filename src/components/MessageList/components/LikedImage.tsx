import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'

/*
 * font size - iphone 11
 * liked font: 14.5
 */
const LIKED_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.535 : 0.555)

// temp - delete after backend implementation
const captionText = `Caption This Photo`

type Props = {
  source?: string
  imageStyle?: unknown
  text?: string
  position?: string
}

const LikedImage: React.FC<Props> = ({
  source,
  imageStyle,
  text,
  position,
}) => {
  return (
    <View style={styles.imageContainer}>
      <View style={styles.header}>
        <RestyleText style={styles.headerStyle}>{captionText}</RestyleText>
      </View>
      <Image style={imageStyle} source={{ uri: source }} />
      {text && (
        <Box style={styles.likedTextContainer(position)}>
          <RestyleText style={styles.likedText}>{text}</RestyleText>
        </Box>
      )}
    </View>
  )
}

export default LikedImage

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 0.25,
    borderColor: palette.grey12,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  imageContainer: {
    backgroundColor: palette.white,
    paddingBottom: 10,
  },
  headerStyle: {
    fontFamily: typography.GoulongBold,
    fontSize: LIKED_FONT_SIZE,
  },
  likedTextContainer: (position: string) => ({
    position: 'absolute',
    backgroundColor: palette.yellow2,
    bottom: -5,
    right: position == 'right' ? 0 : undefined,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: position == 'right' ? 10 : undefined,
    borderBottomRightRadius: position == 'right' ? undefined : 10,
  }),
  likedText: {
    fontFamily: typography.poppins,
    fontStyle: 'italic',
    fontSize: LIKED_FONT_SIZE * 1.025,
  },
})
