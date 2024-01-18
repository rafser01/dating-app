import { Platform, StyleSheet } from 'react-native'
import { palette, typography } from '../../theme'
import { SCREEN_HEIGHT } from '../../constants'

export const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, flex: 1 },
  name: {
    fontSize: 30,
    fontFamily: typography['poppins-semibold'],
    fontWeight: '600',
  },
  comment: {
    backgroundColor: palette.white,
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 8,
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionContainer: { flexDirection: 'row' },
  superLikeBtn: {
    width: '25%',
    backgroundColor: palette.superLikeButtonColor,
    borderRadius: 33,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
  },
  superLikeIndicatorIcon: { width: 25, height: 25 },
  sendLikeBtn: {
    width: '69%',
    marginLeft: '5%',
    backgroundColor: palette.yellow2,
    height: SCREEN_HEIGHT * 0.06,
  },
  cancelBtn: {
    width: '100%',
    height: 40,
    alignItems: 'center',
    marginVertical: 20,
  },
  doneGroup: { flex: 0.18, height: '100%', alignItems: 'center', top: 5 },
  commentInput:
    Platform.OS == 'ios'
      ? {
          flex: 0.82,
          lineHeight: 26,
          fontFamily: typography.poppins,
          textAlignVertical: 'center',
        }
      : { flex: 0.82, fontFamily: typography.poppins },
  messageInput:
    Platform.OS == 'ios'
      ? { flex: 0.82, lineHeight: 26, fontFamily: typography.poppins }
      : { flex: 0.82, fontFamily: typography.poppins },
  height: { height: 20 },
  superLikeAnimation: { backgroundColor: palette.white, zIndex: 1000 },
  reLikeButton: { width: '100%', height: 50 },
  reLikeOfSuperLikes: {
    width: '100%',
    height: 50,
    backgroundColor: palette.darkYellow,
  },
  leftArrow: {
    position: 'absolute',

    bottom: -10,

    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderBottomWidth: 30,
    borderLeftColor: palette.transparent,
    borderRightColor: palette.transparent,
    borderBottomColor: palette.lightYellow,
    transform: [
      {
        rotate: '90deg',
      },
    ],
  },
  photoComment: {
    borderRadius: 10,
    maxWidth: '90%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: -40,
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  titleGroup: { flexDirection: 'row', alignItems: 'center' },
  titleWithIcon: { width: 30, height: 30, marginRight: 5 },
  messageOrComment: { paddingHorizontal: 20 },
  TextStyleForAndrd:
    Platform.OS === 'ios'
      ? { fontFamily: typography['poppins-semibold'] }
      : { fontFamily: typography['poppins-bold'], fontWeight: '600' },

  doneContainer: {
    position: 'absolute',
    bottom: 15,
    right: 5,
    marginHorizontal: 'auto',
  },
  doneTextStyle: {
    fontFamily: typography['poppins-bold'],
    fontSize: 15,
    color: palette.activeLink,
  },
})
