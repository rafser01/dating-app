import React from 'react'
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

const UploadImage = ({
  qty = PHOTOS_QUANTITY,
  required = REQUIRED_PHOTOS_QUANTITY,
  onRemove,
  onLoaded,
  showRequired = true,
  showPrompt = false,
  userImages = [],
  canAddNewImage,
  setCanAddNewImage,
}: UploadImageProps) => {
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

  const handlePickImage = (image: UploadImageType) => {
    onLoaded([image])
  }

  const handleRemove = (photo: UploadImageType) => {
    if (onRemove) onRemove([photo])
  }

  useEffect(() => {
    if (canAddNewImage) {
      handlePickImage
    }
  }, [canAddNewImage])

  return (
    <View>
      <UploadImageContainer>
        {imagesRender.map((i) => (
          <ImageCard
            key={i}
            order={i}
            prompt={showPrompt && i === userImages.length - 1 ? 'Prompt' : null}
            image={userImages
              .map((image) => {
                return {
                  id: image.id,
                  uri: image.url,
                  orderIndex: image.order_index,
                  visible: image.visible,
                  remote: true,
                }
              })
              .find((image) =>
                image.orderIndex === i && image.visible ? image : null
              )}
            onImagePick={handlePickImage}
            onImageRemove={handleRemove}
            addNewImage={canAddNewImage}
            setCanAddNewImage={setCanAddNewImage}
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

export default UploadImage
