import React, { useEffect, useState } from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import * as ImagePicker from 'expo-image-picker'

import Text from '../Text'
import { ImageCardProps } from './ImageCard.props'
import {
  ImageCardContainer,
  ImageCardRemoveIcon,
  ImageCardPrompt,
  ImageLoader,
} from './ImageCard.styled'
import Loader from '../Loader'

import { PermissionHandler } from '../../utils/permission-handler'
import Image from '../Image'
import { storage } from '../../utils/storage'
import { TUploadImageType } from '../../fetchers/user_images.types'

const ImageCard = ({
  order,
  image,
  onImagePick,
  onImageRemove,
  prompt,
  addNewImage,
  setCanAddNewImage,
}: ImageCardProps) => {
  const theme = useTheme()
  const exists = !!image
  const [loadingPickImage, setLoadingPickImage] = useState<boolean>(false)

  const handlePickImage = async () => {
    const granted =
      await PermissionHandler.requestMediaLibraryPermissionsAsync()
    if (granted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [0.5, 0.5],
        quality: 0.5,
      })
      if (!result.cancelled && onImagePick) {
        setLoadingPickImage(true)
        if (!addNewImage) {
          onImagePick({
            id: String(order),
            uri: result.uri,
            orderIndex: order,
            visible: true,
          })
        } else {
          const imageToUpdate: TUploadImageType | null =
            await storage.getObject('removed-image')
          if (imageToUpdate) {
            onImagePick({
              id: String(order),
              uri: result.uri,
              orderIndex: imageToUpdate.orderIndex,
              visible: true,
            })
          }
          await storage.remove('removed-image')
        }
        setCanAddNewImage(false)
      }
    }
  }

  useEffect(() => {
    if (addNewImage) {
      setLoadingPickImage(true)
      handlePickImage()
    }
  }, [addNewImage])

  useEffect(() => {
    if (exists) {
      setLoadingPickImage(false)
    }
  }, [exists])

  return (
    <ImageCardContainer
      key={order}
      onPress={!loadingPickImage ? handlePickImage : undefined}
      loaded={exists}
      disabled={exists}>
      {image ? (
        <>
          <Image
            url={image.uri}
            style={{
              resizeMode: 'cover',
              borderRadius: 10,
              width: '100%',
              height: '100%',
            }}
          />
          <ImageCardRemoveIcon
            style={{
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.125,
              shadowRadius: 2.5,
              elevation: 2,
            }}>
            <IconButton
              icon="close-thick"
              color={theme.colors.font}
              size={16}
              onPress={() => onImageRemove && onImageRemove(image)}
            />
          </ImageCardRemoveIcon>
          {prompt && (
            <ImageCardPrompt>
              <IconButton
                icon="check"
                color="#ffffff"
                size={16}
                style={{ margin: 0 }}
              />
              <Text size={13} color="white">
                Prompt
              </Text>
            </ImageCardPrompt>
          )}
        </>
      ) : (
        <>
          {loadingPickImage ? (
            <ImageLoader>
              <Loader />
            </ImageLoader>
          ) : (
            <IconButton icon="plus" size={48} color={theme.colors.primary} />
          )}
        </>
      )}
    </ImageCardContainer>
  )
}

export default ImageCard
