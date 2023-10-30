import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import ImagePicker from 'react-native-image-crop-picker'
import * as FileSystem from 'expo-file-system'
import bytes from 'bytes'
import ImageResizer from 'react-native-image-resizer'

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
import { useMutation } from 'react-query'
import { TUploadImageType, TUserImage } from '../../fetchers/user_images.types'
import { uploadImage } from '../../fetchers/user_images'
import { getImageUrl } from '../../utils/media'
import { Alert, PixelRatio, StyleSheet } from 'react-native'
import { captureException } from '../../utils/sentry'
import { palette } from '../../theme'
import PlusIcon from '../../assets/icons/addImage.png'
import { Box } from '../Box'

const ImageCard = forwardRef(
  (
    {
      order,
      image: initialImage,
      onImagePicked,
      onImageRemove,
      testID,
      imageOrders,
      setImageOrders,
    }: ImageCardProps,
    ref
  ) => {
    const theme = useTheme()
    const [isLoading, setLoading] = useState<boolean>()
    const [image, setImage] = useState<TUserImage | undefined>(initialImage)

    const { mutate: mutateUploadImage } = useMutation(
      (body: TUploadImageType) => uploadImage(body),
      {
        onSuccess: async (image) => {
          setLoading(false)
          onImagePicked(image)
        },
        onError: (error) => {
          setImage(undefined)

          setLoading(false)
          captureException(error as Error, '', '')
        },
      }
    )

    const handlePickImage = async () => {
      const shouldUpdate = image ? true : false
      try {
        const result = await ImagePicker.openPicker({
          cropping: true,
          includeBase64: true,
          width: 600,
          height: 600,
          compressImageQuality: 1,
          mediaType: 'photo',
          smartAlbums: [
            'UserLibrary',
            'Videos',
            'PhotoStream',
            'Panoramas',
            'Bursts',
            'Favorites',
            'Generic',
            'Imported',
            'Regular',
          ],
        })
        setImage(undefined)
        setLoading(true)
        const { mime, data, path, size } = result
        let uri, base64, type
        const sizeAsMB = bytes(size, { unit: 'mb', unitSeparator: '-' }).split(
          '-'
        )[0]
        const existingOrdersOfImage = [...imageOrders]
        let orderIndex = existingOrdersOfImage.indexOf(false) as number

        if (shouldUpdate) {
          orderIndex = order
        } else {
          existingOrdersOfImage[orderIndex] = true
          setImageOrders(existingOrdersOfImage)
        }

        if (parseFloat(sizeAsMB) > 20) {
          const response = await ImageResizer.createResizedImage(
            result?.sourceURL || path,
            600,
            600,
            'JPEG',
            60,
            0
          )
          uri = response.uri
          const base64WithoutDataTag = await FileSystem.readAsStringAsync(uri, {
            encoding: 'base64',
          })
          base64 = base64WithoutDataTag
          type = `image/${response?.uri?.substr(
            response?.uri?.lastIndexOf('.') + 1
          )}`
          if (type && base64 && uri) {
            mutateUploadImage({
              id: String(orderIndex),
              uri: uri,
              orderIndex: orderIndex,
              visible: true,
              base64: base64,
              type: type,
            })
          }
        } else {
          uri = path.includes('file://') ? path : `file://${path}`
          base64 = data
          type = mime
          if (type && base64 && uri) {
            mutateUploadImage({
              id: String(orderIndex),
              uri: uri,
              orderIndex: orderIndex,
              visible: true,
              base64: base64,
              type: type,
            })
          }
        }
      } catch (error) {
        if (error?.message?.includes('Cannot find image data')) {
          Alert.alert('Permission Denied:', 'Please select another image.')
        } else if (
          !error?.message?.includes('User cancelled image selection')
        ) {
          captureException(error as Error, '', '')
        }

        setLoading(false)
      }

      return
    }
    useImperativeHandle(ref, () => ({
      onUpdatePress() {
        handlePickImage()
      },
    }))

    return (
      <ImageCardContainer
        testID={testID}
        key={order}
        onPress={!isLoading ? handlePickImage : undefined}
        loaded={!isLoading}>
        {image ? (
          <>
            <Image
              url={getImageUrl(image, {
                widthInPixels: PixelRatio.getPixelSizeForLayoutSize(IMAGE_SIZE),
              })}
              style={customActionSheetStyles.imageStyle}
            />
            <ImageCardRemoveIcon>
              <IconButton
                icon="close-thick"
                color={theme.colors.font}
                size={14}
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
              <Box style={styles.imageCardContainer}>
                <IconButton icon={PlusIcon} size={60} color={palette.white5} />
                <Box style={styles.plusIcon}>
                  <IconButton icon="plus" size={20} color={palette.white} />
                </Box>
              </Box>
            )}
          </>
        )}
      </ImageCardContainer>
    )
  }
)

export default ImageCard

const styles = StyleSheet.create({
  dottedBorder: {
    borderColor: palette.grey4,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderStyle: 'dotted',
    borderWidth: 2,
  },
  imageCardContainer: {
    borderWidth: 1.55,
    borderStyle: 'dashed',
    borderColor: palette.grey8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderDash: [4, 4],
    width: '100%',
    height: '100%',
  },
  plusIcon: {
    backgroundColor: palette.primary,
    height: 23,
    width: 23,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 26,
    bottom: 26,
  },
})
