import React, { useEffect, useRef, useState } from 'react'
import { UploadImageProps } from './UploadImage.props'
import { UploadImageContainer } from './UploadImage.styled'
import { Image, Platform, StyleSheet, View } from 'react-native'
import { useMemo } from 'react'
import ImageCard from '../ImageCard/ImageCard'
import { PHOTOS_QUANTITY } from '../../constants/photo'

import { Text } from '../../components'
import { TUserImage } from '../../fetchers/user_images.types'
import { ActionSheetCustom } from '@alessiocancian/react-native-actionsheet'
import {
  customActionSheetStyles,
  OptionLabelText,
} from '../ImageCard/ImageCard.styled'
import { translate } from '../../i18n'
import { palette, typography } from '../../theme'
import { RestyleText } from '../ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../Box'

const UploadImage = ({
  onRemove,
  onLoaded,
  showRequired = true,
  showPrompt = false,
  userImages = [],
  setAlertImagesRequirement,
  loadingCompleted,
  isPostEdit,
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
  const imageCardRef0 = useRef()
  const imageCardRef1 = useRef()
  const imageCardRef2 = useRef()
  const imageCardRef3 = useRef()
  const imageCardRef4 = useRef()
  const imageCardRef5 = useRef()
  const imagesRender = useMemo(
    () => [...Array(PHOTOS_QUANTITY).keys()],
    [PHOTOS_QUANTITY]
  )
  const handlePickedImage = (image: TUserImage) => {
    setOpenImagePickerIndex(-1)
    onLoaded([image])
  }

  const handleRemove = (photo: TUserImage) => {
    setImageToRemove(photo)

    if (userImages.length < 4) {
      showActionSheet()
      setAlertImagesRequirement && setAlertImagesRequirement(true)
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
  const setImageRef = (ref, index) => {
    switch (index) {
      case 0:
        imageCardRef0.current = ref
        break
      case 1:
        imageCardRef1.current = ref
        break
      case 2:
        imageCardRef2.current = ref
        break
      case 3:
        imageCardRef3.current = ref
        break
      case 4:
        imageCardRef4.current = ref
        break
      case 5:
        imageCardRef5.current = ref
        break
    }
  }

  const getImageRef = (index: number) => {
    switch (index) {
      case 0:
        return imageCardRef0
        break
      case 1:
        return imageCardRef1
        break
      case 2:
        return imageCardRef2
        break
      case 3:
        return imageCardRef3
        break
      case 4:
        return imageCardRef4
        break
      case 5:
        return imageCardRef5
    }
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
            setImageOrders={setImageOrders}
            imageOrders={imageOrders}
            ref={(ref) => {
              setImageRef(ref, i)
            }}
          />
        ))}
      </UploadImageContainer>
      {showRequired && (
        <RestyleText
          style={dynamicCSS('marginTop', 12)}
          fontFamily={typography['poppins-medium']}
          fontSize={14}
          color="grey8">
          {translate('settings.3PhotosRequired')}
        </RestyleText>
      )}
      {!isPostEdit && (
        <Box
          style={dynamicCSS('marginTop', 52)}
          borderWidth={0.66}
          borderRadius={10}
          alignItems="center"
          justifyContent="center"
          height={'20%'}
          borderColor={'white2'}>
          <Image
            source={require('../../assets/icons/Lamp.png')}
            resizeMode={'contain'}
            style={styles.imgStyle}
          />

          <Box alignItems="center">
            <RestyleText
              style={dynamicCSS('marginTop', 5)}
              fontSize={14}
              color={'primary'}
              fontFamily={typography['poppins-medium']}>
              {translate('settings.showOffYourPersonality')}
            </RestyleText>
            <RestyleText
              paddingVertical={'two'}
              fontFamily={typography['poppins-medium']}>
              {translate('settings.aVarietyOfPosesAndSettings')}
            </RestyleText>
          </Box>
        </Box>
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
          // If update ...
          if (index === UPDATE && imageToRemove) {
            // setOpenImagePickerIndex(imageToRemove?.order_index)

            if (Platform.OS == 'ios') {
              setTimeout(() => {
                getImageRef(index)?.current?.onUpdatePress()
              }, 300)
            } else {
              getImageRef(index)?.current?.onUpdatePress()
            }
            setAlertImagesRequirement && setAlertImagesRequirement(false)
          } else if (index == 1) {
            setAlertImagesRequirement && setAlertImagesRequirement(false)
          }
        }}
      />
    </View>
  )
}

export default UploadImage

const styles = StyleSheet.create({
  imgStyle: {
    height: 28,
    width: 28,
    paddingHorizontal: 25,
    top: -14,
    backgroundColor: palette.white,
    position: 'absolute',
  },
})
