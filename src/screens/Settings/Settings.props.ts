import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

export interface SettingsProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  params: { to?: 'account_modal'; openEmailSettings: boolean }
}

export interface AboutMeEntityProps {
  title: string
  value: string | undefined
  visibility:
    | 'Visible'
    | 'Always Hidden'
    | 'Hidden'
    | undefined
    | 'Always Visible'
  placeHolder: string
  onPress: () => void
  hasNEWBubble?: boolean
}
