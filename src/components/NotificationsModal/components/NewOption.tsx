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
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.575

type props = {
  title: string
  isActive: boolean
  onChangeAction: Dispatch<SetStateAction<boolean>>
  desc?: string
  disabled?: boolean
}

const NewOption: React.FC<props> = ({
  title,
  isActive,
  onChangeAction,
  desc,
  disabled = false,
}) => {
  return (
    <Box style={styles.container}>
      <Box style={styles.titleWithSwitchContainer}>
        <RestyleText style={styles.textStyle}>{title}</RestyleText>
        <Switch
          disabled={disabled}
          thumbColor={palette.white}
          trackColor={{
            true: palette.primary,
            false: palette.grey12,
          }}
          onValueChange={async (value: boolean) => {
            onChangeAction(value)
          }}
          value={isActive}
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
    color: palette.grey8,
  },
  textStyle: {
    fontFamily: typography.poppins,
    fontSize: FONT_SIZE,
  },
})
