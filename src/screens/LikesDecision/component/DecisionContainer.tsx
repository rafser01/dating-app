import React from 'react'
import { LayoutChangeEvent, StyleSheet, View, ViewStyle } from 'react-native'
type TDecisionContainer = {
    calculateCenter: (value: number) => number
    setContainerStyle: (value: ViewStyle) => void
    containerStyle: ViewStyle
}
export const DecisionContainer: React.FC<TDecisionContainer> = ({children, calculateCenter, setContainerStyle, containerStyle}) => {
    console.log('container style ', containerStyle)
    return (
        <View  onLayout={(event: LayoutChangeEvent) => {
            setContainerStyle({'marginTop': calculateCenter(event?.nativeEvent?.layout?.height)})
          }} style={[styles.container, { marginTop: containerStyle?.marginTop}]}>

          {
            children
          }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1,  position: 'absolute', alignSelf:'center'}
})