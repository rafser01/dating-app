import React from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import { useEffect } from 'react'
import { View } from 'react-native'
import ImageCard from '../ImageCard/ImageCard'
import { REQUIRED_PHOTOS_QUANTITY } from '../../constants/photo'
import { requestMediaLibraryPermission } from '.'
import { TUserImage } from '../../fetchers/user_images.types'

const UploadImage = ({
  required = REQUIRED_PHOTOS_QUANTITY,
  onRemove,
  onLoaded,
  showRequired = true,
  showPrompt = false,
  userImages = [],
  setAlertImagesRequirement,
  loadingCompleted,
}: UploadImageProps) => {
  useEffect(() => {
    requestMediaLibraryPermission()
  }, [])

  const handlePickImage = (image: TUserImage) => {
    onLoaded([image])
  }

  const handleRemove = (photo: TUserImage) => {
    // TODO
    // if (image) {
    //   if (userImages.length < 4) {
    //     setAlertImagesRequirement && setAlertImagesRequirement(true)
    //     showActionSheet()
    //   } else {
    //     onImageRemove && image && onImageRemove(image)
    //   }
    // }
    if (onRemove) onRemove([photo])
  }

  console.log({ userImagesInUploadImage: userImages })

  const images = userImages.filter((image) => image.visible)

  return (
    <View>
      <UploadImageContainer>
        {images.map((image, i) => (
          <ImageCard
            testID={`testImageUpload${i}`}
            key={i}
            order={i}
            prompt={showPrompt && i === userImages.length - 1 ? 'Prompt' : null}
            image={images.find((image) =>
              image.order_index === i && image.visible ? image : null
            )}
            onImagePick={handlePickImage}
            onImageRemove={handleRemove}
            setAlertImagesRequirement={setAlertImagesRequirement}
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
