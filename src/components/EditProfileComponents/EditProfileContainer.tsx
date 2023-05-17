import React from 'react'
import { SafeAreaView, StyleSheet } from 'react-native'
import { Box } from '../Box'
import { EditProfileHeader } from './EditProfileHeader'

type Props = {
  leftIconAction: () => void
  title: string
}

export const EditProfileContainer: React.FC<Props> = ({
  children,
  leftIconAction,
  title,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <Box height={50}>
        <EditProfileHeader
          leftIconAction={leftIconAction}
          leftIconName="chevron-left"
          title={title}
        />
      </Box>
      {children}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'column', flex: 1, marginHorizontal: 20 },
})
