import React, { useEffect } from 'react'
import { View, Text, TouchableOpacity, Modal } from 'react-native'

import { TutorialModalProps } from './TutorialModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import styled from 'styled-components/native'

export const MessageListBubbleLeftTriangle = styled.View`
  position: absolute;
  bottom: -10.9px;
  width: 0;
  height: 0;
  background-color: red;
  border-style: solid;
  border-top-width: 30px;
  border-right-width: 10px;
  border-bottom-width: 30px;
  border-left-width: 10px;
  border-top-color: transparent;
  border-right-color: transparent;
  border-left-color: transparent;
  z-index: 50;
  border-bottom-color: #fff;
  right: ${SCREEN_WIDTH * 0.15}px;
  transform: rotate(-109deg);
  margin-left: 0px;
`

const TutorialModal = ({
  visible,
  onClose,
  onOk,
  ms,
  tutorial,
  islikedPage,
  okText = 'Ok, got it',
}: TutorialModalProps) => {
  useEffect(() => {
    setTimeout(() => {
      // onClose() //The tutorial modal should not auto-close but clicked by user.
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
            alignItems: 'center',
            justifyContent: 'center',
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
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'space-around',
              backgroundColor: 'white',
              height: SCREEN_HEIGHT / 3,
              width: islikedPage ? SCREEN_WIDTH * 0.8 : SCREEN_WIDTH * 0.77,
              paddingHorizontal: 20,
              paddingTop: 25,
              borderTopRightRadius: 15,
              borderTopLeftRadius: 15,
              borderBottomLeftRadius: 15,
              borderBottomRightRadius: 15,
              zIndex: 50,
              position: 'absolute',
              top: !islikedPage ? SCREEN_HEIGHT * 0.24 : undefined,
            }}>
            <Text
              style={{
                fontSize: islikedPage ? 29 : 35,
                fontWeight: '600',
                textAlign: 'left',
                lineHeight: islikedPage ? 42 : 50,
              }}>
              {tutorial}
            </Text>
            <View
              style={{
                width: '100%',
                height: SCREEN_HEIGHT * 0.001,
                backgroundColor: '#e5e5e5',
              }}></View>
            <TouchableOpacity
              onPress={onOk}
              style={{
                height: '30%',
                width: '100%',
                paddingTop: 20,
                paddingHorizontal: 10,
              }}>
              <Text
                style={{
                  color: '#842BD7',
                  fontSize: 18,
                  fontWeight: '700',
                  textAlign: 'left',
                }}>
                {okText}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default TutorialModal
