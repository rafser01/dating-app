import React, { useState } from 'react'
import { Image, ImageBackground, LayoutRectangle, View } from 'react-native'
import { TReferIntro } from './ReferIntro.props'
import ReferBG from '../../../assets/refer/ReferBg.png'
import ReferBanner from '../../../assets/refer/refer_banner.svg'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import Button from '../../../components/Button'
import { TouchableOpacity } from 'react-native-gesture-handler'

const ReferBackground = Image.resolveAssetSource(ReferBG).uri
export const ReferInro: React.FC<TReferIntro> = () => {
  const [bannerLayout, setBannerLayout] = useState<LayoutRectangle | null>(null)
  return (
    <ImageBackground
      style={{ flex: 1 }}
      resizeMode="cover"
      source={{ uri: ReferBackground }}>
      <View
        onLayout={(event) => {
          if (!bannerLayout) {
            setBannerLayout(event.nativeEvent.layout)
          }
        }}
        style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <View style={{ paddingTop: '10%' }}>
          <ReferBanner width={bannerLayout?.width * 0.55 || 220} />
        </View>
      </View>
      <View style={{ alignItems: 'center', flex: 1, paddingHorizontal: 40 }}>
        <View style={{ paddingVertical: 20 }}>
          <Text weight="bold" style={{ fontSize: 20 }}>
            {translate('refer.slogan')}
          </Text>
        </View>
        <View>
          <Text weight="400" style={{ fontSize: 14, fontWeight: '400' }}>
            {translate('refer.refer_explanation')}
          </Text>
        </View>
        <View style={{ paddingVertical: 20 }}>
          <View>
            <Button
              style={{ paddingHorizontal: 40 }}
              text={translate('refer.get_rewards')}
            />
          </View>

          <TouchableOpacity>
            <Text>{translate('refer.maybe_later')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  )
}
