import React, { FC } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Modal from "react-native-modal";
import { Text } from '../../components';

type LikeDecisionModalProps = {
    isVisible: boolean
    cancel: void
}
export const LikeDecisionModal: FC<LikeDecisionModalProps> = ({ isVisible, cancel }) => {
    return (
        <Modal style={styles.modal} animationOutTiming={800} animationIn='slideInDown' isVisible={isVisible} backdropColor='white' backdropOpacity={.8}>
            <Animated.ScrollView contentContainerStyle={styles.animatedContentContainer}>
                <View>
                    <Text onPress={cancel}>I am the modal content!</Text>
                </View>
            </Animated.ScrollView>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modal: { alignItems:'center'},
    animatedContentContainer: {flexGrow:1, justifyContent: 'center'},

})