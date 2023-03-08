import React, { forwardRef, useImperativeHandle } from 'react';
import Animated, { Easing, useSharedValue, withTiming, useAnimatedStyle, withDelay, runOnJS } from 'react-native-reanimated'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from '../Discover';
import { theme } from '../../../theme';

type Props ={
    isLikesDecisionVisible: boolean
    setLikesDecisionVisible: (v: boolean) => void
}

export const DynamicView: React.FC<Props> = forwardRef(({isLikesDecisionVisible, children, setLikesDecisionVisible}, ref) => {

    const opacity = useSharedValue(1)

    const rootAnimatedStyles = useAnimatedStyle(() => {
        return {
            opacity: opacity.value
        }
    })

    useImperativeHandle(ref, () => ({
        onLikesImageClick(){
            opacity.value = withTiming(0.02, {duration: 500, easing: Easing.in}, () => {
                opacity.value = withDelay(2000, withTiming(1, {duration: 500}, ()=> {
                    runOnJS(setLikesDecisionVisible)(false)
                }))
            })
        }
    }))
    
    // if(isLikesDecisionVisible){
        return (
            <Animated.View style={[rootAnimatedStyles]}>
                {children}
            </Animated.View>
        )
    // }
    const { white, gradientGray1, gradientGray2, gradientGray3 } = theme.colors
    return(
        <LinearGradient style={styles.container} colors={[white, gradientGray1, gradientGray2, gradientGray3]} locations={[0.2, 0.4, 0.5, 1]}>
            {children}
        </LinearGradient>
    )
})