import { UploadImageType } from '../types/upload-image'

export type TUserImage = {
  content_type?: string
  created_at?: string
  deleted: boolean
  id: string
  order_index: number
  url?: string
  user_id: string
  visible: boolean
  // s3_url?: string
  // cloudinary_url?: string
  path?: string
}

export type TGenerateUploadPresignedURLRequest = {
  content_type: string
  order_index: string
}

export type TGenerateUploadPresignedURLResponse = TUserImage & {
  presigned_upload_url: string
  id: string
  created_at: string
  user_id: string
  content_type: string
  order_index: string
  visible: boolean
  deleted: boolean
  public_id: string
  timestamp: string
  signature: string
}

export type TUpdateUserImageRequest = TGenerateUploadPresignedURLRequest & {
  visible: boolean
}

export type TS3PresignedUploadRequest = {
  presignedURL: string
  contentType: string
  file: UploadImageType
}

export interface TUploadImageType {
  id: string
  uri: string
  orderIndex: number
  visible: boolean
  remote?: boolean
}

export interface TCloudinaryImageUploadRequest {
  signature: string
  timestamp: string
  public_id: string
}
