import React from 'react'
import Modal from 'react-native-modal'
import { Box } from '../../Box'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import { styles } from './CongratsExcitedModal.styles'
import { palette, typography } from '../../../theme'
import { dynamicCSS } from '../../../utils/styleUtils'
import FastImage from 'react-native-fast-image'
import closeIcon from '../../../assets/icons/x-icon.png'
import { RestyleText } from '../../ReStyleText'
import CongratsSoExcitedSource from '../../../assets/images/Settings/congretSoExcitedHeroBg.png'
import { Image, TouchableOpacity } from 'react-native'
import { translate } from '../../../i18n'

type Props = {
  visible: boolean
  onCloseModal: () => void
  onDelete: () => void
}
export const CongratsExcitedModal: React.FC<Props> = ({
  visible,
  onCloseModal,
  onDelete,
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
      <Box paddingVertical={'thirty'} style={styles.container}>
        <TouchableOpacity onPress={onCloseModal} style={styles.closeContainer}>
          <Image style={styles.imgStyle} source={closeIcon} />
        </TouchableOpacity>

        <Box justifyContent="center" alignItems="center">
          <FastImage
            style={styles.congratsExcitedHeroImage}
            source={CongratsSoExcitedSource}
          />
        </Box>
        <Box paddingHorizontal={'thirty'}>
          <Box>
            <RestyleText
              fontFamily={typography['TiemposHeadline-Semibold']}
              style={styles.titleStyle}>
              {translate('deleteAccountModal.congratsWeAreSoExcited')}
            </RestyleText>
          </Box>

          <Box>
            <RestyleText
              fontFamily={typography['poppins']}
              style={styles.descStyle}>
              {translate('deleteAccountModal.deleteConfirmDescription')}
            </RestyleText>
          </Box>
          <Box alignItems="flex-start">
            <ReStyleButtonContainer
              backgroundColor="primary"
              onPress={onDelete}
              style={styles.buttonContainer}>
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                color="white"
                fontSize={16}>
                {translate('deleteAccountModal.deleteMyAccount')}
              </RestyleText>
            </ReStyleButtonContainer>
          </Box>
        </Box>
      </Box>
      <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
        <RestyleText fontFamily={typography['poppins-semibold']}>
          Cancel
        </RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}
