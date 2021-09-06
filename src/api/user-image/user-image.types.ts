import { UserImage } from '../../models'

export type GenerateUploadPresignedURLRequest = {
  content_type: string
  order_index: string
}

export type GenerateUploadPresignedURLResponse = UserImage & {
  presigned_upload_url: string
}

export type UpdateUserImageRequest = GenerateUploadPresignedURLRequest &
  Omit<GenerateUploadPresignedURLRequest, 'content_type'> & {
    visible: boolean
  }

export type S3PresignedUploadRequest = {
  presignedURL: string
  contentType: string
  file: string
}
