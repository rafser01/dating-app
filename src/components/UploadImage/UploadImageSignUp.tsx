import React, { useState } from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import { View } from 'react-native'
import { PermissionHandler } from '../../utils/permission-handler'
import { useMemo } from 'react'
import { UploadImageType } from '../../types/upload-image'
import ImageCard from '../ImageCard/ImageCard'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'

const UploadImageSignUp = ({
  qty = PHOTOS_QUANTITY,
  required = REQUIRED_PHOTOS_QUANTITY,
  onRemove,
  onLoaded,
  showRequired = true,
  showPrompt = false,
  userImages = [],
  showMessage,
}: UploadImageProps) => {
  const [images, setImages] = useState<UploadImageType[]>([])
  const [imagesToRemove, setImagesToRemove] = useState<UploadImageType[]>([])
  const imagesRender = useMemo(() => [...Array(qty).keys()], [qty])

  const requestPermission = async () => {
    if (Platform.OS !== 'web') {
      const granted =
        await PermissionHandler.requestMediaLibraryPermissionsAsync()
      if (!granted) {
        alert('Sorry, we need camera roll permissions to make this work!')
      }
    }
  }

  useEffect(() => {
    requestPermission()
  }, [])

  //   useEffect(() => {
  //     if (images.length >= required) {
  //       const photos = images.filter((photo) => photo.visible)
  //       if (photos.length >= required) {
  //         onLoaded(images)
  //         showMessage && showMessage(false)
  //       } else {
  //         showMessage && showMessage(true)
  //       }
  //     } else {
  //       showMessage && showMessage(true)
  //     }
  //   }, [images])

  //   useEffect(() => {
  //     if (userImages.length > 0) {
  //       setImages(
  //         userImages.map((image) => ({
  //           id: image.id,
  //           uri: image.url,
  //           orderIndex: image.order_index,
  //           visible: image.visible,
  //           remote: true,
  //         }))
  //       )
  //     }
  //   }, [userImages])

  const handlePickImage = async (image: UploadImageType) => {
    const photos = images ? [...images] : []
    photos.push(image)
    setImages(photos)
    onLoaded(photos)
  }

  //   const handlePickImage = (image: UploadImageType) => {
  //     onLoaded([image])
  //   }

  const handleRemove = (photo: UploadImageType) => {
    if (onRemove) onRemove([photo])
  }

  //   const handleRemove = (photo: UploadImageType) => {
  //     const photosRemoved = images.filter((image) => image.id === photo.id)
  //     if (photosRemoved.length > 0) {
  //       const photos = images.map((image) => {
  //         if (image.id !== photo.id) {
  //           return image
  //         }
  //       })

  //       const photosToMaintain = photos.filter((element) => element !== undefined)
  //       if (photosToMaintain.length > 0) {
  //         if (imagesToRemove.length === 0) {
  //           onRemove && onRemove(photosRemoved as UploadImageType[])
  //           setImagesToRemove(photosRemoved)
  //         } else {
  //           const newPhotos = [...imagesToRemove]
  //           newPhotos.push(photosRemoved[0])
  //           onRemove && onRemove(newPhotos)
  //           setImagesToRemove(newPhotos)
  //         }
  //         setImages(photosToMaintain as UploadImageType[])
  //       }
  //     }
  //   }

  // console.log(images[1])

  return (
    <View>
      <UploadImageContainer>
        {imagesRender.map((order, i) => (
          <ImageCard
            key={order}
            order={order}
            prompt={showPrompt && i === images.length - 1 ? 'Prompt' : null}
            image={images.find((image) =>
              image.orderIndex === order && image.visible ? image : null
            )}
            onImagePick={handlePickImage}
            onImageRemove={handleRemove}
          />
        ))}
      </UploadImageContainer>
      {showRequired && (
        <UploadImageRequiredMessage>
          {required} required
        </UploadImageRequiredMessage>
      )}
    </View>
  )
}

export default UploadImageSignUp
