import React, { forwardRef, useEffect } from 'react'
import { Animated, StyleSheet, ViewStyle } from 'react-native'
import { Photo } from '../../../components/ProfilePhoto/Photo'
import { RecommendedUser } from '../../../fetchers/users.types'
import { TProfileMeasurement } from '../../../store/likes/Likes.type'
import { Quote } from './Quote'
type TImageQuoteAnimatedView = {
    lock: boolean
    setLock: (value: boolean) => void
    animateComment: () => void;
    containerStyle?: ViewStyle
    element: TProfileMeasurement
    type: 'image' | 'quote'
    friend: RecommendedUser
    id: string
    comment?: string
}

export const ImageQuoteAnimatedView: React.FC<TImageQuoteAnimatedView> = ({lock, setLock,animateComment, containerStyle, element, type,
friend, id, comment}) => {
    const imageQuoteAnimate = new Animated.Value(0)
    useEffect(() => {
        if(lock) return
        Animated.timing(imageQuoteAnimate, {
          toValue: calculateToAnimateValue(),
          duration: 600,
          useNativeDriver: false
        }).start()
    
        animateComment && animateComment()
        
        setTimeout(()=> {
          setLock(true)
        }, 1000)
      }, [imageQuoteAnimate])
      const calculateTopForImageQuote = () => {
        if(!element?.py || !containerStyle?.marginTop) return 0
        const parentElementMarginTop = element?.py < 0 ? 0 : element?.py
        return parentElementMarginTop - (containerStyle?.marginTop || 0)
      }

      const calculateToAnimateValue = () => {
        const defaultTop = containerStyle?.marginTop as number  || 0
    
        if(((element?.py < 0 ? 0 : element?.py) < defaultTop) ) {
          return Math.abs(calculateTopForImageQuote())+50 || 0
        }  else {
          return - Math.abs(calculateTopForImageQuote())+50
        }
      }
    
    return (
        <Animated.View  style={[styles.container, {transform: [{translateY: imageQuoteAnimate}]}, {
            marginTop: calculateTopForImageQuote()
        }]}>
       {type == 'image' ? (
         <Photo friend={friend} id={id} comment={comment} />
       ) : (
         <Quote
           friend={friend}
           id={id}
         />
       )}
     </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {zIndex: 100, position: 'absolute',
    alignSelf:'center'}
})