import React, { useState } from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import { useEffect } from 'react'
import { View } from 'react-native'
import { useMemo } from 'react'
import ImageCard from '../ImageCard/ImageCard'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'

import { Text } from '../../components'
import { requestMediaLibraryPermission } from '.'
import { TUserImage } from '../../fetchers/user_images.types'
import { ActionSheetCustom } from 'react-native-actionsheet'
import { customActionSheetStyles } from '../ImageCard/ImageCard.styled'
import { translate } from '../../i18n'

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
  const [openImagePickerIndex, setOpenImagePickerIndex] = useState(-1)
  // const [imageToRemove, setImageToRemove] = useState<TUserImage>()

  const imagesRender = useMemo(
    () => [...Array(PHOTOS_QUANTITY).keys()],
    [PHOTOS_QUANTITY]
  )

  useEffect(() => {
    requestMediaLibraryPermission()
  }, [])

  const handlePickImage = (image: TUserImage) => {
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
            image={userImages.find((image) =>
              image.order_index === i && image.visible ? image : null
            )}
            onImagePick={handlePickImage}
            onImageRemove={handleRemove}
            loadingCompleted={loadingCompleted}
            shouldOpenImagePicker={openImagePickerIndex === i}
          />
        ))}
      </UploadImageContainer>
      {showRequired && (
        <UploadImageRequiredMessage>
          {required} required
        </UploadImageRequiredMessage>
      )}
      <ActionSheetCustom
        ref={actionSheet}
        title={
          <View>
            <Text>{translate('imageCard.wouldYouLikeToUpdatePicture')}</Text>
          </View>
        }
        styles={customActionSheetStyles}
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={(index) => {
          setAlertImagesRequirement && setAlertImagesRequirement(false)
          // If update ...
          if (index === 0 && imageToRemove) {
            setOpenImagePickerIndex(imageToRemove?.order_index)
          }
        }}
      />
    </View>
  )
}

export default UploadImage
