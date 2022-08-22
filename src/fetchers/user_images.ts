import * as FileSystem from 'expo-file-system'
import Config from 'react-native-config'
import { captureException } from '../utils/sentry'

import { axios } from './axios'
import {
  URL_CLOUDINARY,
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
  TCloudinaryImageUploadRequest,
} from './user_images.types'

export const generateUploadPresignedURL = async (
  body: TGenerateUploadPresignedURLRequest
): Promise<TGenerateUploadPresignedURLResponse> => {
  const res = await axios.post(URL_USER_IMAGES.path(), body)
  return res?.data?.data
}

export const updateUserImage = async (
  body: TUpdateUserImageRequest
): Promise<TUserImage> => {
  const res = await axios.put(URL_USER_IMAGES_UPDATE.path(), body)
  return res?.data?.data
}

export const s3PresignedUpload = async ({
  presignedURL,
  contentType,
  file,
}: TS3PresignedUploadRequest): Promise<void> => {
  try {
    await FileSystem.uploadAsync(presignedURL, file, {
      httpMethod: 'PUT',
      headers: { 'Content-Type': contentType },
    })
  } catch (error) {
    captureException(error as Error, '', '')
  }
}

export const uploadIntoCloudinary = async (
  reqData: TCloudinaryImageUploadRequest,
  uri: string
) => {
  const signedUrl = URL_CLOUDINARY.path({
    queryParams: {
      api_key: Config.CLOUDINARY_API_KEY,
    },
  })
  const rawString = await FileSystem.readAsStringAsync(uri, {
    encoding: 'base64',
  })
  const base64String = `data:image/jpg;base64,${rawString}`

  const data = {
    file: base64String,
    ...reqData,
  }
  const response = axios.post(signedUrl, data)
  return response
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
      const { signature, public_id, timestamp } = data

      // Cloudinary image upload
      await uploadIntoCloudinary({ signature, public_id, timestamp }, image.uri)

      // s3 Image upload
      await s3PresignedUpload({
        contentType,
        presignedURL: data.presigned_upload_url,
        file: image.uri,
      })
      const image: TUserImage = await updateUserImage({
        ...body,
        visible: true,
      })
    } catch (err) {
      captureException(err as Error, '', '')
      console.error(`Image-${image.orderIndex}`, 'failed to upload: ', err)
    }
  })
  await Promise.all(promises)
}

export const uploadImage = async (
  image: TUploadImageType
): Promise<TUserImage> => {
  const contentType = `image/${image.uri.substr(
    image.uri.lastIndexOf('.') + 1
  )}`
  try {
    const body = {
      order_index: String(image.orderIndex),
      content_type: contentType,
    }
    const data = await generateUploadPresignedURL(body)
    const { signature, public_id, timestamp } = data

    // Cloudinary image upload
    await uploadIntoCloudinary({ signature, public_id, timestamp }, image.uri)

    // s3 Image upload
    await s3PresignedUpload({
      contentType,
      presignedURL: data.presigned_upload_url,
      file: image.uri,
    })
    const imageReturned: TUserImage = await updateUserImage({
      ...body,
      visible: true,
    })

    return imageReturned
  } catch (err) {
    captureException(err as Error, '', '')
    console.error(`Image-${image.orderIndex}`, 'failed to upload: ', err)
    throw new Error('Error uploading image: ' + err)
  }
}

export const getUserImages = async (id?: string): Promise<TUserImage[]> => {
  const res = await axios.get(
    URL_USER_IMAGES.path({ queryParams: { user_id: id } })
  )
  return res?.data?.data || []
}

export const deleteUserImage = async (id: string): Promise<void> => {
  const response = await axios.delete(URL_USER_IMAGES_DELETE.path({ id }))
  console.log({ response })
}
