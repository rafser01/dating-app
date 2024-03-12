import React, { useRef } from 'react'
// import { HowToReachSurveyModalProps } from './SurveyModal.props'
import Modal from 'react-native-modal'

import { KeyboardAvoidingView, StyleSheet } from 'react-native'

import { SurveyHeaderContainer } from '../../screens/Discover/components/DiscoverySurveyModal/components/SurveyHeader'
import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../Box'

type Props = {
  title?: string
  setPromptVisible: (v: boolean) => void
  isVisible: boolean
}
export const BottomPrompt: React.FC<Props> = ({
  title = '',
  children,
  isVisible,
  setPromptVisible,
}) => {
  //   const [isVisible, setPromptVisible] = useState<boolean>(false)

  const slideOutAnimation = useRef('slideOutDown')
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalStyle}
      animationInTiming={400}
      animationOutTiming={400}
      animationIn={'slideInUp'}
      onBackdropPress={() => setPromptVisible(false)}
      animationOut={slideOutAnimation.current}>
      <KeyboardAvoidingView behavior="position" enabled>
        <SurveyHeaderContainer
          titleContainerStyle={dynamicCSS('marginTop', -15)}
          title={title}
          closeAction={() => setPromptVisible(false)}
        />

        <Box backgroundColor="white">{children}</Box>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  },
})
