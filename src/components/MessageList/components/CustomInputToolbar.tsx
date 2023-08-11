import React, { MutableRefObject } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
  Image,
  TextInput,
} from 'react-native'
import { InputToolbar } from 'react-native-gifted-chat'
import { dynamicCSS, dynamicSpace } from '../../../utils/styleUtils'
import { styles } from '../MessageList.styled'
import { Box } from '../../Box'
import ArrowTopIcon from '../../../assets/icons/arrow_top.png'
import { InputComposer } from './InputComposer'
type Props = {
  onSend: (message: string) => void
  props: unknown
  text: string
  onTextChanged: (v: string) => void
  composerInputRef?: MutableRefObject<TextInput>
  source: 'chat' | 'profile'
}
export const CustomInputToolbar: React.FC<Props> = ({
  onSend,
  props,
  text,
  onTextChanged,
  composerInputRef,
  source = 'chat',
}) => {
  const DynamicView = Platform.OS == 'ios' ? KeyboardAvoidingView : View
  return (
    <DynamicView
      style={dynamicSpace(1).flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
      <InputToolbar
        {...props}
        containerStyle={
          source == 'chat'
            ? styles.inputToolBarStyle
            : styles.inputToolBarForProfile
        }
        renderSend={() => (
          <TouchableOpacity
            activeOpacity={Platform.OS == 'android' ? 0.5 : 1}
            style={dynamicCSS('maxWidth', 40)}
            onPress={() => {
              if (!onSend) {
                return
              }
              onSend(text?.trim())
              onTextChanged && onTextChanged('')
            }}
            disabled={!text}>
            <Box
              marginBottom={'five'}
              width={40}
              height={40}
              justifyContent="center"
              alignItems="center"
              backgroundColor={props?.text ? 'primary' : 'disabled_deep'}
              borderRadius={25}>
              <Image style={styles.sendIcon} source={ArrowTopIcon} />
            </Box>
          </TouchableOpacity>
        )}
        renderComposer={(composerProps) => {
          return (
            <InputComposer
              composerInputRef={composerInputRef}
              composerProps={composerProps}
              onTextChanged={onTextChanged}
            />
          )
        }}
      />
    </DynamicView>
  )
}
