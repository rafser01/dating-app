import { StyleSheet } from 'react-native'
import { theme } from '../../../theme'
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
    fontSize: 20,
    paddingLeft: 40,
    paddingRight: 40,
    color: Color.WHITE,
    fontWeight: '500',
  },
  notifyGroup: {
    backgroundColor: theme.colors.grey5,
    height: 80,
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 10,
    paddingStart: 8,
    paddingEnd: 0,
    marginLeft: 20,
    marginRight: 10,
    marginTop: 30,
  },
  inviteMeButtonText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 25,
  },
  inviteMeButton: {
    backgroundColor: theme.colors.black,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  inviteMeOtherText: {
    color: theme.colors.black2,
    fontSize: 14,
    fontWeight: 'bold',
    paddingLeft: 10,
    paddingRight: 20,
    lineHeight: 20,
  },
  otherTextGroup: { justifyContent: 'center', alignItems: 'center' },
})
