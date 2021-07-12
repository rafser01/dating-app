export type GenerateUploadPresignedURLRequest = {
  content_type: string
  order_index: string
}

export type UpdateUserImageRequest = GenerateUploadPresignedURLRequest & {
  visible: boolean
}

export type S3PresignedUploadRequest = {
  presignedURL: string
  contentType: string
  file: string
}