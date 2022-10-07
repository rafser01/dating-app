import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  introContainer: { flex: 1 },
  bannerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 0.9,
  },
  bannerInnerGroup: { paddingTop: '20%' },
  actionContainer: { alignItems: 'center', flex: 1.1, paddingHorizontal: 40 },
  sloganGroup: { paddingBottom: 20 },
  sloganTextStyle: { fontSize: 20 },
  referExplanationGroup: { paddingHorizontal: 10 },
  referExplanationText: { fontSize: 15, fontWeight: '400' },
  referButtonGroup: { paddingTop: 50 },
  referButton: { paddingHorizontal: 40 },
  mayBeLetterLink: { alignItems: 'center', paddingTop: 15 },
})
