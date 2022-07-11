import { StyleSheet } from 'react-native'
import { Color } from '../../../theme/color'

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    height: '15%',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  image: { width: 40, height: 40 },
  text: {
    fontSize: 24,
    paddingLeft: 40,
    paddingRight: 40,
    color: Color.WHITE,
    fontWeight: '500',
  },
})
