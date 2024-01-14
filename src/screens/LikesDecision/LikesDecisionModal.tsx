// import React, {
//   FC,
//   forwardRef,
//   useEffect,
//   useImperativeHandle,
//   useRef,
//   useState,
// } from 'react'
// import { Animated, Platform, StyleSheet } from 'react-native'
// import { BlurView } from '@react-native-community/blur'
// import Modal, { SupportedAnimation } from 'react-native-modal'

// type LikeDecisionModalProps = {
//   isVisible: boolean
//   cancel: void
// }
// export const LikeDecisionModal: FC<LikeDecisionModalProps> = forwardRef(
//   ({ isVisible, children }, ref) => {
//     const [blurAmount, setBlurAmount] = useState(8)
//     const opacity = useRef(new Animated.Value(8)).current
//     const [animationOutType, setAnimationOutType] =
//       useState<SupportedAnimation>('fadeOut')
//     const [animationOutTime, setAnimationOutTime] = useState<number>(0)
//     useEffect(() => {
//       if (!isVisible) {
//         return
//       }
//       opacity.setValue(8)
//       Animated.timing(opacity, {
//         toValue: 15,
//         duration: 100,
//         useNativeDriver: true,
//       }).start()
//     }, [isVisible])
//     useEffect(() => {
//       opacity.addListener((v) => {
//         setBlurAmount(v.value)
//       })
//     }, [])
//     useImperativeHandle(ref, () => ({
//       onClose(type: 'like' | 'super-like') {
//         if (type == 'super-like' || type == 'like') {
//           setAnimationOutType('zoomOut')
//           if (Platform.OS == 'android') {
//             setAnimationOutTime(400)
//           }
//           // set default animation out type;
//           setTimeout(() => {
//             setAnimationOutType('fadeOut')
//             if (Platform.OS == 'android') {
//               setAnimationOutTime(0.1)
//             }
//           }, 2000)
//         }
//       },
//     }))
//     return (
//       <Modal
//         animationOut={animationOutType}
//         animationIn={'fadeIn'}
//         style={styles.modal}
//         animationOutTiming={Platform.OS == 'android' ? animationOutTime : 1}
//         animationInTiming={Platform.OS == 'android' ? 0 : 1}
//         isVisible={isVisible}
//         backdropColor="white"
//         backdropOpacity={Platform.OS == 'ios' ? 0.8 : 1}>
//         {Platform.OS == 'ios' ? (
//           <BlurView
//             blurType={'light'}
//             blurAmount={blurAmount}
//             overlayColor={'dark'}
//             style={styles.blurView}>
//             {children}
//           </BlurView>
//         ) : (
//           children
//         )}
//       </Modal>
//     )
//   }
// )

// const styles = StyleSheet.create({
//   modal: { margin: 0 },
//   blurView: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     bottom: 0,
//     right: 0,
//   },
// })
