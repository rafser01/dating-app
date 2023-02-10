import React, { FC, useEffect, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { BlurView } from '@react-native-community/blur'
import Modal from "react-native-modal";
import { Text } from '../../components';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants';

type LikeDecisionModalProps = {
    isVisible: boolean
    cancel: void
}
export const LikeDecisionModal: FC<LikeDecisionModalProps> = ({ isVisible, children }) => {
    const [blurAmount, setBlurAmount] = useState(0)
    const opacity = useRef(new Animated.Value(0)).current
    useEffect(()=> {
        opacity.setValue(0)
        Animated.timing(opacity, {
            toValue: 15,
            duration: 300,
            useNativeDriver: false
        }).start()
    }, [isVisible])
    useEffect(() => {
        // opacity = new Animated.Value(0)
        opacity.addListener(v => {
            setBlurAmount(v.value)
        })
    }, [])
    return (
        <Modal animationIn={'fadeIn'} style={styles.modal} transparent={true}  animationOutTiming={1} animationInTiming={50} isVisible={isVisible} backdropColor='white' backdropOpacity={.8} >
            {/* <Animated.ScrollView   contentContainerStyle={styles.animatedContentContainer}>

                    {children}

            </Animated.ScrollView> */}
            
            
            
            <BlurView
              blurType={'light'}
              blurAmount={blurAmount}
              overlayColor={'dark'}
              style={styles.blurView}
            >
                <View>
                {children}
                </View>
                </BlurView>
            
         
        </Modal>
    )
}

const styles = StyleSheet.create({
    modal: { margin: 0},
    // animatedContentContainer: {flexGrow:1, justifyContent: 'center', marginTop: -50},
    blurView: {
        position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0
  }

})