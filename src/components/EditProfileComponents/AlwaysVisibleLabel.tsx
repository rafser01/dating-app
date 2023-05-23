import { Image, StyleSheet } from "react-native"
import EyeIcon from '../../assets/icons/eye.png'
import { Box } from "../Box"
import Divider from "../Divider/Divider"
import { RestyleText } from "../ReStyleText"
import { translate } from "../../i18n"
import React from "react"

export const AlwaysVisibleLabel: React.FC = () => {
    return (
        <Box marginHorizontal={'small'} marginTop={'xxxl'}>
          <Divider />
          <Box flexDirection="row" alignItems="center" marginTop={'xl'}>
          <Image source={EyeIcon} style={styles.imageIcon} />
            <RestyleText
              marginLeft={'small'}
              fontFamily="Poppins-Regular"
              fontSize={15}>
              {translate('common.alwaysVisibleOnProfile')}
            </RestyleText>
          </Box>
        </Box>
    )
}

const styles = StyleSheet.create({
    imageIcon: {width: 25, height: 30}
  })