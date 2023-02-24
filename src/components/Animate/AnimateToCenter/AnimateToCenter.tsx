// TODO: Will be deleted in next 1 month (14-2-2023)

// import React, { useEffect, useRef } from 'react'
// import { Animated, Easing, StyleProp, ViewStyle } from 'react-native'
// import { SCREEN_HEIGHT } from '../../../constants'

// type Props = {
//   style?: StyleProp<ViewStyle>
//   type: 'image' | 'quote'
//   setViewToCenter?: (v: Animated.Value) => void
//   quoteHeight?: number
//   containerHeight?: number
// }
// export const AnimateToCenter: React.FC<Props> = ({
//   children,
//   style,
//   type,
//   setViewToCenter,
//   quoteHeight = 0,
//   containerHeight,
// }) => {
//   const mainViewToCenter = useRef(new Animated.Value(0)).current

//   useEffect(() => {
//     Animated.timing(mainViewToCenter, {
//       toValue: 1,
//       duration: 500,
//       useNativeDriver: true,
//       easing: Easing.ease,
//     }).start()
//   }, [])
//   setViewToCenter && setViewToCenter(mainViewToCenter)
//   const getTop = () => {
//     const remaining = 100 - (quoteHeight * 100) / SCREEN_HEIGHT
//     switch (true) {
//       case remaining < 40:
//         return [10, 20]
//       case remaining < 50:
//         return [30, 60]
//       case remaining < 60:
//         return [60, 120]
//       default:
//         return [100, 200]
//     }
//   }
//   const getImageTop = () => {
//     if (containerHeight) {
//       return Math.round((SCREEN_HEIGHT / containerHeight) * 80)
//     } else {
//       return 100
//     }
//   }

//   return (
//     <Animated.ScrollView
//       style={[
//         {
//           transform: [
//             {
//               translateY: mainViewToCenter.interpolate({
//                 inputRange: [0, 0.5, 1],
//                 outputRange: [
//                   0,
//                   type == 'quote'
//                     ? getTop()[0]
//                     : (SCREEN_HEIGHT - containerHeight) / 3 || 30,
//                   type == 'quote' ? getTop()[1] : getImageTop(),
//                 ],
//               }),
//             },
//           ],
//           opacity: mainViewToCenter.interpolate({
//             inputRange: [0, 0.2, 0.5, 1],
//             outputRange: [0, 0.2, 0.5, 1],
//           }),
//         },
//         style,
//       ]}>
//       {children}
//     </Animated.ScrollView>
//   )
// }
