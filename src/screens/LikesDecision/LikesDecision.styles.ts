import { Platform, StyleSheet } from 'react-native'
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
    marginBottom: 15,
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
  sendLikeBtn: { width: '69%', marginLeft: '5%' },
  cancelBtn: {
    width: '100%',
    height: 40,
    alignItems: 'center',
    marginVertical: 20,
  },
  doneGroup: { flex: 0.1, alignItems: 'center', justifyContent: 'center' },
  commentInput:
    Platform.OS == 'ios'
      ? { flex: 0.9, lineHeight: 13 }
      : { flex: 0.9, paddingVertical: 20, height: 80 },
  messageInput:
    Platform.OS == 'ios'
      ? { flex: 0.9, lineHeight: 13 }
      : { flex: 0.9, paddingVertical: 20, height: 80 },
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
})
