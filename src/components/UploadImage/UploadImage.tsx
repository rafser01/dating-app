import React from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import { useEffect } from 'react'
import { View } from 'react-native'
import { useMemo } from 'react'
import { UploadImageType } from '../../types/upload-image'
import ImageCard from '../ImageCard/ImageCard'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'
import { requestMediaLibraryPermission } from '.'

const UploadImage = ({
  qty = PHOTOS_QUANTITY,
  required = REQUIRED_PHOTOS_QUANTITY,
  onRemove,
  onLoaded,
  showRequired = true,
  showPrompt = false,
  userImages = [],
  setAlertImagesRequirement,
  loadingCompleted,
}: UploadImageProps) => {
  const imagesRender = useMemo(() => [...Array(qty).keys()], [qty])

  useEffect(() => {
    requestMediaLibraryPermission()
  }, [])

  const handlePickImage = (image: UploadImageType) => {
    onLoaded([image])
  }

  const handleRemove = (photo: UploadImageType) => {
    if (onRemove) onRemove([photo])
  }
  return (
    <View>
      <UploadImageContainer>
        {imagesRender.map((i) => (
          <ImageCard
            testID={`testImageUpload${i}`}
            key={i}
            order={i}
            prompt={showPrompt && i === userImages.length - 1 ? 'Prompt' : null}
            image={userImages
              .map((image) => {
                return {
                  id: image.id,
                  uri: image.url || image?.s3_url || image?.cloudinary_url,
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
            setAlertImagesRequirement={setAlertImagesRequirement}
            userImages={userImages}
            loadingCompleted={loadingCompleted}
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
