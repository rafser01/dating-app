import React from 'react'
import { StyleSheet, View } from 'react-native'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../ReStyleText'

type Props = {
  question: string
  answer: string
}
export const LikedComponent: React.FC<Props> = ({ question, answer }) => {
  return (
    <View style={styles.container}>
      <View style={styles.questionGroup}>
        <RestyleText style={styles.questionText}>{question}</RestyleText>
      </View>
      <View style={styles.answerGroup}>
        <RestyleText style={styles.answerText}>{answer}</RestyleText>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: palette.grey6, 
    paddingHorizontal: 20, 
    paddingVertical:30 
  },
  questionGroup: { 
    paddingVertical: 10 
  },
  questionText: { 
    fontFamily: typography.Goulong, 
    fontSize: 14 
  },
  answerGroup: { paddingBottom: 20 },
  answerText: { 
    fontFamily: typography['SourceSerif4-Semibold'],
    fontSize: 19
  },
})
