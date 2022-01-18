export type TUserImage = {
  content_type?: string
  created_at?: string
  id: string
  order_index: number
  url: string
  user_id: string
  visible: boolean
  // presigned_upload_url?: string
}

export type TGenerateUploadPresignedURLRequest = {
  content_type: string
  order_index: string
}

export type TGenerateUploadPresignedURLResponse = TUserImage & {
  presigned_upload_url: string
}

export type TUpdateUserImageRequest = TGenerateUploadPresignedURLRequest & {
  visible: boolean
}

export type TS3PresignedUploadRequest = {
  presignedURL: string
  contentType: string
  file: string
}

export interface TUploadImageType {
  id: string
  uri: string
  orderIndex: number
  visible: boolean
  remote?: boolean
}
