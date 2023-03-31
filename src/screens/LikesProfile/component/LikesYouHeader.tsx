import React, { forwardRef, useImperativeHandle } from 'react';
import { IconButton } from 'react-native-paper';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { DURATION_C } from '../../../constants/animation';
import { StyleSheet } from 'react-native';

export const LikesYouHeader = forwardRef(({navigation, setHeaderComponentHeight}, ref) => {
    useImperativeHandle(ref, () => ({
        onOpen(){
            opacity.value = withTiming(0, {duration: DURATION_C})
        },
        onClose(){
            opacity.value = withTiming(1, {duration: DURATION_C})
        }
    }))
    const opacity = useSharedValue(1)
    const container = useAnimatedStyle(()=> ({
        opacity: opacity.value
    }))
    return (
        <Animated.View style={[styles.container , container]} onLayout={(event) => {
            setHeaderComponentHeight && setHeaderComponentHeight(event?.nativeEvent?.layout?.height)
          }}>
            <IconButton
            icon="chevron-left"
            size={28}
            onPress={() => navigation.goBack()}
            style={{margin: 0, padding: 0 }}
          />
        </Animated.View>
    )
})

const styles = StyleSheet.create({
    container: {width: '100%', position:'absolute'}
})