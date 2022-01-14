import * as FileSystem from 'expo-file-system'

import { axios, axiosParams } from './axios'
import {
  URL_USER_IMAGES,
  URL_USER_IMAGES_DELETE,
  URL_USER_IMAGES_UPDATE,
} from './urls'
import {
  TGenerateUploadPresignedURLRequest,
  TGenerateUploadPresignedURLResponse,
  TS3PresignedUploadRequest,
  TUpdateUserImageRequest,
  TUserImage,
  TUploadImageType,
} from './user_images.types'

export const generateUploadPresignedURL = async (
  body: TGenerateUploadPresignedURLRequest
): Promise<TGenerateUploadPresignedURLResponse> => {
  const res = await axios.post(
    URL_USER_IMAGES.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const updateUserImage = async (
  body: TUpdateUserImageRequest
): Promise<TUserImage> => {
  const res = await axios.put(
    URL_USER_IMAGES_UPDATE.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const s3PresignedUpload = async ({
  presignedURL,
  contentType,
  file,
}: TS3PresignedUploadRequest): Promise<void> => {
  await FileSystem.uploadAsync(presignedURL, file, {
    httpMethod: 'PUT',
    headers: { 'Content-Type': contentType },
  })
}

export const uploadImages = async (
  images: TUploadImageType[]
): Promise<void> => {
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
      console.error(`Image-${image.orderIndex}`, 'failed to upload: ', err)
    }
  })
  await Promise.all(promises)
}

export const getUserImages = async (id?: string): Promise<TUserImage[]> => {
  const res = await axios.get(
    URL_USER_IMAGES.path({ queryParams: { user_id: id } }),
    await axiosParams()
  )
  return res?.data?.data || []
}

export const deleteUserImage = async (id: string): Promise<void> => {
  await axios.delete(URL_USER_IMAGES_DELETE.path({ id }), await axiosParams())
}
