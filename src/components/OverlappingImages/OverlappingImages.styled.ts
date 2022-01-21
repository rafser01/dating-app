import styled from 'styled-components/native'

export const OverlappingImagesContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
`
export const OverlappingImagesItem = styled.Image<{
  isOverlapp: boolean
  size: number
}>`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  resize-mode: cover;
  border-radius: ${({ size }) => `${size * 0.5}px`};
  border-width: 4px;
  border-color: ${({ theme }) => theme.colors.primary};

  ${({ isOverlapp, size }) =>
    isOverlapp &&
    `
    margin-left: -${size * 0.29}px;
  `}
`

export const OverlappingImagesItemLoader = styled.View<{
  isOverlapp: boolean
  size: number
}>`
  position: absolute;
  ${({ isOverlapp, size }) =>
    isOverlapp &&
    `
    margin-left: -${size * 0.29}px;
  `}
`
