import React, { useEffect, useRef, useState } from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import * as ImagePicker from 'expo-image-picker'

import Text from '../Text'
import { ImageCardProps } from './ImageCard.props'
import {
  ImageCardContainer,
  ImageCardRemoveIcon,
  ImageCardPrompt,
  ImageLoader,
  OptionLabelText,
  customActionSheetStyles,
} from './ImageCard.styled'
import Loader from '../Loader'

import Image from '../Image'
import { ActionSheetCustom } from 'react-native-actionsheet'
import { View } from 'react-native'
import { requestMediaLibraryPermission } from '../UploadImage'

const ImageCard = ({
  order,
  image,
  onImagePick,
  onImageRemove,
  prompt,
  setAlertImagesRequirement,
  userImages = [],
  loadingCompleted,
  testID,
}: ImageCardProps) => {
  const theme = useTheme()
  const exists = !!image
  const [loadingPickImage, setLoadingPickImage] = useState<boolean>(false)
  const [shouldOpenImagePicker, setShouldOpenImagePicker] =
    useState<boolean>(false)

  const handlePickImage = async () => {
    const areMediaLibraryPermissionsGranted =
      await requestMediaLibraryPermission()

    setShouldOpenImagePicker(false)

    if (areMediaLibraryPermissionsGranted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.2,
      })

      if (!result.cancelled && onImagePick) {
        setLoadingPickImage(true)
        await onImagePick({
          id: String(order),
          uri: result.uri,
          orderIndex: order,
          visible: true,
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

  useEffect(() => {
    if (loadingCompleted || exists) {
      setLoadingPickImage(false)
    }
  }, [loadingCompleted, exists])

  const handleRemoveImage = async () => {
    if (image) {
      if (userImages.length < 4) {
        setAlertImagesRequirement && setAlertImagesRequirement(true)
        showActionSheet()
      } else {
        onImageRemove && image && onImageRemove(image)
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = [
    <View key={1}>
      <OptionLabelText>Update</OptionLabelText>
    </View>,
    <View key={2}>
      <OptionLabelText>Cancel</OptionLabelText>
    </View>,
  ]

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  return (
    <ImageCardContainer
      testID={testID}
      key={order}
      onPress={!loadingPickImage ? handlePickImage : undefined}
      loaded={exists}
      disabled={exists}>
      {image ? (
        <>
          <Image
            url={image.uri}
            style={{
              resizeMode: 'cover',
              borderRadius: 10,
              width: '100%',
              height: '100%',
            }}
          />
          <ImageCardRemoveIcon
            style={{
              shadowColor: theme.colors.black,
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.125,
              shadowRadius: 2.5,
              elevation: 2,
            }}>
            <IconButton
              icon="close-thick"
              color={theme.colors.font}
              size={16}
              onPress={handleRemoveImage}
            />
          </ImageCardRemoveIcon>
          {prompt && (
            <ImageCardPrompt>
              <IconButton
                icon="check"
                color="#ffffff"
                size={16}
                style={{ margin: 0 }}
              />
              <Text size={13} color={theme.colors.white}>
                Prompt
              </Text>
            </ImageCardPrompt>
          )}
          {/**
           * action sheet custom styles to avoid default styles
           */}
          <ActionSheetCustom
            ref={actionSheet}
            title={
              <View>
                <Text>Would you like to update your picture?</Text>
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
          {loadingPickImage ? (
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
