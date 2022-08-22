import React, { useRef, useState } from 'react'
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
import {
  customActionSheetStyles,
  OptionLabelText,
} from '../ImageCard/ImageCard.styled'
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
  const [imageToRemove, setImageToRemove] = useState<TUserImage>()

  const imagesRender = useMemo(
    () => [...Array(PHOTOS_QUANTITY).keys()],
    [PHOTOS_QUANTITY]
  )

  useEffect(() => {
    requestMediaLibraryPermission()
  }, [])

  const handlePickedImage = (image: TUserImage) => {
    setOpenImagePickerIndex(-1)
    onLoaded([image])
  }

  const handleRemove = (photo: TUserImage) => {
    setImageToRemove(photo)

    console.log({ handleRemove: `${userImages.length} images` })

    if (userImages.length < 4) {
      setAlertImagesRequirement && setAlertImagesRequirement(true)
      showActionSheet()
    } else {
      if (onRemove) onRemove([photo])
    }
  }

  const UPDATE = 0
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = [
    <View key={1}>
      <OptionLabelText>{translate('imageCard.update')}</OptionLabelText>
    </View>,
    <View key={2}>
      <OptionLabelText>{translate('imageCard.cancel')}</OptionLabelText>
    </View>,
  ]

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  console.log({ openImagePickerIndex })

  return (
    <View>
      <UploadImageContainer>
        {imagesRender.map((i) => (
          <ImageCard
            testID={`testImageUpload${i}`}
            key={
              userImages.find((image) =>
                image.order_index === i && image.visible ? image : null
              )?.id || i
            }
            order={i}
            prompt={showPrompt && i === userImages.length - 1 ? 'Prompt' : null}
            image={userImages.find((image) =>
              image.order_index === i && image.visible ? image : null
            )}
            onImagePicked={handlePickedImage}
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
          if (index === UPDATE && imageToRemove) {
            setOpenImagePickerIndex(imageToRemove?.order_index)
          }
        }}
      />
    </View>
  )
}

export default UploadImage
