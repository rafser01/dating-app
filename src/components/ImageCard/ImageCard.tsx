import React, { useEffect, useRef, useState } from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import * as ImagePicker from 'expo-image-picker'

import Text from '../Text'
import { ImageCardProps } from './ImageCard.props'
import {
  ImageCardContainer,
  ImageCardRemoveIcon,
  ImageLoader,
  OptionLabelText,
  customActionSheetStyles,
} from './ImageCard.styled'
import Loader from '../Loader'

import Image from '../Image'
import { ActionSheetCustom } from 'react-native-actionsheet'
import { View } from 'react-native'
import { requestMediaLibraryPermission } from '../UploadImage'
import { translate } from '../../i18n'
import { useMutation } from 'react-query'
import { TUploadImageType, TUserImage } from '../../fetchers/user_images.types'
import { uploadImage } from '../../fetchers/user_images'

const ImageCard = ({
  order,
  image: initialImage,
  onImagePick,
  onImageRemove,
  setAlertImagesRequirement,
  testID,
}: ImageCardProps) => {
  const theme = useTheme()
  const [isLoading, setLoading] = useState<boolean>()
  const [shouldOpenImagePicker, setShouldOpenImagePicker] = useState<boolean>()
  const [image, setImage] = useState<TUserImage | undefined>(initialImage)

  const { mutate: mutateUploadImage } = useMutation(
    (body: TUploadImageType) => uploadImage(body),
    {
      onSuccess: async (image) => {
        console.log({ image })
        setImage(image)
        setLoading(false)
        onImagePick(image)
      },
      onError: () => {
        setImage(undefined)
        setLoading(false)
      },
    }
  )

  const handlePickImage = async () => {
    console.log('handlePickImage -> ' + order)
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
        console.log({ result })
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

  // TODO
  // const showActionSheet = () => {
  //   actionSheet?.current.show()
  // }

  console.log({ order, isLoading, image })

  return (
    <ImageCardContainer
      testID={testID}
      key={order}
      onPress={!isLoading ? handlePickImage : undefined}
      loaded={!isLoading}>
      {image ? (
        <>
          <Image
            url={image.url || image.cloudinary_url || image.s3_url}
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
          {/**
           * action sheet custom styles to avoid default styles
           */}
          <ActionSheetCustom
            ref={actionSheet}
            title={
              <View>
                <Text>
                  {translate('imageCard.wouldYouLikeToUpdatePicture')}
                </Text>
              </View>
            }
            styles={customActionSheetStyles}
            options={optionArray}
            cancelButtonIndex={1}
            tintColor="#000"
            onPress={(index) => {
              setAlertImagesRequirement && setAlertImagesRequirement(false)
              // If update ...
              if (index === 0) {
                setShouldOpenImagePicker(true)
              }
            }}
          />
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
