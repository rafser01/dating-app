import React from 'react'
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native'
import { BlurView as BlurViewCommunityBlur } from '@react-native-community/blur'
import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardImageContainer,
  LikeCardName,
  LikeCardDivider,
} from './LikeCard.styled'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../theme'

import { BlurView as ExpoBlurView } from 'expo-blur'
import { IS_IOS } from '../../constants/breakpoint'

const LikeCard = ({
  user,
  onPressed,
  disabled,
  subscription,
  showSubscriptionPopUp,
}: LikeCardProps) => {
  const navigation = useNavigation()

  return (
    <TouchableOpacity
      activeOpacity={0.99}
      style={styles.likeCardCotainer}
      onPress={() => {
        if (!subscription) {
          if (IS_IOS) {
            navigation.navigate('SUBSCRIPTION_SCREEN')
          } else {
            showSubscriptionPopUp && showSubscriptionPopUp()
          }
        } else {
          onPressed()
        }
      }}
      //  disabled={disabled}
    >
      <LikeCardName>{user?.first_name}</LikeCardName>
      <LikeCardDivider />
      <LikeCardImageContainer haveImage={!!user?.avatar_url}>
        {user?.avatar_url && (
          <>
            <Image url={user?.avatar_url} style={styles.imageStyle} />
            {disabled && (
              <View style={styles.blurViewContainer}>
                {Platform.OS == 'android' ? (
                  <View style={styles.blurViewContainer}>
                    <BlurViewCommunityBlur
                      blurType={'dark'}
                      blurAmount={25}
                      blurRadius={10}
                      downsampleFactor={25}
                      reducedTransparencyFallbackColor={'white'}
                      style={styles.blurView}
                    />
                  </View>
                ) : (
                  <ExpoBlurView
                    // blurType={'light'}
                    blurAmount={80}
                    overlayColor={'rgba(0,0,0,0.25)'}
                    blurRadius={25}
                    downsampleFactor={15}
                    //ios
                    tint={'dark'}
                    intensity={60}
                    style={styles.blurView}
                  />
                )}
              </View>
            )}
          </>
        )}
      </LikeCardImageContainer>
    </TouchableOpacity>
  )
}

export default LikeCard

const styles = StyleSheet.create({
  imageStyle: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
    borderBottomLeftRadius: 10.5,
    borderBottomRightRadius: 10.5,
  },
  likeCardCotainer: {
    width: '48%',
    marginRight: 10,
    borderWidth: 1,
    borderColor: palette.divider,
    borderStyle: 'solid',
    borderRadius: 10,
    marginVertical: 10,
  },
  blurViewContainer: {
    position: 'absolute',
    flex: 1,
    overflow: 'hidden',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    flex: 1,
    overflow: 'hidden',
  },
})
