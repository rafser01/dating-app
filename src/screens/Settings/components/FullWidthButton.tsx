import { Image as RNImage, ImageSourcePropType } from 'react-native'
import React from 'react'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { Box } from '../../../components/Box'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { dynamicCSS } from '../../../utils/styleUtils'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'
import { useNavigation } from '@react-navigation/native'
import { typography } from '../../../theme'

type ButtonProps = {
  imgSrc: ImageSourcePropType
  title: string
  subTitle: string
  counter?: number
  bg?: string | undefined
}

/* Font Size - iPhone 11
 * Title: 15
 * Description: 13
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.495 : 0.595)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.435 : 0.525)

const FullWidthButton: React.FC<ButtonProps> = ({
  imgSrc,
  title,
  subTitle,
  bg,
  counter,
}: ButtonProps): JSX.Element => {
  const navigation = useNavigation()
  return (
    <>
      <ReStyleButtonContainer
        onPress={() => navigation.navigate('SUBSCRIPTION_SCREEN')}>
        <Box
          p={'ten'}
          borderRadius={10}
          justifyContent="center"
          height={SCREEN_HEIGHT * 0.075}
          width={'100%'}
          borderColor="grey6"
          borderWidth={1}
          marginVertical={'small'}
          mr={'tiny'}>
          <Box flexDirection="row" alignItems="center">
            <Box
              alignItems="center"
              justifyContent="center"
              height={40}
              width={40}
              borderRadius={25}
              bg={bg}>
              <RNImage
                source={imgSrc}
                style={[dynamicCSS('height', 34), dynamicCSS('width', 34)]}
              />
              {counter ? (
                <Box
                  position="absolute"
                  top={-5}
                  right={-5}
                  height={18}
                  width={18}
                  borderRadius={10}
                  bg="primary"
                  alignItems="center"
                  justifyContent="center"
                  borderColor="white"
                  borderWidth={1}>
                  <RestyleText
                    fontFamily={typography['poppins-semibold']}
                    fontSize={8}
                    color="white">
                    {counter || ''}
                  </RestyleText>
                </Box>
              ) : null}
            </Box>
            <Box>
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                fontSize={TITLE_FONT_SIZE}
                marginLeft={'large'}>
                {title || ''}
              </RestyleText>
              <RestyleText
                fontFamily={typography.poppins}
                fontSize={DESC_FONT_SIZE}
                marginLeft={'large'}
                color="black3"
                marginTop={'two'}>
                {subTitle || ''}
              </RestyleText>
            </Box>
          </Box>
        </Box>
      </ReStyleButtonContainer>
    </>
  )
}

export default FullWidthButton
