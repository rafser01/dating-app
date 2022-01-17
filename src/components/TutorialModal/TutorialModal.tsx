import React, { useEffect } from 'react'
import { View, Text, Pressable, Modal, Image } from 'react-native'
import { Divider } from 'react-native-paper'

import { TutorialModalProps } from './TutorialModal.props'
import LikesIcon from '../../assets/icons/heart.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

const TutorialModal = ({
  visible,
  onClose,
  onOk,
  ms,
  tutorial,
  okText = 'Ok, got it',
}: TutorialModalProps) => {
  useEffect(() => {
    setTimeout(() => {
      onClose()
    }, ms)
  }, [visible])

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onClose()
      }}>
      <View>
        <View
          style={{
            height: SCREEN_HEIGHT,
            width: SCREEN_WIDTH,
          }}>
          <View
            style={{
              bottom: 0,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'black',
              height: SCREEN_HEIGHT,
              width: SCREEN_WIDTH,
              paddingLeft: 10,
              paddingRight: 10,
              opacity: 0.4,
            }}
          />
          <View
            style={{
              height: SCREEN_HEIGHT * 0.58,
              width: SCREEN_WIDTH,
              position: 'absolute',
            }}>
            <View
              style={{
                alignSelf: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'white',
                height: SCREEN_HEIGHT / 3,
                width: SCREEN_WIDTH * 0.9,
                paddingHorizontal: 20,
                paddingTop: 25,
                borderTopRightRadius: 15,
                borderTopLeftRadius: 15,
                borderBottomLeftRadius: 15,
                borderBottomRightRadius: 30,
                zIndex: 50,
                position: 'absolute',
                marginTop: SCREEN_HEIGHT * 0.2,
              }}>
              <Text
                style={{
                  fontSize: 35,
                  fontWeight: '600',
                }}>
                {tutorial}
              </Text>
              <Divider />
              <Pressable
                onPress={onOk}
                style={{
                  height: '30%',
                  width: '100%',
                  paddingTop: 20,
                  justifyContent: 'flex-start',
                }}>
                <Text
                  style={{
                    color: '#842BD7',
                    fontSize: 16,
                    fontWeight: '700',
                  }}>
                  {okText}
                </Text>
              </Pressable>
            </View>
            <View
              style={{
                height: 50,
                width: 50,
                backgroundColor: 'white',
                borderRadius: 25,
                position: 'absolute',
                bottom: 0,
                right: '5%',
                zIndex: 50,
                shadowOffset: { width: 0, height: 1 },
                elevation: 2,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                source={LikesIcon}
                style={{ width: 25, height: 25 }}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default TutorialModal
