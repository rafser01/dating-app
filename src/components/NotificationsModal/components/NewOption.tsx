import React, { Dispatch, SetStateAction } from 'react'
import { StyleSheet, Switch } from 'react-native'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'

/*
 * font size - iphone 11
 * title: 15
 */
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.59

type props = {
  title: string
  ParentState: boolean
  ChangeParentState: Dispatch<SetStateAction<boolean>>
  desc?: string
}

const NewOption: React.FC<props> = ({
  title,
  ParentState,
  ChangeParentState,
  desc,
}) => {
  return (
    <Box style={styles.container}>
      <Box style={styles.titleWithSwitchContainer}>
        <RestyleText style={styles.textStyle}>{title}</RestyleText>
        <Switch
          thumbColor={ParentState ? palette.primary : palette.white}
          trackColor={{
            true: palette.grey12,
            false: palette.grey12,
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

      {desc && <RestyleText style={styles.descStyle}>{desc}</RestyleText>}
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'ten'} />
    </Box>
  )
}
export default NewOption

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingVertical: 5 },
  titleWithSwitchContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  descStyle: {
    fontFamily: typography.poppins,
    fontSize: FONT_SIZE,
    width: '80%',
    color: palette.grey4,
  },
  textStyle: {
    fontFamily: typography.poppins,
    fontSize: FONT_SIZE,
  },
})
