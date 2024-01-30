import React from 'react'
import { Modal, StyleSheet } from 'react-native'
import { WebViewModalPROPS } from './WebViewModal.props'
import { WebView } from 'react-native-webview'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Loader from '../Loader'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import Margin from '../Margin'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { WebViewLoader } from './WebViewModal.styled'

const WebViewModal = ({ uri, onRequestClose, ...props }: WebViewModalPROPS) => {
  const { top } = useSafeAreaInsets()

  return (
    <Modal
      {...props}
      onRequestClose={onRequestClose}
      animationType="slide"
      animated={true}>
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
        source={{ uri }}
        allowsBackForwardNavigationGestures
        style={styles.container}
        renderLoading={() => (
          <WebViewLoader style={{ marginTop: -(top * 2) }}>
            <Loader size={24} />
          </WebViewLoader>
        )}
        onNavigationStateChange={(navState) => {
          if (navState.canGoBack && onRequestClose) onRequestClose()
        }}
      />
    </Modal>
  )
}

export default WebViewModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
