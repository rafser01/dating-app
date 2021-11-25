import { ReactNode } from 'react'
import {
  GenerateUploadPresignedURLRequest,
  S3PresignedUploadRequest,
  UpdateUserImageRequest,
} from '../../api/user-image'
import { UserImage } from '../../models'
import { UploadImageType } from '../../types/upload-image'

export type ImageUploadContextType = {
  generateUploadPresignedURL: (
    user: GenerateUploadPresignedURLRequest
  ) => Promise<UserImage>
  presignedUrlLoading: boolean
  s3PresignedUpload: (image: S3PresignedUploadRequest) => Promise<void>
  s3PresignedUploadLoading: boolean
  updateUserImage: (image: UpdateUserImageRequest) => Promise<UserImage>
  updateUserImageLoading: boolean
  uploadImages: (images: UploadImageType[]) => Promise<void>
  uploadImagesLoading: boolean
  usersImages: Record<string, UserImage[]>
  getUserImages: (id?: string) => Promise<UserImage[]>
  userImagesLoading: boolean
  deleteUserImage: (id: string) => Promise<void>
  deleteUserImageLoading: boolean
}

export type ImageUploadProviderProps = {
  children: ReactNode
}
