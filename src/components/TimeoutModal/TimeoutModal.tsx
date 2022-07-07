import React, { useEffect } from 'react'
import { Portal } from 'react-native-paper'
import { theme } from '../../theme'
import { TimeoutModalProps } from './TimeoutModal.props'
import {
  TimeoutModalContainer,
  TimeoutModalIcon,
  TimeoutModalIconContainer,
} from './TimeoutModal.styled'

const TimeoutModal = ({
  visible,
  onClose,
  icon,
  ms = 1000,
  width,
  height,
}: TimeoutModalProps) => {
  useEffect(() => {
    setTimeout(() => {
      onClose()
    }, ms)
  }, [visible])

  return (
    <Portal>
      <TimeoutModalContainer
        visible={visible}
        onDismiss={onClose}
        contentContainerStyle={{
          shadowColor: theme.colors.transparent,
        }}>
        <TimeoutModalIconContainer>
          {icon && width && height && (
            <TimeoutModalIcon source={icon} width={width} height={height} />
          )}
        </TimeoutModalIconContainer>
      </TimeoutModalContainer>
    </Portal>
  )
}

export default TimeoutModal
