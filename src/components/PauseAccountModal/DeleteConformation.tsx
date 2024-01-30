import React from 'react'

import DeleteConfirmationSource from '../../assets/images/DeleteConfirmation.png'
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { Box } from '../Box'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../ReStyleText'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'
import closeIcon from '../../assets/icons/x-icon.png'

import { Image, TouchableOpacity } from 'react-native'
import Modal from 'react-native-modal'
import { styles } from './DeleteResonsModal/DeleteReasons.styled'
import { dynamicCSS } from '../../utils/styleUtils'
import { IS_IOS } from '../../constants/breakpoint'

type Props = {
  onDeleteConfirm: () => void
  visible: boolean
  onCloseModal: () => void

  onCancelPress?: () => void
}

export const DeleteConfirmation: React.FC<Props> = ({
  visible,
  onCloseModal,
  onDeleteConfirm,
}) => {
  return (
    <Modal
      animationIn={'slideInUp'}
      animationInTiming={400}
      animationOut={'slideOutDown'}
      animationOutTiming={200}
      backdropOpacity={0.9}
      backdropColor={palette.grey8}
      transparent={false}
      isVisible={visible}
      onBackdropPress={onCloseModal}
      style={dynamicCSS('flex', 1)}>
      <Box paddingBottom={'thirty'} style={styles.deleteOrPauseContainer}>
        <TouchableOpacity
          hitSlop={{ bottom: 20, right: 20, top: 20, left: 20 }}
          onPress={onCloseModal}
          style={styles.deleteConfirmCloseIcon}>
          <Image style={styles.imgStyle} source={closeIcon} />
        </TouchableOpacity>

        <Box justifyContent="center" alignItems="center">
          <FastImage
            style={styles.deletePauseHeroImage}
            source={DeleteConfirmationSource}
          />
        </Box>
        <Box style={dynamicCSS('paddingHorizontal', IS_IOS ? 20 : 30)}>
          <Box>
            <RestyleText
              fontFamily={typography['TiemposHeadline-Semibold']}
              style={styles.titleStyle}>
              {translate('deleteAccountModal.areYouSure')}
            </RestyleText>
          </Box>

          <Box>
            <RestyleText
              fontSize={IS_IOS ? 14 : 12}
              fontFamily={typography['poppins']}>
              {translate('deleteAccountModal.deleteConfirmDescription')}
            </RestyleText>
          </Box>
          <Box style={dynamicCSS('marginVertical', '8%')}>
            <Box alignItems="flex-start">
              <TouchableOpacity
                onPress={onDeleteConfirm}
                style={[
                  {
                    backgroundColor: palette.primary,
                  },
                  styles.deleteOrPauseButton,
                ]}>
                <RestyleText
                  style={styles.deleteOrPauseButtonLabel}
                  color={'white'}>
                  {translate('deleteAccountModal.confirmDelete')}
                </RestyleText>
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Box>
      <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
        <RestyleText fontFamily={typography['poppins-semibold']}>
          {translate('common.cancel')}
        </RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}
