import React, { useEffect } from 'react'
import { Keyboard, TouchableOpacity, View } from 'react-native'
import { TextInput } from 'react-native-gesture-handler'
import * as Animatable from 'react-native-animatable'
import { palette } from '../../../theme'
import { styles } from '../LikesDecision.styles'
import { Text } from '../../../components'
import { translate } from '../../../i18n'

type Props = {
  type: 'comment' | 'message'
  setBottomMargin: (v: number) => void
  inputText: string
  setInputText: (v: string) => void
}
export const TextBox: React.FC<Props> = ({
  type,
  setBottomMargin,
  inputText,
  setInputText,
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
  return (
    <View style={styles.comment}>
      <TextInput
        maxLength={180}
        multiline={true}
        placeholder={
          type == 'comment'
            ? translate('likesDecision.add_a_comment')
            : translate('likesDecision.writeAMessage')
        }
        placeholderTextColor={palette.grey4}
        value={inputText}
        onChangeText={setInputText}
        style={type == 'comment' ? styles.commentInput : styles.messageInput}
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
          {/* <TouchableOpacity
            onPress={() => Keyboard.dismiss()}
            style={styles.height}>
            <Text>{translate('common.done')}</Text>
          </TouchableOpacity> */}
        </View>
      )}
    </View>
  )
}
