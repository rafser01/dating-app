import { Image, StyleSheet, Switch, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'

type props ={
    ParentState:boolean
    ChangeParentState:()=>void
}

const AllNotificationEmail:React.FC <props> = ({ParentState,ChangeParentState}) => {

  return (
    <Box style={styles.container}>
      <Box style={styles.titleWithSwitchContainer}>
        <Box flexDirection="row">
          <RestyleText style={styles.textStyle}>All Emails</RestyleText>
          {!ParentState && (
            <Image
              style={styles.imgStyle}
              source={require('../../../assets/images/Settings/DangerForNotificationModal.png')}
            />
          )}
        </Box>

        <Switch
          thumbColor={ParentState ? palette.primary : palette.white}
          trackColor={{
            true: palette.grey6,
            false: palette.primary,
          }}
          onValueChange={async (value: boolean) => {
            /* ***TODO:Implement mutate functionality*** */
            // await mutateUpdateUserProfile({
            //   push_enabled_new_messages: value,
            // })
            ChangeParentState(value)
          }}
          value={ParentState}
        />
      </Box>
      
      {!ParentState && (
        <RestyleText style={styles.descStyle}>
          By having this set to off, you may miss a connection.
        </RestyleText>
      )}
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'ten'}/>
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'xxxl'}/>
    </Box>
  )
}
export default AllNotificationEmail

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingVertical: 30 },
  titleWithSwitchContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  imgStyle: { height: 20, width: 20 , marginLeft: 5},
  descStyle: { 
    fontFamily: typography.poppins,
    fontSize: 12, 
    width: '80%',
    color: palette.error 
},
  textStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: 13
  }
})
