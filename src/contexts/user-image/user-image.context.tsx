import React from 'react'
import {
  ImageUploadContextType,
  ImageUploadProviderProps,
} from './user-image.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userImageService from '../../api/user-image'
import { UploadImageType } from '../../types/upload-image'
import { useState } from 'react'
import { logger } from '../../utils/logger'
import { UserImage } from '../../models'
import { useAuthContext } from '../auth'

const [useUserImageContext, UserImageContextProvider] =
  createGenericContext<ImageUploadContextType>()

const UserImageContext = ({ children }: ImageUploadProviderProps) => {
  const { user } = useAuthContext()
  const [uploadImagesLoading, setUploadImagesLoading] = useState(false)
  const [usersImages, setUsersImages] = useState<Record<string, UserImage[]>>(
    {}
  )
  const [generateUploadPresignedURL, { loading: presignedUrlLoading }] =
    useHttp(userImageService.generateUploadPresignedURL)

  const [s3PresignedUpload, { loading: s3PresignedUploadLoading }] = useHttp(
    userImageService.s3PresignedUpload
  )
  const [updateUserImage, { loading: updateUserImageLoading }] = useHttp(
    userImageService.updateUserImage
  )

  const [deleteUserImage, { loading: deleteUserImageLoading }] = useHttp(
    userImageService.deleteUserImage
  )

  const [getUserImagesRequest, { loading: userImagesLoading }] = useHttp<
    UserImage[],
    string | undefined
  >(userImageService.getUserImages)

  const uploadImages = async (images: UploadImageType[]) => {
    setUploadImagesLoading(true)
    const promises = images.map(async (image) => {
      const contentType = `image/${image.uri.substr(
        image.uri.lastIndexOf('.') + 1
      )}`
      try {
        const body = {
          order_index: String(image.orderIndex),
          content_type: contentType,
        }
        const data = await generateUploadPresignedURL(body)
        await s3PresignedUpload({
          contentType,
          presignedURL: data.presigned_upload_url,
          file: image.uri,
        })
        await updateUserImage({ ...body, visible: true })
      } catch (err) {
        logger.info(`Image-${image.orderIndex}`, 'failed to upload: ', err)
      }
    })

    await Promise.all(promises)
    setUploadImagesLoading(false)
  }

  const getUserImages = async (_id?: string) => {
    const id = _id ? _id : user ? user.id : undefined
    try {
      const images = await getUserImagesRequest(id)
      if (id)
        setUsersImages((usersImages) => ({
          ...usersImages,
          [id]: images,
        }))
      return images
    } catch (err) {
      logger.info('getUserImages', err)
      throw err
    }
  }

  return (
    <UserImageContextProvider
      value={{
        generateUploadPresignedURL,
        presignedUrlLoading,
        s3PresignedUpload,
        s3PresignedUploadLoading,
        updateUserImage,
        updateUserImageLoading,
        uploadImages,
        uploadImagesLoading,
        getUserImages,
        userImagesLoading,
        usersImages,
        deleteUserImageLoading,
        deleteUserImage,
      }}>
      {children}
    </UserImageContextProvider>
  )
}

export function useUserImages(id?: string) {
  const { usersImages } = useUserImageContext()
  return id && usersImages[id] ? usersImages[id] : []
}

export { useUserImageContext, UserImageContext }
