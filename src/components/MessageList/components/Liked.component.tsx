import React from 'react'
import { StyleSheet, View } from 'react-native'
import { palette } from '../../../theme'
import Text from '../../Text'

type Props = {
  question: string
  answer: string
}
export const LikedComponent: React.FC<Props> = ({ question, answer }) => {
  return (
    <View style={styles.container}>
      <View style={styles.questionGroup}>
        <Text style={styles.questionText}>{question}</Text>
      </View>
      <View style={styles.answerGroup}>
        <Text style={styles.answerText}>{answer}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { backgroundColor: palette.grey6, paddingHorizontal: 20 },
  questionGroup: { paddingVertical: 20 },
  questionText: { fontSize: 16 },
  answerGroup: { paddingBottom: 20 },
  answerText: { fontSize: 18 },
})
