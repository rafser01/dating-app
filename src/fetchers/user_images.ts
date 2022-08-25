import * as FileSystem from 'expo-file-system'
import { FileSystemUploadResult } from 'expo-file-system'
import Config from 'react-native-config'
import { UploadImageType } from '../types/upload-image'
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
}: TS3PresignedUploadRequest): Promise<FileSystemUploadResult> => {
  try {
    const res = await FileSystem.uploadAsync(presignedURL, file.uri, {
      httpMethod: 'PUT',
      headers: { 'Content-Type': contentType },
    })
    return res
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
  const base64String = `data:image/jpg;base64,${uri}`

  const data = {
    file: base64String,
    ...reqData,
  }
  const response = await axios.post(signedUrl, data)
  return response
}

export const uploadImage = async (
  image: UploadImageType
): Promise<TUserImage> => {
  const contentType = image?.type
  try {
    const body = {
      order_index: String(image.orderIndex),
      content_type: contentType,
    }
    const data = await generateUploadPresignedURL(body)
    const { signature, public_id, timestamp } = data
    const cloudinaryUpload = new Promise((resolve, reject) => {
      uploadIntoCloudinary({ signature, public_id, timestamp }, image?.base64)
        .then((r) => resolve(r))
        .catch((e) => reject(e))
    })
    const s3Upload = new Promise((resolve, reject) => {
      s3PresignedUpload({
        contentType,
        presignedURL: data.presigned_upload_url,
        file: image,
      })
        .then((r) => resolve(r))
        .catch((e) => reject(e))
    })
    await Promise.all([cloudinaryUpload, s3Upload])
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
  await axios.delete(URL_USER_IMAGES_DELETE.path({ id }))
}
