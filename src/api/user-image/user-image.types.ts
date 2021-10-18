import { UserImage } from '../../models'

export type GenerateUploadPresignedURLRequest = {
  content_type: string
  order_index: string
}

export type GenerateUploadPresignedURLResponse = UserImage & {
  presigned_upload_url: string
}

export type UpdateUserImageRequest = GenerateUploadPresignedURLRequest & {
  visible: boolean
}

export type S3PresignedUploadRequest = {
  presignedURL: string
  contentType: string
  file: string
}
