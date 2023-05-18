import React, { ReactElement } from 'react'
import Entypo from 'react-native-vector-icons/Entypo'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { TouchableOpacity } from 'react-native'

type Props = {
  LeftIconComponent?: ReactElement
  leftIconName?: string
  title?: string
  rightIconName?: string
  RightIconComponent?: ReactElement
  leftIconAction?: () => void
}
export const EditProfileHeader: React.FC<Props> = ({
  leftIconName,
  title,
  LeftIconComponent,
  leftIconAction,
}) => {
  return (
    <Box
      marginTop="small"
      flexDirection="row"
      justifyContent="space-between"
      flex={1}>
      <Box width={'33.33%'}>
        {leftIconName ? (
          <TouchableOpacity onPress={() => leftIconAction && leftIconAction()}>
            <Entypo name={leftIconName} size={30} />
          </TouchableOpacity>
        ) : null}
        {LeftIconComponent && LeftIconComponent}
      </Box>

      <Box width={'33.33%'} alignItems="center">
        <RestyleText fontSize={18} fontFamily="Poppins-Medium" fontWeight="400">
          {title}
        </RestyleText>
      </Box>

      <Box width={'33.33%'} />
    </Box>
  )
}
