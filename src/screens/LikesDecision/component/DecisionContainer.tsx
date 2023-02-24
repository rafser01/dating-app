import React from 'react'
import {
  KeyboardAvoidingView,
  LayoutChangeEvent,
  StyleSheet,
  ViewStyle,
} from 'react-native'
type TDecisionContainer = {
  calculateCenter: (value: number) => number
  setContainerStyle: (value: ViewStyle) => void
  containerStyle: ViewStyle
}
export const DecisionContainer: React.FC<TDecisionContainer> = ({
  children,
  calculateCenter,
  setContainerStyle,
  containerStyle,
}) => {
  return (
    <KeyboardAvoidingView
      behavior="position"
      enabled
      onLayout={(event: LayoutChangeEvent) => {
        setContainerStyle({
          marginTop: calculateCenter(event?.nativeEvent?.layout?.height),
        })
      }}
      style={[styles.container, { marginTop: containerStyle?.marginTop }]}>
      {children}
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    alignSelf: 'center',
    width: '95%',
  },
})
