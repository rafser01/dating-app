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
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.485 : 0.556)
const ANSWARE_FONT_SIZE =
  SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.6125 : 0.756)
const LIKED_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.495 : 0.575)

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
    <Box style={styles.container}>
      {question && (
        <Box style={styles.questionGroup}>
          <RestyleText style={styles.questionText}>{question}</RestyleText>
        </Box>
      )}
      {answer && (
        <Box style={styles.answerGroup}>
          <RestyleText style={styles.answerText}>{answer}</RestyleText>
        </Box>
      )}
      {text && (
        <Box style={styles.likedTextContainer(position)}>
          <RestyleText style={styles.likedText}>{text}</RestyleText>
        </Box>
      )}
    </Box>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.grey6,
    paddingHorizontal: 20,
    paddingVertical: 40,
    marginBottom: 10,
    borderRadius: 12,
  },
  questionGroup: {
    paddingVertical: 10,
  },
  questionText: {
    fontFamily: typography.GoulongBold,
    fontSize: QUESTION_FONT_SIZE,
  },
  answerGroup: { paddingBottom: 20 },
  answerText: {
    fontFamily: typography['TiemposHeadline-Medium'],
    fontSize: ANSWARE_FONT_SIZE,
  },
  likedTextContainer: (position: string) => ({
    position: 'absolute',
    backgroundColor: palette.yellow2,
    bottom: -10,
    right: position == 'right' ? 0 : undefined,
    paddingVertical: 10,
    paddingHorizontal: 12.5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: position == 'right' ? undefined : 10,
    borderBottomLeftRadius: position == 'right' ? 10 : undefined,
  }),
  likedText: {
    fontFamily: typography.poppins,
    fontStyle: 'italic',
    fontSize: LIKED_FONT_SIZE,
  },
})
