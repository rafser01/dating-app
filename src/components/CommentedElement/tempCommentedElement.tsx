import { Image, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import React from 'react'
import { ReStyleTextInput } from '../ReStyleText'
import Animated, { FadeInDown, FadeInRight, FadeOutRight } from 'react-native-reanimated';
import { palette, typography } from '../../theme';
import useGoBack from '../../hooks/use-goBack';

const tempCommentedElement = () => {
    const goBack = useGoBack()
  return (
    <Animated.View style={styles.container}>
      <Text style={styles.nameText}>Victoria</Text>
      <Image style={styles.imgStyle} source={require('../../assets/images/Pause.png')} />
      <ReStyleTextInput style={styles.inputStyle} placeholderTextColor={palette.white} placeholder="Add a comment" />
      <View>
        <TouchableOpacity style={styles.likeContainer}>
          <Text>0</Text>
          <Text>*</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>{alert('Send like action')}} style={styles.sendLike}>
          <Text>Send Like</Text>
        </TouchableOpacity>
      </View>
      <TouchableWithoutFeedback onPress={goBack} style={styles.cancelStyle}>
        <Text style={styles.cancelTextStyle}>Cancel</Text>
      </TouchableWithoutFeedback>
    </Animated.View>
  )
}

export default tempCommentedElement

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    nameText: {
        fontFamily: typography.Goulong,
        fontSize: 20
    },
    imgStyle: {
        height: 200,
        width: '100%',
        marginVertical: 20
    },
    inputStyle: {
        height: 60,
        width: '90%',
        backgroundColor: palette.grey2,
        alignSelf: 'center',
        borderRadius: 30
    },
    likeContainer: {
        flexDirection: 'row',
        
    },
    cancelStyle: {
        alignItems: 'center'
    },
    cancelTextStyle: {
        fontFamily: typography['poppins-semibold'],
        fontSize: 14,
        textAlign: 'center'
    },
    sendLike: {
        backgroundColor: palette.altoWhite,
        paddingHorizontal: 20,
        paddingVertical: 10,
        alignItems: 'center',
        marginVertical: 10
    }
})