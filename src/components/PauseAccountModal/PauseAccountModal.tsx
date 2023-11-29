import React from 'react'
import { PauseAccountModalProps } from './PauseAccountModal.props'
import PauseModalImage from '../../assets/images/Settings/pauseImage.png'
import { typography } from '../../theme'
import { translate } from '../../i18n'
import { styles } from './PauseAccountModal.styled'
import { Box } from '../Box'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../ReStyleText'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'

import { Modal } from 'react-native-paper'
import { TouchableOpacity } from 'react-native'

// import { ampli } from '../../ampli'

const PauseAccountModal = ({
  visible,
  onCloseModal,
  onCancelPress,
}: PauseAccountModalProps) => {
  return (
    <Modal
      visible={visible}
      theme={{
        colors: {
          backdrop: 'grey',
        },
      }}
      onDismiss={() => onCloseModal()}
      contentContainerStyle={styles.modalContainer}>
      {/* =-=-= Image Container =-=-= */}
      <Box marginTop={'xl'} alignItems="center">
        <FastImage source={PauseModalImage} style={styles.imgStyle} />
      </Box>
      {/* =-=-= Content Container =-=-= */}
      <Box marginHorizontal={'thirty'}>
        <RestyleText
          fontFamily={typography['TiemposHeadline-Semibold']}
          style={styles.titleStyle}>
          {translate('pauseAccountModal.title')}
        </RestyleText>
        <RestyleText
          fontFamily={typography['poppins-medium']}
          style={styles.descStyle}>
          {translate('pauseAccountModal.description')}
        </RestyleText>
        <ReStyleButtonContainer style={styles.buttonContainer}>
          {/* =-=-= Ok Button =-=-= */}
          {/* <Button onPress={onCloseModal}>
            {translate('pauseAccountModal.okGotIt')}
          </Button> */}
          <TouchableOpacity onPress={onCloseModal} style={styles.button}>
            <RestyleText style={styles.buttonLabel}>
              {translate('pauseAccountModal.okGotIt')}
            </RestyleText>
          </TouchableOpacity>
        </ReStyleButtonContainer>
      </Box>
      {onCancelPress && (
        <ReStyleButtonContainer
          style={styles.cancel}
          onPress={() => onCancelPress()}>
          <RestyleText fontFamily={typography.poppins} fontSize={14}>
            {translate('common.cancel')}
          </RestyleText>
        </ReStyleButtonContainer>
      )}
    </Modal>
  )
}

export default PauseAccountModal
