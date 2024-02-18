import React from 'react'
import { StyleSheet } from 'react-native'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'

/*
 * font size - iphone 11
 * question font: 14
 * answare font: 19
 * liked font: 14.5
 */

const QUESTION_FONT_SIZE =
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.487 : 0.559)
const ANSWARE_FONT_SIZE =
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.6125 : 0.755)
const LIKED_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.5 : 0.58)

/* spacing
 * space = 30
 */
const SPACE = 30
const DECREASE_BOTTOM_SPACE = -SPACE

type Props = {
  question: string
  answer: string
  text: string
  position: string
}

export const LikedComponent: React.FC<Props> = ({
  question,
  answer,
  text,
  position,
}) => {
  return (
    <>
      <Box style={styles.container}>
        {question && (
          <Box style={styles.questionGroup}>
            <RestyleText style={styles.questionText}>
              {question || ''}
            </RestyleText>
          </Box>
        )}
        {answer && (
          <Box style={styles.answerGroup}>
            <RestyleText style={styles.answerText}>{answer || ''}</RestyleText>
          </Box>
        )}
      </Box>
      {text && (
        <Box
          style={[
            styles.likedTextContainer,
            position == 'right' ? styles.rightBubble : styles.leftBubble,
          ]}>
          <RestyleText style={styles.likedText}>{text || ''}</RestyleText>
        </Box>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.grey6,
    paddingHorizontal: 20,
    paddingVertical: 40,
    marginBottom: 8,
    borderRadius: 12,
  },
  questionGroup: {
    paddingVertical: 10,
  },
  questionText: {
    fontFamily: typography.Goulong,
    fontSize: QUESTION_FONT_SIZE,
  },
  answerGroup: { paddingBottom: 20 },
  answerText: {
    fontFamily: typography['TiemposHeadline-Medium'],
    fontSize: ANSWARE_FONT_SIZE,
  },
  likedTextContainer: {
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
    marginRight: 20,
    borderBottomRightRadius: 10,
  },
  rightBubble: {
    alignSelf: 'flex-end',
    marginLeft: 20,
    borderBottomLeftRadius: 10,
  },
  likedText: {
    fontFamily: typography.poppins,
    fontStyle: 'italic',
    fontSize: LIKED_FONT_SIZE,
  },
})
