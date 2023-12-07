import React, { useState } from 'react'
import Modal from 'react-native-modal'
import { Box } from '../../Box'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import { styles } from './DeleteReasons.styled'
import { palette, typography } from '../../../theme'
import { dynamicCSS } from '../../../utils/styleUtils'
import FastImage from 'react-native-fast-image'
import closeIcon from '../../../assets/icons/x-icon.png'
import { RestyleText } from '../../ReStyleText'
import { translate } from '../../../i18n'
import DeleteOfPauseDecisionSource from '../../../assets/images/DeleteOrpauseDecision.png'
import { Image, TouchableOpacity } from 'react-native'
import { IS_IOS } from '../../../constants/breakpoint'

type Props = {
  visible: boolean
  onCloseModal: () => void
  onPauseAction: () => void
  onDeleteAction: () => void
}

const HIT_SLOP = {
  bottom: 20,
  right: 20,
  top: 20,
  left: 20,
}

export const DeleteOrPauseDecision: React.FC<Props> = ({
  visible,
  onCloseModal,
  onPauseAction,
  onDeleteAction,
}) => {
  const [isPauseSelected] = useState<boolean>(true)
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
      <Box
        paddingVertical={IS_IOS ? 'ten' : 'thirty'}
        paddingBottom={IS_IOS ? 'large' : 'two'}
        style={styles.deleteOrPauseContainer}>
        <TouchableOpacity
          hitSlop={HIT_SLOP}
          onPress={onCloseModal}
          style={styles.closeContainer}>
          <Image style={styles.imgStyle} source={closeIcon} />
        </TouchableOpacity>

        <Box justifyContent="center" alignItems="center">
          <FastImage
            style={styles.deletePauseHeroImage}
            source={DeleteOfPauseDecisionSource}
          />
        </Box>
        <Box style={dynamicCSS('paddingHorizontal', IS_IOS ? 30 : 20)}>
          <Box>
            <RestyleText
              fontFamily={typography['TiemposHeadline-Semibold']}
              style={styles.titleStyle}>
              {translate('settings.howAboutAPauseInstead')}
            </RestyleText>
          </Box>

          <Box>
            <RestyleText
              fontSize={13}
              fontFamily={typography['poppins-medium']}>
              {translate('settings.keepYourAccountWithoutBeingShowToOthers')}
            </RestyleText>
          </Box>
          <Box style={dynamicCSS('marginTop', '8%')}>
            <Box alignItems="flex-start">
              <TouchableOpacity
                onPress={onPauseAction}
                style={[
                  {
                    backgroundColor: isPauseSelected
                      ? palette.primary
                      : palette.white,
                  },
                  styles.deleteOrPauseButton,
                ]}>
                <RestyleText
                  style={styles.deleteOrPauseButtonLabel}
                  color={isPauseSelected ? 'white' : 'primary'}>
                  {translate('accountModal.pauseAccount')}
                </RestyleText>
              </TouchableOpacity>
            </Box>
            <Box alignItems="flex-start" marginTop={'five'}>
              <TouchableOpacity
                onPress={onDeleteAction}
                style={[
                  {
                    backgroundColor: !isPauseSelected
                      ? palette.primary
                      : palette.white,
                  },
                  styles.deleteOrPauseButton,
                ]}>
                <RestyleText
                  color={'primary'}
                  style={styles.deleteOrPauseButtonLabel}>
                  {translate('accountModal.deleteAccount')}
                </RestyleText>
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Box>
      <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
        <RestyleText
          fontFamily={typography['poppins-semibold']}
          style={styles.cancelStyle}>
          {translate('common.cancel')}
        </RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}
