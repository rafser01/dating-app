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
  left: 2px;
  width: 14px;
  height: 21px;
  position: absolute;
  top: 0;
  border-color: #B99AFF;
  border-left-width: 3px;
  border-right-width: 3px;
  border-top-width: 3px;
  border-bottom-width: 3px;
  border-top-left-radius: 8.4px;
  border-top-right-radius: 8.4px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#FFF' : '#B99AFF'};
`

export const HeartTopSide = styled.View<{
  emptyBackground?: boolean
}>`
  transform: rotate(45deg);
  right: 8.2px;
  width: 10px;
  height: 8px;
  position: absolute;
  top: 7.2px;
  border-left-color: #fff;
  border-left-width: 3px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#fff' : '#B99AFF'};
`

export const HeartRightSide = styled.View<{
  emptyBackground?: boolean
}>`
  transform: rotate(45deg);
  right: 2px;
  width: 14px;
  height: 21px;
  position: absolute;
  top: 0;
  border-color: #B99AFF;
  border-right-width: 3px;
  border-left-width: 3px;
  border-top-width: 3px;
  border-bottom-width: 3px;
  border-top-left-radius: 8.4px;
  border-top-right-radius: 8.4px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#FFF' : '#B99AFF'};
`

export const HeartRiightSide = styled.View<{
  emptyBackground?: boolean
}>`
  transform: rotate(45deg);
  right: 8.2px;
  width: 10px;
  height: 7px;
  position: absolute;
  top: 7.2px;
  border-left-color: #fff;
  border-left-width: 3px;
  background-color: ${({ emptyBackground }) =>
    emptyBackground ? '#fff' : '#B99AFF'};
`
