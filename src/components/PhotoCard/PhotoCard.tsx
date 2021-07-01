import React from 'react'
import { PhotoCardProps } from './PhotoCard.props'
import { View, Image, StyleSheet, Dimensions } from 'react-native'

const win = Dimensions.get('window')

const styles = StyleSheet.create({
  container: {
    paddingVertical: 0,
    paddingHorizontal: 20,
  },
  photoCard: {
    borderRadius: 8,
    resizeMode: 'cover',
    width: win.width - 40,
    height: win.width - 40,
  },
})

function PhotoCard({ src }: PhotoCardProps) {
  return (
    <View style={styles.container}>
      <Image
        style={styles.photoCard}
        source={{
          uri: src,
        }}
      />
    </View>
  )
}

export default PhotoCard
