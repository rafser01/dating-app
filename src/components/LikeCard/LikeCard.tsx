import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardImageContainer,
  LikeCardName,
  PhotoBlurContainer,
  LikeCardDivider,
} from './LikeCard.styled'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../theme'

const LikeCard = ({
  user,
  onPressed,
  disabled,
  subscription,
}: LikeCardProps) => {
  const navigation = useNavigation()

  return (
    <TouchableOpacity
      activeOpacity={0.99}
      style={styles.likeCardCotainer}
      onPress={() => {
        if (!subscription) {
          navigation.navigate('SUBSCRIPTION_SCREEN')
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
            {disabled && <PhotoBlurContainer style={styles.blurStyle} />}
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
  blurStyle: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: palette.dark,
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
})
