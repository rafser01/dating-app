import React, { useState } from 'react'
import { UploadImagePhoto, UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageCard,
  UploadImageIcon,
  UploadImageAvatar,
  UploadImageRemoveAvatarContainer,
  UploadImageRemoveIcon,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import * as ImagePicker from 'expo-image-picker'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import { find } from 'lodash'
import { View } from 'react-native'
const UploadImage = ({ qty, onLoaded }: UploadImageProps) => {
  const [image, setImage] = useState<UploadImagePhoto[] | null>(null)

  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status } =
          await ImagePicker.requestMediaLibraryPermissionsAsync()
        if (status !== 'granted') {
          alert('Sorry, we need camera roll permissions to make this work!')
        }
      }
    })()
  }, [])

  useEffect(() => {
    if (image) {
      onLoaded(image)
    }
  }, [image])

  const pickImage = async (elementId: number) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })

    if (!result.cancelled) {
      const photos = image ? [...image] : []
      photos.push({
        id: elementId,
        uri: result.uri,
      })
      setImage(photos)
    }
  }

  const existImage = (elementId: number): boolean => {
    if (image && image.length > 0) {
      return find(image, { id: elementId }) ? true : false
    } else {
      return false
    }
  }

  const handleRemove = (elementId: number) => {
    if (image) {
      const newPhotos: UploadImagePhoto[] = []
      const photos = [...image]
      photos.forEach((img: UploadImagePhoto) => {
        if (img.id !== elementId) {
          newPhotos.push(img)
        }
      })
      setImage(newPhotos)
    }
  }

  return (
    <View>
      <UploadImageContainer>
        {[...Array(qty).keys()].map(id => {
          return (
            <UploadImageCard
              onPress={() => pickImage(id)}
              loaded={existImage(id)}
              key={id}
              disabled={existImage(id)}>
              {existImage(id) ? (
                <>
                  <UploadImageAvatar
                    source={{ uri: find(image, { id })?.uri }}
                    style={{ resizeMode: 'cover' }}
                  />
                  <UploadImageRemoveAvatarContainer
                    style={{
                      shadowColor: '#000',
                      shadowOffset: {
                        width: 0,
                        height: 2,
                      },
                      shadowOpacity: 0.25,
                      shadowRadius: 3.84,

                      elevation: 5,
                    }}
                    onPress={() => handleRemove(id)}>
                    <UploadImageRemoveIcon
                      source={require('../../assets/icons/remove.png')}
                    />
                  </UploadImageRemoveAvatarContainer>
                </>
              ) : (
                <UploadImageIcon
                  source={require('../../assets/icons/plus.png')}
                />
              )}
            </UploadImageCard>
          )
        })}
      </UploadImageContainer>
      <UploadImageRequiredMessage>{qty} Required</UploadImageRequiredMessage>
    </View>
  )
}

export default UploadImage
