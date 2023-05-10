import React, { useEffect, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native'
import Modal from 'react-native-modal'

import { Text } from '../../../../components'
import { SCREEN_WIDTH } from '../../../../constants'
import { translate } from '../../../../i18n'
import { palette, theme } from '../../../../theme'

type TOtherOptionModal = {
  isVisible: boolean
  setOptionText: (reason: string) => void
  reason: string
  close: () => void
  onAction: () => void
}
export const OtherOptionModal = ({
  isVisible,
  setOptionText,
  reason,
  close,
  onAction,
}: TOtherOptionModal) => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false)

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true)
      }
    )
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false)
      }
    )

    return () => {
      keyboardDidHideListener.remove()
      keyboardDidShowListener.remove()
    }
  }, [])
  const DynamicView = Platform.OS == 'android' ? View : KeyboardAvoidingView
  return (
    <Modal
      style={styles.modal}
      isVisible={isVisible}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}>
      <DynamicView
        style={styles.container}
        behavior={Platform.OS == 'android' ? 'height' : 'padding'}
        enabled>
        <View style={styles.otherTextGroup}>
          <Text style={styles.otherText}>{translate('common.Other')}</Text>
        </View>
        <View style={styles.inputGroup}>
          <TextInput
            placeholder={
              isKeyboardVisible ? '' : translate('common.enterAboutReason')
            }
            textAlignVertical="top"
            textAlign="center"
            onChangeText={setOptionText}
            value={reason || ''}
            style={styles.input}
            selectionColor={theme.colors.primary}
            returnKeyType="done"
          />
        </View>
        <TouchableOpacity
          disabled={reason?.length < 6}
          onPress={onAction}
          style={[
            styles.saveBtnGroup,
            reason?.length < 6 ? { backgroundColor: palette.disabled } : {},
          ]}>
          <Text style={styles.unmatchText}>
            {translate('common.unmatchAndReport')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => close()} style={styles.cancelGroup}>
          <Text style={styles.cancelText}>{translate('common.cancel')}</Text>
        </TouchableOpacity>
      </DynamicView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modal: {
    width: SCREEN_WIDTH,
    marginHorizontal: 0,
    marginBottom: 0,
  },
  container: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    backgroundColor: theme.colors.white,
    marginTop: 'auto',
    padding: 10,
  },
  otherTextGroup: { flexDirection: 'row', justifyContent: 'center' },
  otherText: { fontSize: 18, fontWeight: '600' },
  inputGroup: { paddingHorizontal: 10, paddingVertical: 30 },
  input: {
    paddingVertical: 20,
    borderColor: theme.colors.grey2,
    borderWidth: 1,
    borderRadius: 10,
  },
  saveBtnGroup: {
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 10,
  },
  unmatchText: { fontSize: 16, color: theme.colors.white, fontWeight: '600' },
  cancelGroup: {
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
  },
  cancelText: { fontSize: 14 },
})
