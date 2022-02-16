import { StyleSheet } from 'react-native';
import { SCREEN_HEIGHT } from '../../constants/layout';
import { typography } from '../../theme';


const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "baseline",
    },
    mainContainer: {
        flexDirection: "row",
        backgroundColor: "white",
        padding: 10,
        position: 'absolute',
        borderTopColor: '#e5e5e5',
        borderTopWidth: 1,
        flex: 1,
        alignItems: "baseline",
        width: '100%',
        bottom: 0,
        maxHeight: 250
    },
    textInput: {
        flex: 1,
        marginHorizontal: 10,
        flexDirection: 'column',
        fontFamily: typography.alata,
        fontSize: 16
    },
    root: {
        justifyContent: 'center',
        alignItems: 'baseline',
        bottom: -50
    },
});

export default styles;