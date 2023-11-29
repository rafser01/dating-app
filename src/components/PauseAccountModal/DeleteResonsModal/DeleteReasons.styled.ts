import { StyleSheet } from "react-native";
import { palette } from "../../../theme";

import { SCREEN_HEIGHT } from "../../../constants";

const MODAL_HEIGHT = SCREEN_HEIGHT * 0.66

export const styles = StyleSheet.create({
    container: {
        justifyContent: 'flex-start',
        backgroundColor: palette.white,
        paddingTop: 10,
        marginHorizontal: 10,
        height: MODAL_HEIGHT,
        borderRadius: 10,
      },
      closeContainer: {
        position: 'absolute',
        right: 20, 
        top: 30 
      },
      radioUnselect: {
        width: 16,
        height: 16,
        borderRadius: 10,
        backgroundColor: palette.grey6,
        marginVertical: 14,
      },
      radioSelected: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginVertical: 14,
        borderColor: palette.primary,
        borderWidth: 7,
      },
      titleStyle: {
        paddingHorizontal: 30,
        paddingVertical: 20,
        fontSize: 32,
      },
      descStyle: {
        width: '75%',
        fontSize: 14,
        lineHeight: 17,
        paddingVertical: 10,
        marginTop: 5
      },
      cancel: {
        alignItems: 'center',
        marginTop: 40
      },
      imgStyle: { height: 15, width: 14, tintColor: palette.black },
      heroImageStyle: { height: 150, width: '90%', marginTop: 30 }
})