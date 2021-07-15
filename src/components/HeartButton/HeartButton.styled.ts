import styled from 'styled-components/native'

export const HeartContainer = styled.View`
  width: 23px;
  height: 23px;
  margin: 13.6px;
`

export const HeartLeftSide = styled.View<{
  emptyBackground?: boolean
}>`
  transform: rotate(-45deg);
  left: 2.2px;
  width: 14px;
  height: 21px;
  position: absolute;
  top: 0;
  border-top-left-radius: 8.4px;
  border-top-right-radius: 8.4px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#FFF' : '#d683cf'};
`

export const HeartRightSide = styled.View<{
  emptyBackground?: boolean
}>`
  transform: rotate(45deg);
  right: 2.2px;
  width: 14px;
  height: 21px;
  position: absolute;
  top: 0;
  border-top-left-radius: 8.4px;
  border-top-right-radius: 8.4px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#FFF' : '#d683cf'};
`
