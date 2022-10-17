import { StyleSheet } from 'react-native'

export const commonStyles = (value: string | number) => {
  return StyleSheet.create({
    height: { height: value },
    width: { width: value },
    justifyContent: { justifyContent: value as AlignMentEnum },
    flex: { flex: value as number },
  })
}

export type AlignMentEnum =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
