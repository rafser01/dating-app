import React, { useState } from 'react'
import { Image, ImageBackground, LayoutRectangle, View } from 'react-native'
import { TReferIntro } from './ReferIntro.props'
import ReferBG from '../../../assets/refer/ReferBg.png'
import ReferBanner from '../../../assets/refer/refer_banner.png'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import Button from '../../../components/Button'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { styles } from '../Refer.styles'
import { useNavigation } from '@react-navigation/native'
import { ampli } from '../../../ampli'
import { PRIMARY_NAVIGATOR } from '../../../navigation/constants/navigation.constant'

const ReferBackground = Image.resolveAssetSource(ReferBG).uri
export const ReferInro: React.FC<TReferIntro> = () => {
  const navigation = useNavigation()
  const [bannerLayout, setBannerLayout] = useState<LayoutRectangle | null>(null)
  const {
    introContainer,
    bannerContainer,
    bannerInnerGroup,
    actionContainer,
    sloganGroup,
  } = styles

  const navigateToPrimaryNav = () => {
    navigation.navigate(PRIMARY_NAVIGATOR)
  }

  const navigateToRewardInstructionsPage = () => {
    navigation.navigate('Invite')
  }
  return (
    <ImageBackground
      style={introContainer}
      resizeMode="cover"
      source={{ uri: ReferBackground }}>
      <View
        onLayout={(event) => {
          if (!bannerLayout) {
            setBannerLayout(event.nativeEvent.layout)
          }
        }}
        style={bannerContainer}>
        <View style={bannerInnerGroup}>
          <Image source={ReferBanner} style={styles.intro_banner} />
        </View>
      </View>
      <View style={actionContainer}>
        <View style={sloganGroup}>
          <Text weight="bold" style={styles.sloganTextStyle}>
            {translate('refer.slogan')}
          </Text>
        </View>
        <View style={styles.referExplanationGroup}>
          <Text align="center" weight="400" style={styles.referExplanationText}>
            {translate('refer.refer_explanation')}
          </Text>
        </View>
        <View style={styles.referButtonGroup}>
          <View>
            <Button
              onPress={() => {
                ampli.clickGetRewards()
                navigateToRewardInstructionsPage()
              }}
              style={styles.referButton}
              text={translate('refer.get_rewards')}
            />
          </View>

          <TouchableOpacity
            onPress={navigateToPrimaryNav}
            style={styles.mayBeLetterLink}>
            <Text>{translate('refer.maybe_later')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  )
}
