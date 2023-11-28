import React from 'react'
import { PauseAccountModalProps } from './PauseAccountModal.props'
import PauseModalImage from '../../assets/images/Settings/pauseImage.png' 
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { styles } from './PauseAccountModal.styled'
import { Box } from '../Box'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../ReStyleText'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'
import Button from '../Button'
import { Modal } from 'react-native-paper'

// import { ampli } from '../../ampli'

const PauseAccountModal = ({
  visible,
  onCloseModal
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
      contentContainerStyle={{
        shadowColor: palette.grey4,
      }}
      style={styles.modalContainer}>
      {/* =-=-= Image Container =-=-= */}
      <Box marginTop={'xl'} alignItems="center">
        <FastImage source={PauseModalImage} style={styles.imgStyle} />
      </Box>
      {/* =-=-= Content Container =-=-= */}
      <Box marginLeft={'thirty'}>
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
        <Button
            onPress={() => {
                console.log("clicked")
            }}>
            {translate('pauseAccountModal.okGotIt')}
          </Button>
        </ReStyleButtonContainer>
      </Box>
      <ReStyleButtonContainer style={styles.cancel} onPress={()=>console.log("cancel")}>
        <RestyleText fontFamily={typography.poppins} fontSize={14}>{translate("common.cancel")}</RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}

export default PauseAccountModal
