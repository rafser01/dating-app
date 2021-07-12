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

const [useUserImageContext, UserImageContextProvider] =
  createGenericContext<ImageUploadContextType>()

const UserImageContext = ({ children }: ImageUploadProviderProps) => {
  const [generateUploadPresignedURL, { loading: presignedUrlLoading }] =
    useHttp(userImageService.generateUploadPresignedURL)
  const [s3PresignedUpload, { loading: s3PresignedUploadLoading }] = useHttp(
    userImageService.s3PresignedUpload
  )
  const [updateUserImage, { loading: updateUserImageLoading }] = useHttp(
    userImageService.updateUserImage
  )
  const [uploadImagesLoading, setUploadImagesLoading] = useState(false)

  const uploadImages = async (images: UploadImageType[]) => {
    setUploadImagesLoading(true)
    const promises = images.map(async (image, i) => {
      const contentType = `image/${image.uri.substr(
        image.uri.lastIndexOf('.') + 1
      )}`
      try {
        const body = {
          order_index: String(i + 1),
          content_type: contentType,
        }
        const data = await generateUploadPresignedURL(body)
        await s3PresignedUpload({
          contentType,
          presignedURL: data.presigned_upload_url,
          file: image.uri,
        })
        await updateUserImage({ ...body, visible: true })
        console.log(`Image-${i} uploaded`)
      } catch (err) {
        logger.info(`Image: ${i} failed to upload: `, err)
      }
    })

    await Promise.all(promises)
    setUploadImagesLoading(false)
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
      }}>
      {children}
    </UserImageContextProvider>
  )
}

export { useUserImageContext, UserImageContext }
