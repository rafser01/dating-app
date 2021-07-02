import styled from 'styled-components/native'
import { Platform } from 'react-native'

export const OverlappingImagesContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  ${() =>
    Platform.OS === 'ios'
      ? `
    shadowColor: '#000',
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
`
      : `
    elevation: 8;
`}
`
export const OverlappingImagesItem = styled.Image<{ isOverlapp: boolean }>`
  width: 120px;
  height: 120px;
  resize-mode: cover;
  border-radius: 60px;
  border-width: 4px;
  border-color: ${({ theme }) => theme.colors.primary};

  ${({ isOverlapp }) =>
    isOverlapp &&
    `
    margin-left: -40px;
  `}
`
