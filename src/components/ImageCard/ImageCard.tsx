import React, { useEffect, useState } from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import * as ImagePicker from 'expo-image-picker'

import { ImageCardProps } from './ImageCard.props'
import {
  ImageCardContainer,
  ImageCardRemoveIcon,
  ImageLoader,
  customActionSheetStyles,
  IMAGE_SIZE,
} from './ImageCard.styled'
import Loader from '../Loader'

import Image from '../Image'
import { requestMediaLibraryPermission } from '../UploadImage'
import { useMutation } from 'react-query'
import { TUploadImageType, TUserImage } from '../../fetchers/user_images.types'
import { uploadImage } from '../../fetchers/user_images'
import { getImageUrl } from '../../utils/media'
import { PixelRatio } from 'react-native'

const ImageCard = ({
  order,
  image: initialImage,
  onImagePicked,
  onImageRemove,
  shouldOpenImagePicker: initialShouldOpenImagePicker = false,
  testID,
}: ImageCardProps) => {
  const theme = useTheme()
  const [isLoading, setLoading] = useState<boolean>()
  const [shouldOpenImagePicker, setShouldOpenImagePicker] = useState<boolean>(
    initialShouldOpenImagePicker
  )
  const [image, setImage] = useState<TUserImage | undefined>(initialImage)

  useEffect(() => {
    setShouldOpenImagePicker(initialShouldOpenImagePicker)
  }, [initialShouldOpenImagePicker])

  const { mutate: mutateUploadImage } = useMutation(
    (body: TUploadImageType) => uploadImage(body),
    {
      onSuccess: async (image) => {
        setImage(image)
        setLoading(false)
        onImagePicked(image)
      },
      onError: () => {
        setImage(undefined)
        setLoading(false)
      },
    }
  )

  const handlePickImage = async () => {
    const areMediaLibraryPermissionsGranted =
      await requestMediaLibraryPermission()

    setShouldOpenImagePicker(false)

    if (areMediaLibraryPermissionsGranted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.2,
      })

      if (!result.cancelled) {
        setLoading(true)
        await mutateUploadImage({
          id: String(order),
          uri: result.uri,
          orderIndex: order,
          visible: true,
          remote: true,
        })
      }
    } else {
      console.warn('Image permissions not granted')
    }
  }

  useEffect(() => {
    if (shouldOpenImagePicker) {
      handlePickImage()
    }
  }, [shouldOpenImagePicker])

  return (
    <ImageCardContainer
      testID={testID}
      key={order}
      onPress={!isLoading ? handlePickImage : undefined}
      loaded={!isLoading}>
      {image ? (
        <>
          <Image
            url={getImageUrl(
              image,
              PixelRatio.getPixelSizeForLayoutSize(IMAGE_SIZE)
            )}
            style={customActionSheetStyles.imageStyle}
          />
          <ImageCardRemoveIcon>
            <IconButton
              icon="close-thick"
              color={theme.colors.font}
              size={16}
              onPress={() => {
                onImageRemove(image)
              }}
            />
          </ImageCardRemoveIcon>
        </>
      ) : (
        <>
          {isLoading ? (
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
