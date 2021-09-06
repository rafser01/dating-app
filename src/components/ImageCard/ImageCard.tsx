import React from 'react'
import { IconButton } from 'react-native-paper'
import { useTheme } from 'styled-components'
import RemoveIcon from '../RemoveIcon'
import Text from '../Text'
import { ImageCardProps } from './ImageCard.props'
import {
  ImageCardContainer,
  ImageCardAvatar,
  ImageCardRemoveIcon,
  ImageCardPrompt,
  ImageCardLoader,
} from './ImageCard.styled'
import * as ImagePicker from 'expo-image-picker'
import { PermissionHandler } from '../../utils/permission-handler'
import { useState } from 'react'
import Loader from '../Loader'

const ImageCard = ({
  order,
  image,
  onImagePick,
  onImageRemove,
  prompt,
}: ImageCardProps) => {
  const [loading, setLoading] = useState(false)
  const theme = useTheme()
  const exists = !!image
  const handlePickImage = async () => {
    const granted =
      await PermissionHandler.requestMediaLibraryPermissionsAsync()
    if (granted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      })
      if (!result.cancelled && onImagePick) {
        onImagePick({
          id: String(order),
          uri: result.uri,
          orderIndex: order,
          visible: true,
        })
      }
    }
  }

  return (
    <ImageCardContainer
      key={order}
      onPress={handlePickImage}
      loaded={exists}
      disabled={exists}>
      {image ? (
        <>
          <ImageCardAvatar
            source={{ uri: image.uri }}
            style={{ resizeMode: 'cover' }}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
          />
          {loading && (
            <ImageCardLoader>
              <Loader />
            </ImageCardLoader>
          )}
          <ImageCardRemoveIcon
            style={{
              shadowColor: '#000',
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
              onPress={() => onImageRemove && onImageRemove(order)}
            />
          </ImageCardRemoveIcon>
          {prompt && !loading && (
            <ImageCardPrompt>
              <IconButton
                icon="check"
                color="#ffffff"
                size={16}
                style={{ margin: 0 }}
              />
              <Text size={13} color="white">
                Prompt
              </Text>
            </ImageCardPrompt>
          )}
        </>
      ) : (
        <IconButton icon="plus" size={48} color={theme.colors.primary} />
      )}
    </ImageCardContainer>
  )
}

export default ImageCard
