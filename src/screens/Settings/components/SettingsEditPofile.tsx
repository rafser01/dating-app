import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native'
import Text from '../../../components/Text'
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
import LeftIcon from '../../../assets/icons/left-icon.png'
import AboutMeModal from '../../../components/AboutMeModal/AboutMeModal'
import EducationModal from '../../../components/WorkEducationModal/EducationModal'
import WorkModal from '../../../components/WorkEducationModal/WorkModal'
// import { useUserContext } from '../../../contexts/user'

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
interface Props {
  onCancel: () => void
  onDone: () => void
}

const SettingsEditPofile = ({ onCancel, onDone }: Props) => {
  const { user } = useAuthContext()
  const [showMessageInValid, setShowMessageInValid] = useState<boolean>(false)
  const [photosToUpload, setPhotosToUpload] = useState<UploadImageType[]>([])
  const [photosToRemove, setPhotosToRemove] = useState<UploadImageType[]>([])
  const {
    uploadImages,
    updateUserImage,
    getUserImages,
    uploadImagesLoading,
    userImagesLoading,
    updateUserImageLoading,
  } = useUserImageContext()
  const userImages = useUserImages(user?.id)
  const [userQuotesToUpdate, setUserQuotesToUpdate] = useState<
    UpsertUserQuoteRequest[]
  >([])
  const userQuotes = useUserQuotes(user?.id)
  const { upsertUserQuotes, loadingUpsertUserQuotes, getUserQuotes } =
    useUserQuoteContext()

  useEffect(() => {
    if (userQuotes.length === 0 && user) {
      getUserQuotes(user?.id)
    }
  }, [])

  useEffect(() => {
    validateRequired()
  }, [photosToUpload, userQuotes])

  const handleDone = async () => {
    validateRequired()
    if (photosToUpload.length >= REQUIRED_PHOTOS_QUANTITY) {
      if (photosToRemove.length > 0 && user) {
        const photosToHide = photosToRemove.filter(photos => !photos.visible)
        photosToHide.forEach(async photo => {
          await updateUserImage({
            content_type: `image/com/${photo.uri.split('.com/')[1]}`,
            order_index: photo.orderIndex.toString(),
            visible: false,
          })
        })
        await getUserImages(user.id)
      }
      const photos = photosToUpload.filter(photo => !photo.remote)
      await uploadImages(
        photosToUpload.length !== userImages.length ? photosToUpload : photos
      )
    }
    if (userQuotesToUpdate.length === REQUIRED_ANSWERS_QUANTITY) {
      await upsertUserQuotes(userQuotesToUpdate).then(() =>
        getUserQuotes(user?.id)
      )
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

  const onProfileEditSaved = async () => {
    onCancel
    await handleDone()
  }

  return (
    <SafeAreaView>
      <Header>
        <Text
          size={20}
          align="center"
          weight="bold"
          font="nats"
          color="#842BD7">
          Gather
        </Text>
        <HeaderButton
          style={{ position: 'absolute', top: 15, left: 20 }}
          onPress={onProfileEditSaved}>
          <IconButton source={LeftIcon} />
        </HeaderButton>
        <HeaderButton
          disabled={false}
          style={{ position: 'absolute', top: 15, right: 20 }}
          onPress={handleDone}>
          {uploadImagesLoading ||
            loadingUpsertUserQuotes ||
            updateUserImageLoading ||
            (userImagesLoading && <Loader />)}
        </HeaderButton>
      </Header>

      <Divider />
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
          <ProfileAnswers
            showRequired={false}
            initialQuotes={userQuotes}
            onUserQuotesChange={setUserQuotesToUpdate}
          />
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
