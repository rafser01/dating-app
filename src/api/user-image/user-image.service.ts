import { UserImage } from '../../models'
import { axios } from '../axios'
import {
  GenerateUploadPresignedURLRequest,
  GenerateUploadPresignedURLResponse,
  S3PresignedUploadRequest,
  UpdateUserImageRequest,
} from './user-image.types'
import * as FileSystem from 'expo-file-system'

class UserImageService {
  url = '/user_images'

  generateUploadPresignedURL = async (
    body: GenerateUploadPresignedURLRequest
  ): Promise<GenerateUploadPresignedURLResponse> => {
    const { data } = await axios.post(this.url, body)
    return data.data
  }

  updateUserImage = async (
    body: UpdateUserImageRequest
  ): Promise<UserImage> => {
    const { data } = await axios.put(`${this.url}/update`, body)
    return data.data
  }

  s3PresignedUpload = async ({
    presignedURL,
    contentType,
    file,
  }: S3PresignedUploadRequest): Promise<void> => {
    await FileSystem.uploadAsync(presignedURL, file, {
      httpMethod: 'PUT',
      headers: { 'Content-Type': contentType },
    })
  }

  getUserImages = async (id?: string): Promise<UserImage[]> => {
    const { data } = await axios.get(`${this.url}${id ? `?user_id=${id}` : ''}`)
    return data.data
  }

  deleteUserImage = async (id: string): Promise<void> => {
    try {
      await axios.delete(`${this.url}/${id}/delete`)
      return
    } catch (error) {
      console.log(`error`, error)
    }
  }
}

export default new UserImageService()
