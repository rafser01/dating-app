import React from 'react'
import { Image } from 'react-native'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import Modal from 'react-native-modal'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import DeleteDecisionHero from '../../../assets/images/Settings/deleteDecisionHeroBg.png'
import { palette, typography } from '../../../theme'
import { dynamicCSS } from '../../../utils/styleUtils'
import closeIcon from '../../../assets/icons/x-icon.png'
import { translate } from '../../../i18n'
import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN, IS_IOS } from '../../../constants/breakpoint'
import { DELETE_REASON_IN_A_RELATION_SHIP } from '../../AccountModal/AccountModal.props'

const data = [
  { id: 1, title: 'I met them on Gather', showDivider: true },
  { id: 2, title: 'I met them outside of Gather', showDivider: true },
  { id: 3, title: 'Prefer not to say', showDivider: false },
]
/* Font Size - iPhone 11
 * Title: 32
 * Description: 14
 * Button: 16
 * Cancel: 14
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.968 : 1.265)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)
const CANCEL_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)

const InARelationship = ({
  visible,
  onCloseModal,
  onDelete,
  setDeleteReasonInARelation,
}: {
  visible: boolean
  onCloseModal: () => void
  onDelete: () => void
  setDeleteReasonInARelation: (v: DELETE_REASON_IN_A_RELATION_SHIP) => void
}) => {
  return (
    <Modal
      animationIn={'slideInUp'}
      animationInTiming={400}
      animationOut={'slideOutDown'}
      animationOutTiming={200}
      backdropOpacity={0.75}
      backdropColor={palette.grey8}
      transparent={false}
      isVisible={visible}
      onBackdropPress={onCloseModal}
      style={dynamicCSS('flex', 1)}>
      <Box paddingVertical={'large'} style={styles.container}>
        <ReStyleButtonContainer
          onPress={onCloseModal}
          style={styles.closeContainer}>
          <Image style={styles.imgStyle} source={closeIcon} />
        </ReStyleButtonContainer>

        <FastImage style={styles.heroImageStyle} source={DeleteDecisionHero} />
        <RestyleText
          fontFamily={typography['TiemposHeadline-Semibold']}
          style={styles.titleStyle}>
          {translate('inRelationShipModal.title')}
        </RestyleText>
        {data.map(({ id, title, showDivider }, index) => (
          <Box key={id}>
            <ReStyleButtonContainer
              onPress={() => {
                if (index == 0) {
                  setDeleteReasonInARelation('gather')
                } else if (index == 1) {
                  setDeleteReasonInARelation('outside_gather')
                } else if (index == 2) {
                  setDeleteReasonInARelation('prefer_not_to_say')
                }
                onDelete()
                onCloseModal()
              }}
              style={styles.itemContainer}>
              <RestyleText
                fontFamily={typography.poppins}
                style={styles.descStyle}>
                {title || ''}
              </RestyleText>
              <Box style={styles.radioUnselect} />
            </ReStyleButtonContainer>
            {showDivider && (
              <Box height={1} backgroundColor="divider" marginLeft={'twenty'} />
            )}
          </Box>
        ))}
      </Box>
      <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
        <RestyleText
          fontFamily={typography['poppins-semibold']}
          style={styles.cancelText}>
          {translate('common.cancel')}
        </RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}

export default InARelationship

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    marginHorizontal: IS_IOS ? 10 : 15,
    borderRadius: 10,
  },
  closeContainer: {
    alignItems: 'flex-end',
    marginRight: 30,
    marginTop: 10,
  },
  radioUnselect: {
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: palette.grey6,
    marginVertical: 14,
  },
  titleStyle: {
    paddingHorizontal: SCREEN_WIDTH * 0.072,
    paddingVertical: SCREEN_HEIGHT * 0.025,
    fontSize: TITLE_FONT_SIZE,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_WIDTH * 0.072,
  },
  descStyle: {
    width: '75%',
    fontSize: DESC_FONT_SIZE,
    lineHeight: 17,
    paddingVertical: IS_IOS ? 10 : 15,
    marginVertical: 5,
  },
  cancel: {
    alignItems: 'center',
    marginTop: SCREEN_HEIGHT * 0.044,
  },
  cancelText: {
    fontSize: CANCEL_FONT_SIZE,
  },
  imgStyle: { height: 10, width: 10, tintColor: palette.black },
  heroImageStyle: {
    height: 150,
    width: '90%',
    marginTop: SCREEN_HEIGHT * 0.02,
  },
})
