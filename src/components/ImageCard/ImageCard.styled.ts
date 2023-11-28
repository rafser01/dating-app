import { ImageResizeMode, TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'
import { theme } from '../../theme'

export const IMAGE_SIZE = SCREEN_WIDTH * 0.27

export const ImageCardContainer = styled(TouchableOpacity)<{
  loaded: boolean
}>`
  margin-top: 11px;
  width: ${IMAGE_SIZE}px;
  height: ${IMAGE_SIZE}px;
  ${({ loaded, theme }) =>
    !loaded &&
    `border: 0.6px ${theme.colors.disabled}; background-color: white;`}
  border-radius: 10px;
  align-items: center;
  justify-content: center;
`

export const ImageCardPrompt = styled.View`
  position: absolute;
  bottom: 5px;
  left: 5px;
  background-color: #1a1d15d6;
  border-radius: 25px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-right: 10px;
  padding-left: 2.5px;
`

export const ImageCardRemoveIcon = styled(TouchableOpacity)`
  position: absolute;
  width: 22px;
  height: 22px;
  top: -10px;
  right: -5px;
  border-radius: 100px;
  background: white;
  align-items: center;
  justify-content: center;
  shadow-color: ${theme.colors.black};
  shadow-offset: { width: 0, height: 1 };
  shadow-opacity: 0.125;
  shadow-radius: 2.5px;
  elevation: 2;
`

export const ImageLoader = styled.View`
  position: absolute;
`
export const OptionLabelText = styled.Text`
  font-weight: bold;
  font-size: 16px;
`
export const customActionSheetStyles = {
  body: {
    flex: 1,
    alignSelf: 'flex-end',
    backgroundColor: 'transparent',
    paddingLeft: 10,
    paddingRight: 10,
    marginBottom: 30,
  },
  titleBox: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: 50,
  },
  buttonBox: {
    borderBottomLeftRadius: 10,
    height: 60,
    borderBottomRightRadius: 10,
    marginBottom: 10,
  },
  cancelButtonBox: {
    height: 50,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  imageStyle: {
    resizeMode: 'cover' as ImageResizeMode,
    borderRadius: 10,
    width: '100%',
    height: '100%',
  },
  iconButton: { margin: 0 },
}
