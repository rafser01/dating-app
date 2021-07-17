import React, { useState } from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageCard,
  UploadImageAvatar,
  UploadImageRemoveAvatarContainer,
  UploadImageRemoveIcon,
  UploadImagePromptContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import * as ImagePicker from 'expo-image-picker'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import { find } from 'lodash'
import { View } from 'react-native'
import { PermissionHandler } from '../../utils/permission-handler'
import { useMemo } from 'react'
import RemoveIcon from '../../assets/icons/remove.png'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import { UploadImageType } from '../../types/upload-image'
import Text from '../Text'

const UploadImage = ({
  qty,
  onLoaded,
  showRequired = true,
  showPrompt = false,
}: UploadImageProps) => {
  const theme = useTheme()
  const [image, setImage] = useState<UploadImageType[] | null>(null)
  const imagesRender = useMemo(() => [...Array(qty).keys()], [qty])

  const requestPermission = async () => {
    if (Platform.OS !== 'web') {
      const granted = PermissionHandler.requestMediaLibraryPermissionsAsync()
      if (!granted) {
        alert('Sorry, we need camera roll permissions to make this work!')
      }
    }
  }

  useEffect(() => {
    requestPermission()
  }, [])

  useEffect(() => {
    if (image) {
      onLoaded(image)
    }
  }, [image])

  const pickImage = async (elementId: number) => {
    await requestPermission()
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
      const newPhotos: UploadImageType[] = []
      const photos = [...image]
      photos.forEach((img: UploadImageType) => {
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
        {imagesRender.map((id, index) => {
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
                    <UploadImageRemoveIcon source={RemoveIcon} />
                  </UploadImageRemoveAvatarContainer>
                  {showPrompt && index === imagesRender.length - 1 && (
                    <UploadImagePromptContainer>
                      <IconButton
                        icon="check"
                        color="#ffffff"
                        size={12}
                        style={{ justifyContent: 'center' }}
                      />
                      <Text
                        size={12}
                        color="#ffffff"
                        weight="bold"
                        style={{ paddingRight: 15 }}>
                        Prompt
                      </Text>
                    </UploadImagePromptContainer>
                  )}
                </>
              ) : (
                <IconButton
                  icon="plus"
                  size={48}
                  color={theme.colors.primary}
                />
              )}
            </UploadImageCard>
          )
        })}
      </UploadImageContainer>
      {showRequired && (
        <UploadImageRequiredMessage>{qty} required</UploadImageRequiredMessage>
      )}
    </View>
  )
}

export default UploadImage
