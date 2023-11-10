import React, { useEffect } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  View,
  ViewStyle,
  TextInput,
  Text,
  TouchableOpacity,
} from 'react-native'
import KeyboardManager from 'react-native-keyboard-manager'

import * as Animatable from 'react-native-animatable'
import { palette } from '../../../theme'
import { styles } from '../LikesDecision.styles'

import { translate } from '../../../i18n'

type Props = {
  type: 'comment' | 'message'
  setBottomMargin?: (v: number) => void
  inputText: string
  setInputText: (v: string) => void
  style?: ViewStyle
}
export const TextBox: React.FC<Props> = ({
  type,
  setBottomMargin,
  inputText,
  setInputText,
  style = {},
}) => {
  const remainingCharacterLimit = 180 - inputText.length
  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', (evt) => {
      setBottomMargin && setBottomMargin(evt.endCoordinates.height)
    })
    Keyboard.addListener('keyboardWillHide', () => {
      setBottomMargin && setBottomMargin(0)
    })
  }, [])

  useEffect(() => {
    KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
    return () => {
      KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
    }
  }, [])
  return (
    <KeyboardAvoidingView
      style={[styles.comment, style]}
      behavior={'padding'}
      enabled>
      <TextInput
        returnKeyType="next"
        maxLength={180}
        multiline={true}
        numberOfLines={5}
        placeholder={
          type == 'comment'
            ? translate('likesDecision.add_a_comment')
            : translate('likesDecision.writeAMessage')
        }
        placeholderTextColor={palette.grey8}
        value={inputText}
        onChangeText={setInputText}
        style={type == 'comment' ? styles.commentInput : styles.messageInput} // add change here
      />
      {type == 'comment' && (
        <View style={styles.doneGroup}>
          <View style={styles.height}>
            {remainingCharacterLimit < 50 && (
              <Animatable.Text
                easing={'ease-in-out'}
                useNativeDriver={true}
                animation="fadeIn"
                style={{
                  color:
                    remainingCharacterLimit < 10
                      ? palette.error
                      : palette.grey3,
                }}>
                {remainingCharacterLimit}
              </Animatable.Text>
            )}
          </View>
        </View>
      )}
          <TouchableOpacity onPress={()=>Keyboard.dismiss()} style={styles.doneContainer}>
            {inputText.length > 0 && (
              <Animatable.Text
                easing={'ease-in-sine'}
                useNativeDriver={true}
                animation="fadeIn"
                style={styles.doneTextStyle}>
                {translate('common.done')}
              </Animatable.Text>
            )}
          </TouchableOpacity>
    </KeyboardAvoidingView>
  )
}
