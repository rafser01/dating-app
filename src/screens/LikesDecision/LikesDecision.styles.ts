import { StyleSheet } from 'react-native'
import { palette, typography } from '../../theme'

export const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, flex: 1 },
  name: {
    fontSize: 30,
    fontFamily: typography.timesBold,
    fontWeight: '600',
  },
  comment: {
    width: '100%',
    height: 60,
    borderWidth: 2,
    borderColor: palette.grey5,
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionContainer: { flexDirection: 'row' },
  superLikeBtn: {
    width: '25%',
    backgroundColor: palette.purpleLight,
    borderRadius: 33,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
  },
  superLikeIndicatorIcon: { width: 30, height: 30 },
  sendLikeBtn: { width: '65%', marginLeft: '5%' },
  cancelBtn: {
    width: '100%',
    height: 40,
    alignItems: 'center',
    marginVertical: 20,
  },
  doneGroup: { flex: 0.2, alignItems: 'center', justifyContent: 'center' },
  commentInput: { flex: 0.8 },
  height: { height: 20 },
  superLikeAnimation: { backgroundColor: palette.white },
})
