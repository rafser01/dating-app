import {Alert} from 'react-native'
import {HttpError} from '../hooks/use-http/use-http.types'
import {translate} from '../i18n'

export class ErrorHandler {
  simpleMessage(error: any): void {
    if (error instanceof HttpError) {
      // Alert.alert(translate(`httpErrors.${error.problem}`), error.message);
    } else if (typeof error === 'object') {
      Alert.alert(error.title, error.message)
    } else if (typeof error === 'string') {
      Alert.alert(translate('errors.genericError'), error)
    }
  }
}

export const errorHandler = new ErrorHandler()
