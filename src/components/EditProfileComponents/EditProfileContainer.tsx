import React from 'react'
import { SafeAreaView, StyleSheet } from 'react-native'
import { Box } from '../Box'
import { EditProfileHeader } from './EditProfileHeader'
import Divider from '../Divider/Divider'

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
      <Box height={50} marginBottom={'xxxl'}>
        <EditProfileHeader
          leftIconAction={leftIconAction}
          leftIconName="chevron-left"
          title={title}
        />
        <Divider style={styles.divider} />
      </Box>
      {children}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'column', flex: 1, marginHorizontal: 20 },
  divider: { marginHorizontal: -20 },
})
