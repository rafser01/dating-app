import React from 'react'

import { StyleSheet, View } from 'react-native'
import Image from '../Image'
import { PhotoCardProps } from './PhotoCard.props'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE = SCREEN_WIDTH * 0.9

const PhotoCard = ({ imageUrl, imageStyle }: PhotoCardProps) => {
  return (
    <View style={styles.photoCardContainer}>
      <Image url={imageUrl} style={[styles.imageStyle, { ...imageStyle }]} />
    </View>
  )
}

export default PhotoCard

const styles = StyleSheet.create({
  imageStyle: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: 8,
  },
  photoCardContainer: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
