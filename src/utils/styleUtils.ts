import { StyleSheet } from 'react-native'

export const dynamicSpace = (value: number) => {
  return StyleSheet.create({
    marginTop: { marginTop: value },
    flex: { flex: value },
  })
}
