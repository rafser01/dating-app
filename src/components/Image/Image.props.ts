import { StyleProp } from 'react-native'

export type ImageProps = {
  url: string | undefined | null
  style: StyleProp<ImageProps>
  loaderStyle?: StyleProp<ImageProps>
}
