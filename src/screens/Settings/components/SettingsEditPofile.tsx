import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native'
import Text from '../../../components/Text'
import { theme } from '../../../theme'
import UploadImage from '../../../components/UploadImage'
import ProfileAnswers from '../../../components/ProfileAnswers'
import { UploadImageType } from '../../../types/upload-image'
import { Divider } from 'react-native-paper'
import { useAuthContext } from '../../../contexts/auth'
import { ScrollView } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import {
  useUserImageContext,
  useUserImages,
} from '../../../contexts/user-image'
import Loader from '../../../components/Loader'
import {
  useUserQuotes,
  useUserQuoteContext,
} from '../../../contexts/user-quote/user-quote.context'
import { UpsertUserQuoteRequest } from '../../../api/user-quote'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY_TEXT,
} from '../../../constants/photo'
import {
  REQUIRED_ANSWERS_QUANTITY,
  REQUIRED_ANSWERS_QUANTITY_TEXT,
} from '../../../constants/answer'
import { findIndex } from 'lodash'
import { UserImage } from '../../../models'

const Header = styled.View`
  position: relative;
  padding: 10px 5px;
`
const Content = styled.View`
  padding: 0px 20px;
`
const HeaderButton = styled.TouchableOpacity`
  position: absolute;
`
interface Props {
  onCancel: () => void
  onDone: () => void
}

