import React, { useEffect, useRef, useState } from 'react'
import { UploadImageProps } from './UploadImage.props'
import {
  UploadImageContainer,
  UploadImageRequiredMessage,
} from './UploadImage.styled'
import { View } from 'react-native'
import { useMemo } from 'react'
import ImageCard from '../ImageCard/ImageCard'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
} from '../../constants/photo'

import { Text } from '../../components'
import { TUserImage } from '../../fetchers/user_images.types'
import { ActionSheetCustom } from '@alessiocancian/react-native-actionsheet'
import {
  customActionSheetStyles,
  OptionLabelText,
} from '../ImageCard/ImageCard.styled'
import { translate } from '../../i18n'
import { palette } from '../../theme'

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
  const [imageOrders, setImageOrders] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ])
  // const [loaderIndex, setLoaderIndex] = useState<number>(-1)
  const imagesRender = useMemo(
    () => [...Array(PHOTOS_QUANTITY).keys()],
    [PHOTOS_QUANTITY]
  )

  const handlePickedImage = (image: TUserImage) => {
    // setOpenImagePickerIndex(-1)
    onLoaded([image])
  }

  const handleRemove = (photo: TUserImage) => {
    setImageToRemove(photo)

    if (userImages.length < 4) {
      setAlertImagesRequirement && setAlertImagesRequirement(true)
      showActionSheet()
    } else {
      if (onRemove) onRemove([photo])
    }
  }
  useEffect(() => {
    if (userImages && userImages.length) {
      const imagesOrder = userImages.map((image) => {
        return image.order_index
      })
      const orders = [0, 1, 2, 3, 4, 5].map((item, index) => {
        if (imagesOrder.includes(index)) {
          return true
        } else {
          return false
        }
      })
      setImageOrders(orders)
    }
  }, [userImages])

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
            // isLoading={loaderIndex == i}
            setImageOrders={setImageOrders}
            imageOrders={imageOrders}
            // setLoaderIndex={setLoaderIndex}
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
        tintColor={palette.black}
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
