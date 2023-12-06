import React, { Dispatch, SetStateAction } from 'react'
import { Image, StyleSheet, Switch } from 'react-native'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'
import DangerImgSrc from '../../../assets/images/Settings/DangerForNotificationModal.png'
import { translate } from '../../../i18n'

/*
 * font size - iphone 11
 * title: 14 || desc: 13
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.55
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.51

type props = {
  title: string
  ParentState: boolean
  ChangeParentState: Dispatch<SetStateAction<boolean>> //Because of this is parent setState
}

const AllNotificationEmail: React.FC<props> = ({
  title,
  ParentState,
  ChangeParentState,
}) => {
  return (
    <Box style={styles.container}>
      <Box style={styles.titleWithSwitchContainer}>
        <Box flexDirection="row">
          <RestyleText style={styles.textStyle}>{title}</RestyleText>
          {!ParentState && (
            <Image style={styles.imgStyle} source={DangerImgSrc} />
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
          {translate('accountModal.ByHavingThisSetToOff')}
        </RestyleText>
      )}
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'ten'} />
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} marginTop={'xxxl'} />
    </Box>
  )
}
export default AllNotificationEmail

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  titleWithSwitchContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  imgStyle: {
    height: 18,
    width: 18,
    marginLeft: 5,
  },
  descStyle: {
    fontFamily: typography.poppins,
    fontSize: DESC_FONT_SIZE,
    width: '80%',
    color: palette.error,
  },
  textStyle: {
    fontFamily: typography['poppins-medium'],
    fontSize: TITLE_FONT_SIZE,
  },
})
