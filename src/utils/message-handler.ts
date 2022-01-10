import { showMessage } from 'react-native-flash-message'
import { translate } from '../i18n'

export class MessageHandler {
  info(message: string, shouldTranslate = true) {
    showMessage({
      type: 'info',
      message: shouldTranslate ? translate(message) : message,
    })
  }
  danger(message: string, shouldTranslate = true) {
    showMessage({
      type: 'danger',
      message: shouldTranslate ? translate(message) : message,
    })
  }

  format(message: string, key: string) {
    console.log(key)
    return JSON.parse(message)
  }
}

export default new MessageHandler()
