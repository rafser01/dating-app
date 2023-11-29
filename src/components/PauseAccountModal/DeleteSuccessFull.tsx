import React from 'react'

import DeleteSuccessSource from '../../assets/images/DeleteSuccess.png'
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { Box } from '../Box'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../ReStyleText'

import { TouchableOpacity } from 'react-native'
import Modal from 'react-native-modal'
import { styles } from './DeleteResonsModal/DeleteReasons.styled'
import { dynamicCSS } from '../../utils/styleUtils'
import { BlurView } from '@react-native-community/blur'

type Props = {
  visible: boolean
  onCloseModal: () => void
}

export const DeleteSuccess: React.FC<Props> = ({ visible, onCloseModal }) => {
  return (
    <Modal
      animationIn={'slideInUp'}
      animationInTiming={400}
      animationOut={'slideOutDown'}
      animationOutTiming={200}
      backdropOpacity={1}
      customBackdrop={
        <BlurView
          blurType="light"
          blurRadius={10}
          blurAmount={12}
          style={styles.blurEffect}
        />
      }
      transparent={true}
      isVisible={visible}
      onBackdropPress={onCloseModal}
      style={dynamicCSS('flex', 1)}>
      <Box paddingBottom={'thirty'} style={styles.deleteOrPauseContainer}>
        <Box justifyContent="center" alignItems="center">
          <FastImage
            style={styles.deletePauseHeroImage}
            source={DeleteSuccessSource}
          />
        </Box>
        <Box paddingHorizontal={'thirty'}>
          <Box>
            <RestyleText
              fontFamily={typography['TiemposHeadline-Semibold']}
              style={styles.titleStyle}>
              {translate('deleteAccountModal.yourAccountIsDeleted')}
            </RestyleText>
          </Box>

          <Box style={dynamicCSS('marginTop', '8%')}>
            <Box alignItems="flex-start">
              <TouchableOpacity
                onPress={onCloseModal}
                style={[
                  {
                    backgroundColor: palette.primary,
                  },
                  styles.deleteOrPauseButton,
                ]}>
                <RestyleText
                  style={styles.deleteOrPauseButtonLabel}
                  color={'white'}>
                  {translate('discover.okGotIt')}
                </RestyleText>
              </TouchableOpacity>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  )
}