const SettingsEditPofile = ({ onCancel, onDone }: Props) => {
  const [disabledByPhoto, setDisabledByPhoto] = useState<boolean>(false)
  const [disabledByQuotes, setDisabledByQuotes] = useState<boolean>(false)
  const { user } = useAuthContext()
  const [showMessageInValid, setShowMessageInValid] = useState<boolean>(false)
  const {
    uploadImages,
    deleteUserImage,
    getUserImages,
    uploadImagesLoading,
    userImagesLoading,
    updateUserImageLoading,
  } = useUserImageContext()
  const [userQuotesToUpdate, setUserQuotesToUpdate] = useState<
    UpsertUserQuoteRequest[]
  >([])
  const userQuotes = useUserQuotes(user?.id)
  const { upsertUserQuotes, loadingUpsertUserQuotes, getUserQuotes } =
    useUserQuoteContext()
  const [photosToUpload, setPhotosToUpload] = useState<UploadImageType[]>([])
  const [photosToRemove, setPhotosToRemove] = useState<UploadImageType[]>([])
  const userImages = useUserImages(user!.id)

  useEffect(() => {
    if (user) {
      if (userQuotes.length === 0) {
        getUserQuotes(user.id)
      }
      if (userImages.length === 0) {
        getUserImages(user.id)
      }
    }
  }, [])

  useEffect(() => {
    if (userImages.length > 0) {
      const hiddenPhotos: UserImage[] = []
      userImages.map(image => {
        if (!image.visible) hiddenPhotos.push(image)
      })
      if (userImages.length - hiddenPhotos.length < REQUIRED_PHOTOS_QUANTITY) {
        setDisabledByPhoto(true)
      } else {
        false
      }
    }
  }, [userImages])

  useEffect(() => {
    validateRequired()
  }, [photosToUpload, userQuotes])

  const hidePhotos = useCallback(async () => {
    if (photosToRemove.length > 0) {
      const promises = photosToRemove.map(async photo =>
        deleteUserImage(photo.id)
      )
      await Promise.all(promises)
    }
  }, [photosToRemove])

  const handleDone = async () => {
    validateRequired()
    if (photosToUpload.length >= REQUIRED_PHOTOS_QUANTITY) {
      const photos = photosToUpload.filter(photo => !photo.remote)
      await hidePhotos()
      await uploadImages(photos)
      await getUserImages(user!.id)
    }

    if (
      userQuotesToUpdate.length > 0 &&
      userQuotesToUpdate.length < REQUIRED_ANSWERS_QUANTITY
    ) {
      const newQuotes = [...userQuotes].map((quote, index) => {
        const newQuote: UpsertUserQuoteRequest = {
          order_index: index,
          prompt_id: '',
          quote: '',
        }

        const indexToChange = findIndex(userQuotesToUpdate, {
          order_index: quote.order_index,
        })
        if (userQuotesToUpdate[indexToChange]) {
          newQuote.prompt_id = userQuotesToUpdate[indexToChange].prompt_id
          newQuote.quote = userQuotesToUpdate[indexToChange].quote
          return newQuote
        } else {
          newQuote.prompt_id = quote.prompt_id
          newQuote.quote = quote.quote
          return newQuote
        }
      })
      await upsertUserQuotes(newQuotes)
      getUserQuotes(user!.id)
    }
    if (userQuotesToUpdate.length === REQUIRED_ANSWERS_QUANTITY) {
      await upsertUserQuotes(userQuotesToUpdate)
      getUserQuotes(user!.id)
    }
    onDone()
  }

  const validateRequired = () => {
    if (
      (userImages.length < REQUIRED_PHOTOS_QUANTITY &&
        photosToUpload.length < REQUIRED_PHOTOS_QUANTITY) ||
      (userQuotesToUpdate.length < REQUIRED_ANSWERS_QUANTITY &&
        userQuotes.length < REQUIRED_ANSWERS_QUANTITY)
    ) {
      setShowMessageInValid(true)
      setInterval(() => {
        setShowMessageInValid(false)
      }, 5000)
    }
  }

  return (
    <SafeAreaView>
      <Header>
        <Text size={20} align="center" weight="bold">
          {(user && user.first_name) || ''}
        </Text>
        <HeaderButton
          style={{ position: 'absolute', top: 15, left: 20 }}
          onPress={onCancel}>
          <Text size={15} color="primary">
            Cancel
          </Text>
        </HeaderButton>
        <HeaderButton
          disabled={disabledByPhoto || disabledByQuotes}
          style={{ position: 'absolute', top: 15, right: 20 }}
          onPress={handleDone}>
          {uploadImagesLoading ||
          loadingUpsertUserQuotes ||
          updateUserImageLoading ||
          userImagesLoading ? (
            <Loader />
          ) : (
            <Text
              size={15}
              style={{
                color:
                  disabledByPhoto || disabledByQuotes
                    ? theme.colors.disabled
                    : theme.colors.primary,
              }}>
              Done
            </Text>
          )}
        </HeaderButton>
      </Header>
      <Text
        align="center"
        size={25}
        style={{
          marginTop: 15,
          marginBottom: 5,
        }}>
        Edit Profile
      </Text>
      <Divider />
      <ScrollView>
        <Content style={{ marginBottom: 100 }}>
          {showMessageInValid && (
            <Text
              size={12}
              align="center"
              color="font"
              style={{
                marginBottom: -15,
              }}>
              Gather requires {REQUIRED_PHOTOS_QUANTITY_TEXT} user images and{' '}
              {REQUIRED_ANSWERS_QUANTITY_TEXT} responses to ensure you get the
              best matches possible
            </Text>
          )}
          <Text
            font="system"
            size={16}
            weight="bold"
            color="paragraph"
            style={{
              marginTop: 20,
              marginBottom: -15,
            }}>
            My Photos
          </Text>
          <UploadImage
            showPrompt={false}
            showRequired={false}
            qty={PHOTOS_QUANTITY}
            required={REQUIRED_PHOTOS_QUANTITY}
            onLoaded={setPhotosToUpload}
            onRemove={setPhotosToRemove}
            showMessage={isDisable => {
              setShowMessageInValid(isDisable)
              setDisabledByPhoto(isDisable)
            }}
            userImages={userImages}
          />
          <Text
            font="system"
            size={16}
            weight="bold"
            color="paragraph"
            style={{
              marginTop: 20,
            }}>
            My Answers
          </Text>
          {userQuotes.length > 0 && (
            <ProfileAnswers
              showRequired={false}
              initialQuotes={userQuotes}
              onUserQuotesChange={setUserQuotesToUpdate}
              onDisabled={setDisabledByQuotes}
            />
          )}
        </Content>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsEditPofile
