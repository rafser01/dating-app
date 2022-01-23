/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import { getMe } from '../../../fetchers/users'
import { TUser, TMatchOption } from '../../../fetchers/users.types'
import {
  getUserImages,
  uploadImages,
  deleteUserImage,
} from '../../../fetchers/user_images'
import {
  TUserImage,
  TUploadImageType,
} from '../../../fetchers/user_images.types'
import { getUserQuotes, upsertUserQuote } from '../../../fetchers/user_quotes'
import {
  TUserQuote,
  TUpsertUserQuoteRequest,
} from '../../../fetchers/user_quotes.types'
import { USER_IMAGES } from '../../../constants/storage'
import Text from '../../../components/Text'
import UploadImage from '../../../components/UploadImage'
import ProfileAnswers from '../../../components/ProfileAnswers'
import messageHandler from '../../../utils/message-handler'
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

import { SettingTitleText } from '../Settings.styled'
import { UploadImageType } from '../../../types/upload-image'

import { storage } from '../../../utils/storage'
import ActionSheet from 'react-native-actionsheet'

const Content = styled.View`
  padding: 0px 20px;
`

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SettingsEditProfile = (Props: any) => {
  const queryClient = useQueryClient()
  const [imagesToDisplay, setImagesToDisplay] = useState<
    TUserImage[] | undefined
  >([])

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user?.id],
    () => getUserImages(user?.id)
  )

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', user?.id],
    () => getUserQuotes(user?.id)
  )

  const { mutate: mutateUpsertUserQuote } = useMutation(
    (body: TUpsertUserQuoteRequest) => upsertUserQuote(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserQuotes', user?.id])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const { mutate: mutateUploadImages } = useMutation(
    (body: TUploadImageType[]) => uploadImages(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['UserImages'])
        queryClient.invalidateQueries(['Me'])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const { mutate: mutateDeleteUserImage } = useMutation(
    (id: string) => deleteUserImage(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserImages', user?.id])
        queryClient.invalidateQueries(['UserImages'])
        queryClient.invalidateQueries(['Me'])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useEffect(() => {
    getImagesFromStore()
  }, [user])

  useEffect(() => {
    saveImagesToStore()
  }, [userImagesData])

  const saveImagesToStore = async () => {
    if (user && userImagesData) {
      setImagesToDisplay(userImagesData)
      await storage.setObject(USER_IMAGES, userImagesData)
    }
  }

  const getImagesFromStore = async () => {
    if (user) {
      const storeImages: TUserImage[] | null = await storage?.getObject(
        USER_IMAGES
      )
      storeImages && setImagesToDisplay(storeImages)
    }
  }

  const [alertImagesRequirement, setAlertImagesRequirement] =
    useState<boolean>(false)
  const [canAddNewImage, setCanAddNewImage] = useState<boolean>(false)
  const [imageToUpdate, setImageToUpdate] = useState<
    UploadImageType | undefined
  >()

  const alertUserError = () => {
    setAlertImagesRequirement(true)
    setTimeout(() => {
      setAlertImagesRequirement(false)
      showActionSheet()
    }, 2000)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = ['Update', 'Cancel']

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  const handleUpdateImage = async (
    imageToUpdate: TUploadImageType | undefined
  ) => {
    if (imageToUpdate) {
      setCanAddNewImage(true)
      await mutateDeleteUserImage(imageToUpdate.id)
      await storage.setObject('removed-image', imageToUpdate)
    }
  }

  return (
    <SafeAreaView>
      <ScrollView>
        <Content style={{ marginBottom: 100 }}>
          {((userImagesData &&
            userImagesData.length < REQUIRED_PHOTOS_QUANTITY) ||
            (userQuotesData &&
              userQuotesData.length < REQUIRED_ANSWERS_QUANTITY)) && (
            <Text
              size={12}
              align="center"
              color="font"
              style={{
                marginTop: 15,
              }}>
              Gather requires {REQUIRED_PHOTOS_QUANTITY_TEXT} user images and{' '}
              {REQUIRED_ANSWERS_QUANTITY_TEXT} responses to ensure you get the
              best matches possible
            </Text>
          )}
          {alertImagesRequirement && (
            <Text
              size={12}
              align="center"
              color="font"
              style={{
                marginTop: 15,
              }}>
              Gather requires {REQUIRED_PHOTOS_QUANTITY_TEXT} user images to
              ensure you get the best matches possible.
            </Text>
          )}
          <SettingTitleText>My Photos</SettingTitleText>
          {userImagesData && (
            <UploadImage
              showPrompt={false}
              showRequired={false}
              qty={PHOTOS_QUANTITY}
              required={REQUIRED_PHOTOS_QUANTITY}
              onLoaded={async (images: UploadImageType[]) => {
                await mutateUploadImages(
                  images.map((image: UploadImageType) => {
                    return {
                      id: image.id,
                      uri: image.uri,
                      orderIndex: image.orderIndex,
                      visible: image.visible,
                      remote: image.remote,
                    }
                  })
                )
              }}
              onRemove={async (images: UploadImageType[]) => {
                for await (const image of images) {
                  if (image?.orderIndex < 3) {
                    await alertUserError()
                    setImageToUpdate(image)
                    return
                  } else {
                    await mutateDeleteUserImage(image.id)
                  }
                }
              }}
              showMessage={(isDisable) => {
                // pass
              }}
              userImages={imagesToDisplay}
              canAddNewImage={canAddNewImage}
              setCanAddNewImage={setCanAddNewImage}
            />
          )}
          <SettingTitleText>Profile Answers</SettingTitleText>
          {userQuotesData && userQuotesData.length > 0 && (
            <ProfileAnswers
              showRequired={false}
              answers={userQuotesData}
              onUserQuotesChange={async (quote: TUpsertUserQuoteRequest) => {
                await mutateUpsertUserQuote(quote)
              }}
              onDisabled={(isDisable) => {
                // pass
              }}
            />
          )}
          <SettingTitleText>About Me</SettingTitleText>
          <AboutMeModal />
          <SettingTitleText>My work & education</SettingTitleText>
          <WorkModal />
          <EducationModal />
          <ActionSheet
            ref={actionSheet}
            title="Would you like to update your picture?"
            options={optionArray}
            cancelButtonIndex={1}
            tintColor="#000"
            onPress={(index) => {
              if (index === 0) {
                handleUpdateImage(imageToUpdate)
              } else {
                return
              }
            }}
          />
        </Content>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsEditProfile
