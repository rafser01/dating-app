import React, { useEffect, useRef } from 'react'
import {
  Animated,
  LayoutChangeEvent,
  Platform,
  StyleSheet,
  ViewStyle,
} from 'react-native'

import { Photo } from '../../../components/ProfilePhoto/Photo'
import { RecommendedUser } from '../../../fetchers/users.types'
import { TProfileMeasurement } from '../../../store/likes/Likes.type'
import { Quote } from './Quote'
type TImageQuoteAnimatedView = {
  animateComment: () => void
  containerStyle?: ViewStyle
  element: TProfileMeasurement
  type: 'image' | 'quote'
  friend: RecommendedUser
  id: string
  comment?: string
  setElement?: (v: TProfileMeasurement) => void
}

export const ImageQuoteAnimatedView: React.FC<TImageQuoteAnimatedView> = ({
  animateComment,
  containerStyle,
  element,
  type,
  friend,
  id,
  comment,
  setElement,
}) => {
  const imageQuoteAnimate = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (!calculateToAnimateValue()) return
    Animated.timing(imageQuoteAnimate, {
      toValue: calculateToAnimateValue(),
      duration: 150,
      useNativeDriver: true,
    }).start()

    animateComment && animateComment()
  }, [Platform.OS == 'ios' ? imageQuoteAnimate : null, containerStyle])

  const calculateTopForImageQuote = () => {
    if (!element?.py || !containerStyle?.marginTop) return 0
    const parentElementMarginTop = element?.py < 0 ? 0 : element?.py
    return parentElementMarginTop - (containerStyle?.marginTop || 0)
  }

  const calculateToAnimateValue = () => {
    const defaultTop = (containerStyle?.marginTop as number) || 0
    if (defaultTop == 0) return false
    if ((element?.py < 0 ? 0 : element?.py) < defaultTop) {
      return Math.abs(calculateTopForImageQuote()) + 50 || 0
    } else {
      return -Math.abs(calculateTopForImageQuote()) + 50
    }
  }
  const display = !calculateToAnimateValue() ? 'none' : 'flex'
  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateY: imageQuoteAnimate }] },
        {
          marginTop: calculateTopForImageQuote(),
          display: display,
        },
      ]}
      onLayout={(e: LayoutChangeEvent) => {
        if (type == 'quote') {
          setElement &&
            setElement({ ...element, height: e?.nativeEvent?.layout?.height })
        }
      }}>
      {type == 'image' ? (
        <Photo friend={friend} id={id} comment={comment} isAnimate={true} />
      ) : (
        <Quote friend={friend} id={id} isAnimate={true} />
      )}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: { zIndex: 100, position: 'absolute', alignSelf: 'center' },
})
