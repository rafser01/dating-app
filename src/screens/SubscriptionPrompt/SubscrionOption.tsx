import React from 'react'
import { Box } from '../../components/Box'
import { RestyleText } from '../../components/ReStyleText'

import { palette } from '../../theme'
import TickBlack from '../../assets/icons/TickBlack.png'
import FastImage from 'react-native-fast-image'
import { StyleSheet } from 'react-native'
type Props = {
  title: string
  description: string
}
export const SubscriptionOption: React.FC<Props> = ({ title, description }) => {
  return (
    <Box style={styles.container}>
      <Box style={styles.textContainer}>
        <RestyleText style={styles.titleText}>{title}</RestyleText>
        <RestyleText style={styles.descriptionText}>{description}</RestyleText>
      </Box>
      <Box style={styles.tickContainer}>
        <FastImage style={styles.tickImage} source={TickBlack} />
      </Box>
    </Box>
  )
}

const styles = StyleSheet.create({
  container: { paddingVertical: 15, flexDirection: 'row' },
  textContainer: { width: '78%', paddingHorizontal: 5 },
  titleText: { fontSize: 12, letterSpacing: 0.4 },
  descriptionText: { fontSize: 11, color: palette.grey9, paddingTop: 2 },
  tickContainer: {
    width: '22%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tickImage: { width: 22, height: 22 },
})
