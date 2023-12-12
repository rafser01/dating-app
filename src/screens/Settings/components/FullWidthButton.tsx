import { Image as RNImage, ImageSourcePropType } from 'react-native'
import React, { useState } from 'react'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { Box } from '../../../components/Box'
import { SCREEN_HEIGHT } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { dynamicCSS } from '../../../utils/styleUtils'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'
import { styles } from '../Settings.styled'
import { Subscription } from '../SubscriptionModal'

type ButtonProps = {
  imgSrc: ImageSourcePropType
  title: string
  subTitle: string
  counter?: number
  bg?: string | undefined
}

const FullWidthButton: React.FC<ButtonProps> = ({
  imgSrc,
  title,
  subTitle,
  bg,
  counter,
}: ButtonProps): JSX.Element => {
  const [isSubscriptionVisible, setIsSubscriptionVisible] = useState(false)
  return (
    <>
      <ReStyleButtonContainer
        onPress={() => setIsSubscriptionVisible(!isSubscriptionVisible)}>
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
                style={[dynamicCSS('height', 28), dynamicCSS('width', 28)]}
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
                    fontFamily="poppins-semibold"
                    fontSize={8}
                    color="white">
                    {counter}
                  </RestyleText>
                </Box>
              ) : null}
            </Box>
            <Box>
              <RestyleText
                style={styles.fontWeightForAndroid}
                fontFamily="poppins-semibold"
                fontSize={IS_BIG_SCREEN ? 16 : 15}
                marginLeft={'large'}>
                {title}
              </RestyleText>
              <RestyleText
                fontFamily="poppins"
                fontSize={IS_BIG_SCREEN ? 14 : 13}
                marginLeft={'large'}
                color="black3"
                marginTop={'two'}>
                {subTitle}
              </RestyleText>
            </Box>
          </Box>
        </Box>
      </ReStyleButtonContainer>
      {isSubscriptionVisible && (
        <Subscription
          close={() => setIsSubscriptionVisible(false)}
          isSubscriptionVisible={isSubscriptionVisible}
        />
      )}
    </>
  )
}

export default FullWidthButton
