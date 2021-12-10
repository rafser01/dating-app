import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native'
import Text from '../../../components/Text'
import UploadImage from '../../../components/UploadImage'
import ProfileAnswers from '../../../components/ProfileAnswers'
import { UploadImageType } from '../../../types/upload-image'
import { useAuthContext } from '../../../contexts/auth'
import { ScrollView } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import {
  useUserImageContext,
  useUserImages,
} from '../../../contexts/user-image'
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
import AboutMeModal from '../../../components/AboutMeModal/AboutMeModal'
import EducationModal from '../../../components/WorkEducationModal/EducationModal'
import WorkModal from '../../../components/WorkEducationModal/WorkModal'
// import Loader from '../../../components/Loader'
// import LeftIcon from '../../../assets/icons/left-icon.png'
// import { Divider } from 'react-native-paper'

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
const IconButton = styled.Image`
  width: 20px;
  height: 20px;
  resize-mode: contain;
`

const SettingsEditPofile = (Props: any) => {
  // const {
  //   showMessageInValid,
  //   setPhotosToUpload,
  //   setPhotosToRemove,
  //   setShowMessageInValid,
  //   userImages,
  //   userQuotes,
  //   setUserQuotesToUpdate,
  // } = Props;

  const { user } = useAuthContext()
  const [showMessageInValid, setShowMessageInValid] = useState<boolean>(false)
  const [photosToUpload, setPhotosToUpload] = useState<UploadImageType[]>([])
  const [photosToRemove, setPhotosToRemove] = useState<UploadImageType[]>([])
  const { uploadImages, updateUserImage, getUserImages } = useUserImageContext()
  const userImages = useUserImages(user?.id)
  // const {
  //   uploadImages,
  //   updateUserImage,
  //   getUserImages,
  //   uploadImagesLoading,
  //   userImagesLoading,
  //   updateUserImageLoading,
  // } = useUserImageContext()
  const [userQuotesToUpdate, setUserQuotesToUpdate] = useState<
    UpsertUserQuoteRequest[]
  >([])
  const userQuotes = useUserQuotes(user?.id)
  const { upsertUserQuotes, getUserQuotes } = useUserQuoteContext()
  // const { upsertUserQuotes, loadingUpsertUserQuotes, getUserQuotes } = useUserQuoteContext()
  // const [photosToUpload, setPhotosToUpload] = useState<UploadImageType[]>([])
  // const [photosToRemove, setPhotosToRemove] = useState<UploadImageType[]>([])
  // const userImages = useUserImages(user!.id)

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
    validateRequired()
  }, [photosToUpload, userQuotes])

  useEffect(() => {
    handleDone()
  }, [photosToUpload, userQuotes, photosToRemove, userQuotesToUpdate])

  const hidePhotos = useCallback(async () => {
    if (photosToRemove.length > 0) {
      const photosToHide = photosToRemove.filter(photos => !photos.visible)
      const promises = photosToHide.map(async photo =>
        updateUserImage({
          content_type: `image/com/${photo.uri.split('.com/')[1]}`,
          order_index: photo.orderIndex.toString(),
          visible: false,
        })
      )
      await Promise.all(promises)
    }
  }, [photosToRemove])

  const handleDone = async () => {
    validateRequired()
    if (photosToUpload.length >= REQUIRED_PHOTOS_QUANTITY) {
      if (photosToRemove.length > 0 && user) {
        const photosToHide = photosToRemove.filter(photos => !photos.visible)
        photosToHide.forEach(async photo => {
          if (photo.orderIndex > 2) {
            await updateUserImage({
              content_type: `image/com/${photo.uri.split('.com/')[1]}`,
              order_index: photo.orderIndex.toString(),
              visible: false,
            })
          }
        })
        await getUserImages(user.id)
      }
      await hidePhotos()
      const photos = photosToUpload.filter(photo => !photo.remote)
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
        if (
          userQuotesToUpdate[index] &&
          quote.order_index === userQuotesToUpdate[index].order_index
        ) {
          newQuote.prompt_id = userQuotesToUpdate[index].prompt_id
          newQuote.quote = userQuotesToUpdate[index].quote
        } else {
          newQuote.prompt_id = quote.prompt_id
          newQuote.quote = quote.quote
        }
        return newQuote
      })
      await upsertUserQuotes(newQuotes)
    }
    if (userQuotesToUpdate.length === REQUIRED_ANSWERS_QUANTITY) {
      await upsertUserQuotes(userQuotesToUpdate)
      getUserQuotes(user!.id)
    }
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
      <ScrollView style={{ backgroundColor: '#f6f6f6' }}>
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
              marginLeft: 10,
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
            showMessage={setShowMessageInValid}
            userImages={userImages}
          />
          <Text
            font="system"
            size={16}
            weight="bold"
            color="paragraph"
            style={{
              marginTop: 20,
              marginLeft: 10,
            }}>
            Profile Prompts
          </Text>
          {/* <ProfileAnswers
            showRequired={false}
            initialQuotes={userQuotes}
            onUserQuotesChange={setUserQuotesToUpdate}
          /> */}
          {userQuotes.length > 0 && (
            <ProfileAnswers
              showRequired={false}
              initialQuotes={userQuotes}
              onUserQuotesChange={setUserQuotesToUpdate}
            />
          )}
          <>
            <Text
              font="system"
              size={16}
              weight="bold"
              color="paragraph"
              style={{
                marginTop: 20,
                marginLeft: 10,
              }}>
              About Me
            </Text>
            <AboutMeModal />
          </>
          <>
            <Text
              font="system"
              size={16}
              weight="bold"
              color="paragraph"
              style={{
                marginTop: 20,
                marginLeft: 10,
              }}>
              My work & education
            </Text>
            <WorkModal />
            <EducationModal />
          </>
        </Content>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsEditPofile
