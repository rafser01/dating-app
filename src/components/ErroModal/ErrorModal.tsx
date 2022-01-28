import React from 'react'
import { View, Text, TouchableOpacity, Modal } from 'react-native'

import { ErrorModalProps } from './ErrorModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import styled from 'styled-components/native'
import { typography } from '../../theme'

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

const ErrorModal = ({
  visible,
  onClose,
  onOk,
  // ms,
  tutorial,
  islikedPage,
}: ErrorModalProps) => {
  // useEffect(() => {
  //   setTimeout(() => {
  //     onClose()
  //   }, ms)
  // }, [visible])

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
              justifyContent: 'space-between',
              backgroundColor: 'white',
              height: SCREEN_HEIGHT / 3,
              width: islikedPage ? SCREEN_WIDTH * 0.8 : SCREEN_WIDTH * 0.77,
              paddingTop: 35,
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
                fontSize: 30,
                fontWeight: '600',
                textAlign: 'left',
                lineHeight: 50,
              }}>
              {tutorial}
            </Text>
            <Text
              style={{
                fontSize: 21,
                fontWeight: 'normal',
                textAlign: 'center',
                color: '#717171',
                lineHeight: 30,
                fontFamily: typography.nats,
                paddingHorizontal: 20,
              }}>
              That number didn’t work, either because it’s a landline or an
              unreachable carrier.
            </Text>
            <View
              style={{
                width: '100%',
                marginTop: 10,
                justifyContent: 'center',
                alignContent: 'center',
              }}>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  onPress={onClose}
                  style={{
                    width: '50%',
                    height: 60,
                    borderRightWidth: 1,
                    borderTopWidth: 1,
                    borderColor: '#979797',
                    justifyContent: 'center',
                    alignContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#842BD7',
                      fontSize: 22,
                      textAlign: 'center',
                      fontFamily: typography.nats,
                    }}>
                    Edit Number
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onOk}
                  style={{
                    width: '50%',
                    height: 60,
                    borderTopWidth: 1,
                    borderColor: '#979797',
                    justifyContent: 'center',
                    alignContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#545454',
                      fontSize: 22,
                      textAlign: 'center',
                      fontFamily: typography.nats,
                    }}>
                    Report Error
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default ErrorModal
