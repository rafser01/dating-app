import React from 'react'
import { Modal } from 'react-native'
import { WebViewFormModalPROPS } from './WebViewFormModal.props'
import { WebView } from 'react-native-webview'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Loader from '../Loader'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import Margin from '../Margin'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { WebViewLoader } from './WebViewFormModal.styled'

const WebViewFormModal = ({
  url,
  onRequestClose,
  ...props
}: WebViewFormModalPROPS) => {
  const { top } = useSafeAreaInsets()

  return (
    <Modal {...props} onRequestClose={onRequestClose} animationType="slide">
      <Margin mt={`${top}px`} />
      <TouchableOpacity onPress={onRequestClose}>
        <IconButton
          icon="arrow-left"
          color={theme.colors.primary}
          size={24}
          onPress={onRequestClose}
        />
      </TouchableOpacity>
      <WebView
        startInLoadingState
        source={{ uri: url }}
        allowsBackForwardNavigationGestures
        style={{ flex: 1 }}
        renderLoading={() => (
          <WebViewLoader style={{ marginTop: -(top * 2) }}>
            <Loader size={24} />
          </WebViewLoader>
        )}
        onNavigationStateChange={navState => {
          if (navState.canGoBack && onRequestClose) onRequestClose()
        }}
      />
    </Modal>
  )
}

export default WebViewFormModal
