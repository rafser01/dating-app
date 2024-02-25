import { Image, ImageStyle, StyleProp, StyleSheet, View } from 'react-native'
import React from 'react'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'
import FastImage from 'react-native-fast-image'

/*
 * font size - iphone 11
 * liked font: 14.5
 */
const LIKED_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.535 : 0.555)

/* spacing
 * space = 30
 */
const SPACE = 30
const DECREASE_BOTTOM_SPACE = -(SPACE + 10)

type Props = {
  source?: string
  imageStyle?: StyleProp<ImageStyle>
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
      <FastImage style={imageStyle} source={{ uri: source }} />
      {text && (
        <Box
          style={[
            styles.likedTextContainer,
            position == 'right' ? styles.rightBubble : styles.leftBubble,
          ]}>
          <RestyleText style={styles.likedText}>{text || ''}</RestyleText>
        </Box>
      )}
    </View>
  )
}

export default LikedImage

const styles = StyleSheet.create({
  imageContainer: {
    backgroundColor: palette.white,
    paddingBottom: 10,
  },
  likedTextContainer: {
    height: undefined,
    backgroundColor: palette.yellow2,
    top: -SPACE,
    marginBottom: DECREASE_BOTTOM_SPACE,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  leftBubble: {
    alignSelf: 'flex-start',
    marginRight: 10,
    borderBottomRightRadius: 10,
  },
  rightBubble: {
    alignSelf: 'flex-end',
    marginLeft: 10,
    borderBottomLeftRadius: 10,
  },
  likedText: {
    fontFamily: typography.poppins,
    fontStyle: 'italic',
    fontSize: LIKED_FONT_SIZE * 1.025,
  },
})
